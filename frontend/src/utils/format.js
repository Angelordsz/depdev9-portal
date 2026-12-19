/**
 * Formatting helpers.
 *
 * Dates are presented in the long form used in Philippine government
 * correspondence (4 December 2025) rather than a numeric format, which is
 * ambiguous between day-first and month-first readers.
 */

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** '2025-12-04' -> '4 December 2025'. Returns a dash for missing values. */
export function formatDate(value) {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);

  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

/** Short form for dense tables: '4 Dec 2025'. */
export function formatDateShort(value) {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);

  return `${date.getDate()} ${MONTHS[date.getMonth()].slice(0, 3)} ${date.getFullYear()}`;
}

/** Machine-readable value for the <time> element. */
export function toDateTimeAttribute(value) {
  return value ? String(value) : undefined;
}

/**
 * Thousands separators, preserving the decimal places already present.
 * Non-numeric input is returned unchanged so units such as 'per 1,000'
 * are not mangled.
 */
export function formatNumber(value) {
  if (value === null || value === undefined || value === '') return '—';

  const raw = String(value).replace(/,/g, '');
  const parsed = Number(raw);
  if (Number.isNaN(parsed)) return String(value);

  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  return parsed.toLocaleString('en-PH', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Appends the unit where one is given: '96.85%' or '3,640 ha'. */
export function formatValueWithUnit(value, unit) {
  const formatted = formatNumber(value);
  if (formatted === '—' || !unit) return formatted;
  return unit === '%' ? `${formatted}%` : `${formatted} ${unit}`;
}

/** Initials for the account avatar, at most two letters. */
export function initials(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/** Truncates on a word boundary, for teaser text. */
export function truncate(text, maxLength = 160) {
  const value = String(text || '');
  if (value.length <= maxLength) return value;

  const cut = value.slice(0, maxLength);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}
