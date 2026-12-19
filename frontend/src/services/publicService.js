/**
 * Public, unauthenticated data access.
 *
 * SECURITY BOUNDARY
 * -----------------
 * The public side of this portal has no accounts and must never expose
 * anything that has not completed validation. Every function here filters
 * to status === 'approved' and strips the internal workflow fields
 * (encoder, validator, dates, return reasons) before returning a record.
 *
 * When the Laravel API is built, this same rule must be enforced
 * server-side as well: this module is a convenience for the interface, not
 * a substitute for an authorisation policy on the backend.
 */
import { readAll } from './indicatorStore';
import { request } from './api';
import { meetsTarget } from '../utils/performance';

/** Fields that are safe to publish. Anything not listed is dropped. */
const PUBLIC_FIELDS = [
  'id',
  'referenceNo',
  'agency',
  'agencyFull',
  'sector',
  'indicator',
  'outcome',
  'unit',
  'baseline',
  'target',
  'accomplishment',
  'reportingPeriod',
  'source',
  'lowerIsBetter',
  'dateValidated',
];

function toPublicRecord(record) {
  const result = {};
  for (const field of PUBLIC_FIELDS) {
    if (record[field] !== undefined) result[field] = record[field];
  }
  return result;
}

/** Approved records only, stripped to their publishable fields. */
function approvedRecords() {
  // Reads the same store the staff service writes to, so a record approved
  // in the validation queue appears here immediately.
  return readAll()
    .filter((record) => record.status === 'approved')
    .map(toPublicRecord);
}

export function getPublicIndicators() {
  return request(approvedRecords());
}

/** Headline figures for the home page. */
export function getPublicSummary() {
  const published = approvedRecords();
  const met = published.filter((record) => meetsTarget(record)).length;

  return request({
    publishedIndicators: published.length,
    reportingAgencies: new Set(published.map((record) => record.agency)).size,
    targetsMet: met,
    latestPeriod: published
      .map((record) => record.reportingPeriod)
      .sort()
      .pop(),
  });
}

/** Distinct filter values, derived from what is actually published. */
export function getPublicFilters() {
  const published = approvedRecords();
  return request({
    agencies: [...new Set(published.map((r) => r.agency))].sort(),
    outcomes: [...new Set(published.map((r) => r.outcome))].sort(),
    sectors: [...new Set(published.map((r) => r.sector))].sort(),
    periods: [...new Set(published.map((r) => r.reportingPeriod))].sort().reverse(),
  });
}

/**
 * Performance helpers are re-exported so pages can pull data and its
 * interpretation from one place, while the calculation itself lives in
 * utils/performance.js and is shared with the staff portal. Keeping a
 * second copy here would let the public and internal views disagree about
 * whether an agency met its target.
 */
export { achievementRate, performanceBand } from '../utils/performance';
export { meetsTarget };
