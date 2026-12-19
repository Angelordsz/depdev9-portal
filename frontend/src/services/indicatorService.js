/**
 * Indicator records: data entry by agencies, validation by DEPDev.
 *
 * Workflow, in full:
 *   1. DEPDev assigns an indicator to an agency for a reporting period,
 *      with the outcome, unit, baseline and target taken from the RDP
 *      results matrix. It starts as 'not_encoded'.
 *   2. The agency focal person fills in the accomplishment, its source and
 *      any remarks. Saving sets the status to 'pending" - there is no
 *      separate submission step, and the agency cannot alter the indicator
 *      wording, unit, baseline or target.
 *   3. DEPDev reads the record and either approves it or returns it with a
 *      reason for correction.
 *   4. Approved records, and only those, appear on the dashboard and on the
 *      public register.
 *
 * This module owns the only mutable copy of the dataset while the backend
 * does not exist. Everything returns a Promise so pages are already written
 * against asynchronous data.
 */
import { OUTCOMES, REPORTING_PERIODS } from '../data/indicators';
import { request, requestError } from './api';
import { readAll, findById, updateRecord, resetStore } from './indicatorStore';

export { OUTCOMES, REPORTING_PERIODS };

/** Every record, regardless of status. Staff use only. */
export function getIndicators() {
  return request(readAll());
}

/** Records belonging to one agency, newest first. Focal person view. */
export function getIndicatorsByAgency(agencyAcronym) {
  const owned = readAll()
    .filter((record) => record.agency === agencyAcronym)
    .sort((a, b) => (a.dateEncoded < b.dateEncoded ? 1 : -1));
  return request(owned);
}

/** Records awaiting a DEPDev decision, oldest first so nothing is left behind. */
export function getPendingValidation() {
  const pending = readAll()
    .filter((record) => record.status === 'pending')
    .sort((a, b) => (a.dateEncoded > b.dateEncoded ? 1 : -1));
  return request(pending);
}

export function getIndicatorById(id) {
  const found = readAll().find((record) => record.id === id);
  if (!found) return requestError('Indicator record not found.', 404);
  return request(found);
}

/** Counts used by the dashboard summary tiles. */
export function getIndicatorSummary() {
  const summary = {
    total: readAll().length,
    approved: readAll().filter((r) => r.status === 'approved').length,
    pending: readAll().filter((r) => r.status === 'pending').length,
    returned: readAll().filter((r) => r.status === 'returned').length,
    notEncoded: readAll().filter((r) => r.status === 'not_encoded').length,
    reportingAgencies: new Set(readAll().map((r) => r.agency)).size,
  };
  return request(summary);
}

/* ------------------------------------------------------------------ Focal */

/**
 * The indicators assigned to one agency for a reporting period.
 *
 * This is the focal person's worklist: everything they are expected to
 * report on, whether or not it has been filled in yet.
 */
export function getAssignments(agencyAcronym, reportingPeriod) {
  const owned = readAll().filter(
    (record) =>
      record.agency === agencyAcronym &&
      (!reportingPeriod || record.reportingPeriod === reportingPeriod)
  );
  return request(owned);
}

/** The periods an agency has any assignment in, newest first. */
export function getAgencyPeriods(agencyAcronym) {
  const periods = [
    ...new Set(
      readAll()
        .filter((record) => record.agency === agencyAcronym)
        .map((record) => record.reportingPeriod)
    ),
  ];
  return request(periods.sort().reverse());
}

/**
 * Records the accomplishment an agency has entered against an assignment.
 *
 * Only the three fields an agency owns are written. The indicator wording,
 * unit, baseline and target are set by DEPDev from the results matrix and
 * are deliberately not writable here, so a later API change cannot let an
 * agency move its own target.
 */
export function saveAccomplishment(id, { accomplishment, source, remarks }, encodedBy) {
  const record = findById(id);
  if (!record) return requestError('Assigned indicator not found.', 404);

  if (record.status === 'approved') {
    return requestError(
      'This record has already been validated and can no longer be changed.',
      409
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  return updateIndicator(id, {
    accomplishment: String(accomplishment ?? '').trim(),
    source: String(source ?? '').trim(),
    remarks: String(remarks ?? '').trim(),
    encodedBy,
    status: 'pending',
    dateStarted: record.dateStarted || today,
    dateEncoded: today,
    // Clears any previous rejection, since this is the corrected version.
    returnReason: null,
  });
}

export function updateIndicator(id, changes) {
  const updated = updateRecord(id, changes);
  if (!updated) return requestError('Indicator record not found.', 404);
  return request(updated);
}

/* -------------------------------------------------------------- Validator */

export function approveIndicator(id, validatedBy) {
  return updateIndicator(id, {
    status: 'approved',
    validatedBy,
    dateValidated: new Date().toISOString().slice(0, 10),
    returnReason: null,
  });
}

export function returnIndicator(id, reason, validatedBy) {
  if (!reason || reason.trim().length < 10) {
    return requestError(
      'A reason of at least 10 characters is required when returning a record.',
      422
    );
  }
  return updateIndicator(id, {
    status: 'returned',
    validatedBy,
    dateValidated: null,
    returnReason: reason.trim(),
  });
}

/** Restores the dataset. Used by tests and by the reset control in development. */
export function resetIndicators() {
  return request(resetStore());
}

/**
 * Reporting progress per agency for a period.
 *
 * This is what "agency compliance" means in practice: of the indicators
 * assigned to each agency, how many have been encoded, how many are still
 * waiting on DEPDev, and how many are outstanding.
 */
export function getAgencyCompliance(reportingPeriod) {
  const scoped = readAll().filter(
    (record) => !reportingPeriod || record.reportingPeriod === reportingPeriod
  );

  const byAgency = new Map();

  for (const record of scoped) {
    if (!byAgency.has(record.agency)) {
      byAgency.set(record.agency, {
        agency: record.agency,
        agencyFull: record.agencyFull,
        assigned: 0,
        approved: 0,
        pending: 0,
        returned: 0,
        notEncoded: 0,
      });
    }

    const row = byAgency.get(record.agency);
    row.assigned += 1;
    if (record.status === 'approved') row.approved += 1;
    else if (record.status === 'pending') row.pending += 1;
    else if (record.status === 'returned') row.returned += 1;
    else row.notEncoded += 1;
  }

  const rows = [...byAgency.values()].map((row) => ({
    ...row,
    // Anything the agency has acted on counts as reported, whether or not
    // DEPDev has finished reviewing it.
    reported: row.assigned - row.notEncoded,
    completion:
      row.assigned === 0
        ? 0
        : Math.round(((row.assigned - row.notEncoded) / row.assigned) * 100),
  }));

  // Least complete first: that is the list a monitoring officer acts on.
  rows.sort((a, b) => a.completion - b.completion || a.agency.localeCompare(b.agency));

  return request(rows);
}

/** All periods that have any assignment, newest first. */
export function getAllPeriods() {
  const periods = [...new Set(readAll().map((record) => record.reportingPeriod))];
  return request(periods.sort().reverse());
}
