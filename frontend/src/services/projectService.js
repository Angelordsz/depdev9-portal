/**
 * Accomplishment reports: the programmes, projects and activities an agency
 * encodes about its own work.
 *
 * Unlike an assigned indicator, the agency owns the whole record here - it
 * creates it, describes it and reports the progress. DEPDev still validates
 * it before it counts, following the same three states:
 *
 *   pending -> approved | returned -> (corrected) -> pending
 *
 * A record the agency has not yet sent is a draft: it stays with the agency
 * and is not visible to DEPDev.
 */
import {
  projects as seed,
  PROJECT_TYPES,
  IMPLEMENTATION_STATUS,
  FUND_SOURCES,
  LOCATIONS,
} from '../data/projects';
import { request, requestError } from './api';

let records = structuredClone(seed);

export { PROJECT_TYPES, IMPLEMENTATION_STATUS, FUND_SOURCES, LOCATIONS };

function today() {
  return new Date().toISOString().slice(0, 10);
}

/** Reports belonging to one agency, newest first. */
export function getAgencyProjects(agencyAcronym, reportingPeriod) {
  const owned = records
    .filter(
      (record) =>
        record.agency === agencyAcronym &&
        (!reportingPeriod || record.reportingPeriod === reportingPeriod)
    )
    .sort((a, b) => (a.dateEncoded < b.dateEncoded ? 1 : -1));

  return request(owned);
}

/** Reports awaiting a DEPDev decision, oldest first. */
export function getPendingProjects() {
  const pending = records
    .filter((record) => record.status === 'pending')
    .sort((a, b) => (a.dateEncoded > b.dateEncoded ? 1 : -1));

  return request(pending);
}

export function getApprovedProjects() {
  return request(records.filter((record) => record.status === 'approved'));
}

export function getProjectById(id) {
  const found = records.find((record) => record.id === id);
  if (!found) return requestError('Accomplishment report not found.', 404);
  return request(found);
}

function nextReference(agencyAcronym) {
  const prefix = agencyAcronym.split(' ')[0].toUpperCase();
  const year = new Date().getFullYear();
  const count =
    records.filter((record) => record.agency === agencyAcronym).length + 1;
  return `ACR-${prefix}-${year}-${String(count).padStart(3, '0')}`;
}

/**
 * Creates a report. Saving sends it to DEPDev for validation, matching the
 * indicator workflow - there is no separate submission step.
 */
export function createProject(values, user) {
  const record = {
    id: `ACC-${new Date().getFullYear()}-${String(records.length + 1).padStart(4, '0')}`,
    referenceNo: nextReference(user.agency),
    agency: user.agency,
    agencyFull: values.agencyFull || user.agency,
    encodedBy: user.agency,
    status: 'pending',
    dateEncoded: today(),
    dateValidated: null,
    validatedBy: null,
    returnReason: null,
    ...values,
  };

  records = [record, ...records];
  return request(record);
}

/**
 * Updates a report the agency still owns.
 *
 * An approved report is closed: changing a validated figure without review
 * would defeat the point of validating it. The agency must ask DEPDev to
 * reopen it.
 */
export function updateProject(id, values, user) {
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) return requestError('Accomplishment report not found.', 404);

  const current = records[index];

  if (current.agency !== user.agency) {
    return requestError('This report belongs to another agency.', 403);
  }

  if (current.status === 'approved') {
    return requestError(
      'This report has been validated and can no longer be changed. Contact DEPDev Region IX if it needs to be reopened.',
      409
    );
  }

  records[index] = {
    ...current,
    ...values,
    encodedBy: user.agency,
    status: 'pending',
    dateEncoded: today(),
    // Editing a returned report clears the previous rejection.
    returnReason: null,
  };

  return request(records[index]);
}

export function deleteProject(id, user) {
  const record = records.find((item) => item.id === id);
  if (!record) return requestError('Accomplishment report not found.', 404);

  if (record.agency !== user.agency) {
    return requestError('This report belongs to another agency.', 403);
  }

  if (record.status === 'approved') {
    return requestError(
      'A validated report cannot be deleted. It forms part of the regional record.',
      409
    );
  }

  records = records.filter((item) => item.id !== id);
  return request({ id });
}

/* -------------------------------------------------------------- Validator */

export function approveProject(id, validatedBy) {
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) return requestError('Accomplishment report not found.', 404);

  records[index] = {
    ...records[index],
    status: 'approved',
    validatedBy,
    dateValidated: today(),
    returnReason: null,
  };

  return request(records[index]);
}

export function returnProject(id, reason, validatedBy) {
  if (!reason || reason.trim().length < 10) {
    return requestError(
      'A reason of at least 10 characters is required when returning a report.',
      422
    );
  }

  const index = records.findIndex((record) => record.id === id);
  if (index === -1) return requestError('Accomplishment report not found.', 404);

  records[index] = {
    ...records[index],
    status: 'returned',
    validatedBy,
    dateValidated: null,
    returnReason: reason.trim(),
  };

  return request(records[index]);
}

/** Totals for the dashboard and for the agency's own summary. */
export function getProjectSummary(agencyAcronym) {
  const scoped = agencyAcronym
    ? records.filter((record) => record.agency === agencyAcronym)
    : records;

  const money = (field) =>
    scoped.reduce((total, record) => total + Number(record[field] || 0), 0);

  return request({
    total: scoped.length,
    approved: scoped.filter((r) => r.status === 'approved').length,
    pending: scoped.filter((r) => r.status === 'pending').length,
    returned: scoped.filter((r) => r.status === 'returned').length,
    ongoing: scoped.filter((r) => r.implementationStatus === 'Ongoing').length,
    completed: scoped.filter((r) => r.implementationStatus === 'Completed').length,
    delayed: scoped.filter((r) => r.implementationStatus === 'Delayed').length,
    allocated: money('allocatedBudget'),
    utilised: money('fundsUtilised'),
    beneficiaries: money('beneficiaries'),
  });
}

export function resetProjects() {
  records = structuredClone(seed);
  return request(records);
}
