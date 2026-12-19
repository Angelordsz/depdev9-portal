/**
 * Performance classification for indicator records.
 *
 * A binary met/not-met reading is misleading in development reporting: an
 * agency that reached 96.9% of its target has not "failed" in the way one
 * that reached 60% has. Records are therefore placed in four bands, which
 * is how the regional monitoring reports present them.
 *
 * The thresholds are named constants so the office can adjust the bands
 * without hunting through components.
 */
export const ABOVE_TARGET_THRESHOLD = 105;
export const ON_TARGET_THRESHOLD = 95;

export const PERFORMANCE = {
  ABOVE: 'above',
  ON: 'on',
  BELOW: 'below',
  NO_DATA: 'no-data',
};

/** Display labels, used by the filters, legend and badges alike. */
export const PERFORMANCE_LABELS = {
  [PERFORMANCE.ABOVE]: 'Above target',
  [PERFORMANCE.ON]: 'On target',
  [PERFORMANCE.BELOW]: 'Below target',
  [PERFORMANCE.NO_DATA]: 'No data',
};

/** Order used everywhere the four bands are listed. */
export const PERFORMANCE_ORDER = [
  PERFORMANCE.ABOVE,
  PERFORMANCE.ON,
  PERFORMANCE.BELOW,
  PERFORMANCE.NO_DATA,
];

/** Parses '11,236' or '92.89' to a number; returns NaN for blanks. */
function toNumber(value) {
  if (value === null || value === undefined || value === '') return NaN;
  return parseFloat(String(value).replace(/,/g, ''));
}

/**
 * Percentage of target achieved.
 *
 * Most indicators improve as the value rises. A few - infant mortality,
 * unemployment - improve as it falls, and carry `lowerIsBetter`. For those
 * the ratio is inverted so that "higher is better" holds for every record
 * and the four bands mean the same thing throughout.
 *
 * Returns null when either figure is missing or the target is zero.
 */
export function achievementRate(record) {
  const target = toNumber(record.target);
  const actual = toNumber(record.accomplishment);

  if (Number.isNaN(target) || Number.isNaN(actual) || target === 0) return null;
  if (record.lowerIsBetter && actual === 0) return null;

  const rate = record.lowerIsBetter ? (target / actual) * 100 : (actual / target) * 100;
  return Math.round(rate * 10) / 10;
}

/** Which of the four bands a record falls into. */
export function performanceBand(record) {
  const rate = achievementRate(record);
  if (rate === null) return PERFORMANCE.NO_DATA;
  if (rate >= ABOVE_TARGET_THRESHOLD) return PERFORMANCE.ABOVE;
  if (rate >= ON_TARGET_THRESHOLD) return PERFORMANCE.ON;
  return PERFORMANCE.BELOW;
}

/** True when the record reached or bettered its target. */
export function meetsTarget(record) {
  const rate = achievementRate(record);
  return rate !== null && rate >= 100;
}

/** Counts per band, in the standard order, for the summary and chart. */
export function summarise(records = []) {
  const counts = {
    [PERFORMANCE.ABOVE]: 0,
    [PERFORMANCE.ON]: 0,
    [PERFORMANCE.BELOW]: 0,
    [PERFORMANCE.NO_DATA]: 0,
  };

  for (const record of records) {
    counts[record.band || performanceBand(record)] += 1;
  }

  const total = records.length;

  return {
    total,
    counts,
    // Percentage of the whole, used for the chart segments. Guarded so an
    // empty set does not divide by zero.
    shares: PERFORMANCE_ORDER.reduce((acc, band) => {
      acc[band] = total === 0 ? 0 : (counts[band] / total) * 100;
      return acc;
    }, {}),
  };
}
