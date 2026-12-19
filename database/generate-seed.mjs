// Writes seed.sql from the portal's data files:  node database/generate-seed.mjs
import fs from 'node:fs';

const dir = new URL('../frontend/src/data/', import.meta.url);
const load = (f) =>
  import('data:text/javascript;base64,' + fs.readFileSync(new URL(f + '.js', dir)).toString('base64'));

const [{ accounts }, { agencies }, { projects }, { notifications }, { announcements }, { downloads },
  { services }, { indicators }, { RDP_CHAPTERS }] = await Promise.all(
  ['accounts', 'agencies', 'projects', 'notifications', 'announcements', 'downloads', 'services',
    'indicators', 'rdpResultsMatrix'].map(load));

const q = (v) => {
  if (v === undefined || v === null || v === '') return 'NULL';
  if (typeof v === 'boolean') return v ? '1' : '0';
  if (typeof v === 'number') return String(v);
  return "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "''") + "'";
};
const num = (v) => {
  const n = Number(String(v ?? '').replace(/[^0-9.-]/g, ''));
  return String(v ?? '').trim() && Number.isFinite(n) ? n : null;
};
const out = ['USE depdev_rix;', 'SET NAMES utf8mb4;', 'START TRANSACTION;'];
const insert = (table, row) =>
  out.push(`INSERT INTO ${table} (${Object.keys(row).join(',')}) VALUES (${Object.values(row).map(q).join(',')});`);

// Agencies: the listed ones, then any that only appear on an account or record.
const agencyIds = new Map();
const addAgency = (code, data) => {
  if (agencyIds.has(code)) return;
  const id = agencyIds.size + 1;
  agencyIds.set(code, id);
  const acc = accounts.find((a) => a.agency === code) || {};
  insert('agencies', {
    id, agency_code: code, agency_name: data.name, agency_type: data.type, sector: data.sector,
    contact_email: acc.contactEmail || data.email, telephone: acc.telephone, mobile: acc.mobile,
    office_address: acc.officeAddress, location: acc.location, status: data.status || 'Active',
  });
};
agencies.forEach((a) => addAgency(a.acronym, a));
accounts.forEach((a) => addAgency(a.agency, { name: a.agencyFull, type: a.type, status: a.status }));
const agencyId = (code) => (code ? agencyIds.get(code) ?? null : null);

// Passwords are deliberately not imported.
accounts.forEach((a) => insert('accounts', {
  id: a.id, agency_id: agencyId(a.agency), email: a.email, role: a.role,
  status: a.status, last_login: a.lastLogin,
}));
const accountFor = (code) => accounts.find((a) => a.agency === code)?.id ?? null;
const validator = accounts.find((a) => a.role === 'DEPDev Validator')?.id ?? null;

// Reporting periods
const periods = new Map();
const periodId = (label) => {
  if (!label) return null;
  if (periods.has(label)) return periods.get(label);
  const year = label.match(/\d{4}/)[0];
  let type = 'Annual', from = '01-01', to = '12-31';
  if (/Semester/.test(label)) { type = 'Semester'; [from, to] = /First/.test(label) ? ['01-01', '06-30'] : ['07-01', '12-31']; }
  if (/Quarter/.test(label)) {
    type = 'Quarter';
    [from, to] = /First/.test(label) ? ['01-01', '03-31'] : /Second/.test(label) ? ['04-01', '06-30']
      : /Third/.test(label) ? ['07-01', '09-30'] : ['10-01', '12-31'];
  }
  const id = periods.size + 1;
  periods.set(label, id);
  insert('reporting_periods', { id, label, period_type: type, start_date: `${year}-${from}`, end_date: `${year}-${to}` });
  return id;
};

indicators.forEach((r, i) => {
  insert('indicator_assignments', {
    id: i + 1, reference_no: r.referenceNo, agency_id: agencyId(r.agency), period_id: periodId(r.reportingPeriod),
    indicator: r.indicator, outcome: r.outcome, unit: r.unit, baseline: num(r.baseline),
    target: num(r.target), lower_is_better: !!r.lowerIsBetter,
  });
  if (r.status !== 'not_encoded') insert('indicator_records', {
    assignment_id: i + 1, accomplishment: num(r.accomplishment), source: r.source, remarks: r.remarks,
    status: r.status, encoded_by: accountFor(r.agency), encoded_on: r.dateEncoded,
    validated_by: r.validatedBy ? validator : null, validated_on: r.dateValidated, return_reason: r.returnReason,
  });
});

projects.forEach((p) => insert('accomplishment_reports', {
  reference_no: p.referenceNo, agency_id: agencyId(p.agency), period_id: periodId(p.reportingPeriod),
  title: p.title, report_type: p.type, description: p.description, outcome: p.outcome, location: p.location,
  implementation_status: p.implementationStatus, physical_progress: p.physicalProgress,
  fund_source: p.fundSource, allocated_budget: num(p.allocatedBudget), funds_utilised: num(p.fundsUtilised),
  beneficiaries: p.beneficiaries, start_date: p.startDate, target_completion: p.targetCompletion,
  remarks: p.remarks, status: p.status, encoded_on: p.dateEncoded, validated_on: p.dateValidated,
  return_reason: p.returnReason,
}));

notifications.forEach((n) => insert('notifications', {
  agency_id: agencyId(n.agency), type: n.type, title: n.title, message: n.message,
  is_read: n.read, created_on: n.date,
}));
announcements.forEach((a) => insert('announcements', {
  slug: a.slug, title: a.title, category: a.category, date_posted: a.date, author: a.author,
  summary: a.summary, body: a.body.join('\n\n'), tags: (a.tags || []).join(', '), status: a.status,
}));
downloads.forEach((d) => insert('downloads', {
  title: d.title, category: d.category, description: d.description, file_path: d.file,
  file_type: d.fileType, file_size: d.fileSize, version: d.version, updated_on: d.updated,
}));
services.forEach((s) => insert('services', {
  slug: s.slug, title: s.title, summary: s.summary, clients: s.clients,
  requirements: s.requirements.join('\n'), processing_time: s.processingTime, fee: s.fee,
}));

let rdpId = 0;
for (const chapter of RDP_CHAPTERS) for (const outcome of chapter.outcomes) for (const r of outcome.indicators) {
  insert('rdp_indicators', {
    id: ++rdpId, chapter_no: chapter.id, chapter_title: chapter.title, outcome: outcome.title,
    indicator: r.indicator, baseline: r.baseline, baseline_year: r.baselineYear,
    means_of_verification: r.mov, responsible_agency: r.agency, note: r.note,
    lower_is_better: !!r.lowerIsBetter,
  });
  for (const [year, value] of Object.entries(r.accomplishment))
    insert('rdp_values', { indicator_id: rdpId, kind: 'accomplishment', year: Number(year), value });
  // A single text target applies to the whole 2025-2028 period.
  [2025, 2026, 2027, 2028].forEach((year, i) => insert('rdp_values', {
    indicator_id: rdpId, kind: 'target', year, value: Array.isArray(r.target) ? r.target[i] : r.target,
  }));
}

out.push('COMMIT;');
fs.writeFileSync(new URL('seed.sql', import.meta.url), out.join('\n') + '\n');
console.log(`seed.sql written: ${out.length - 4} inserts`);
