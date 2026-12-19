/**
 * Form validation.
 *
 * Messages are written the way a government office would write them:
 * they say what is wrong and what to do, they name the field, and they
 * avoid blaming the person filling in the form.
 */

export function required(value, fieldName = 'This field') {
  if (value === null || value === undefined) return `${fieldName} is required.`;
  if (typeof value === 'string' && value.trim() === '') {
    return `${fieldName} is required.`;
  }
  return null;
}

export function email(value, fieldName = 'Email address') {
  if (!value) return null;
  // Deliberately permissive: the only reliable test of an address is
  // sending to it, and an over-strict pattern rejects valid addresses.
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return pattern.test(String(value).trim())
    ? null
    : `Enter a valid ${fieldName.toLowerCase()}, for example juan.delacruz@agency.gov.ph`;
}

export function minLength(value, length, fieldName = 'This field') {
  if (!value) return null;
  return String(value).trim().length >= length
    ? null
    : `${fieldName} must be at least ${length} characters.`;
}

export function maxLength(value, length, fieldName = 'This field') {
  if (!value) return null;
  return String(value).length <= length
    ? null
    : `${fieldName} must be ${length} characters or fewer.`;
}

/** Accepts digits, one decimal point and thousands separators. */
export function numeric(value, fieldName = 'This value') {
  if (value === '' || value === null || value === undefined) return null;
  const raw = String(value).replace(/,/g, '').trim();
  return /^-?\d+(\.\d+)?$/.test(raw)
    ? null
    : `${fieldName} must be a number. Remove any letters or symbols.`;
}

export function nonNegative(value, fieldName = 'This value') {
  const numericError = numeric(value, fieldName);
  if (numericError) return numericError;
  if (value === '' || value === null || value === undefined) return null;

  return parseFloat(String(value).replace(/,/g, '')) >= 0
    ? null
    : `${fieldName} cannot be negative.`;
}

export function telephone(value, fieldName = 'Contact number') {
  if (!value) return null;
  const raw = String(value).replace(/[\s()+-]/g, '');
  return /^\d{7,15}$/.test(raw)
    ? null
    : `Enter a valid ${fieldName.toLowerCase()}, for example 09XX XXX XXXX.`;
}

/**
 * Runs a rules object against a values object.
 *
 * Each rule is a function receiving (value, allValues) and returning an
 * error string or null. Returns an object of field -> message containing
 * only the fields that failed.
 */
export function validateForm(values, rules) {
  const errors = {};

  for (const [field, rule] of Object.entries(rules)) {
    const message = rule(values[field], values);
    if (message) errors[field] = message;
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

/**
 * Moves focus to the first field with an error and scrolls it into view.
 *
 * Required by WCAG 3.3.1: after a failed submission the person must be
 * taken to the problem rather than left to hunt for it.
 */
export function focusFirstError(errors, formElement) {
  const firstField = Object.keys(errors)[0];
  if (!firstField || !formElement) return;

  const control =
    formElement.querySelector(`[name="${firstField}"]`) ||
    formElement.querySelector(`#${firstField}`);

  if (control) {
    control.focus();
    control.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}
