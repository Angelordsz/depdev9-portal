/**
 * The signed-in agency's own account: contact details, logo and password.
 *
 * Separate from adminService, which is how an administrator manages other
 * agencies' accounts. Everything here acts on the current account only.
 *
 * The password handling is a mock. Comparing and storing a password in the
 * browser is not security, and none of this survives the move to Laravel -
 * changePassword() will post to the API and the server will do the work.
 */
import { accounts } from '../data/accounts';
import { request, requestError } from './api';

/** Fields an agency may maintain itself. */
const EDITABLE = [
  'contactEmail',
  'telephone',
  'mobile',
  'officeAddress',
  'location',
  'logo',
];

/** Logos are held as data URLs in this mock; the API will take a file. */
export const LOGO_MAX_BYTES = 512 * 1024;
export const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];

function withoutPassword(account) {
  const { password, ...safe } = account;
  return safe;
}

function findAccount(id) {
  return accounts.find((account) => account.id === id);
}

export function getAccount(id) {
  const account = findAccount(id);
  if (!account) return requestError('Account not found.', 404);
  return request(withoutPassword(account));
}

function validationError(errors, message) {
  const error = new Error(message);
  error.name = 'ApiError';
  error.status = 422;
  error.errors = errors;
  return Promise.reject(error);
}

/**
 * Updates the agency's contact details.
 *
 * The agency name, sign-in address, role and account status are not
 * editable here: they determine what the account may do and whose data it
 * touches, so only an administrator may change them.
 */
export function updateAccount(id, values) {
  const account = findAccount(id);
  if (!account) return requestError('Account not found.', 404);

  const errors = {};

  if (!values.contactEmail?.trim()) {
    errors.contactEmail = 'Enter the agency email address for enquiries.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.contactEmail.trim())) {
    errors.contactEmail =
      'Enter a valid email address, for example planning.region9@agency.gov.ph';
  }

  if (!values.telephone?.trim() && !values.mobile?.trim()) {
    errors.telephone = 'Give at least one contact number.';
  }

  if (!values.officeAddress?.trim()) {
    errors.officeAddress = 'Enter the office address.';
  }

  if (!values.location?.trim()) {
    errors.location = 'Select the city or province where the office is.';
  }

  if (Object.keys(errors).length > 0) {
    return validationError(errors, 'Some details are missing or incorrect.');
  }

  for (const field of EDITABLE) {
    if (values[field] !== undefined) {
      account[field] =
        field === 'logo' ? values[field] : String(values[field]).trim();
    }
  }

  return request(withoutPassword(account));
}

/**
 * Stores the agency logo.
 *
 * Type and size are checked here as well as on the input, because the
 * accept attribute on a file input is a filter, not a guarantee.
 */
export function saveLogo(id, file) {
  const account = findAccount(id);
  if (!account) return requestError('Account not found.', 404);

  if (!file) return requestError('No file was selected.', 422);

  if (!LOGO_TYPES.includes(file.type)) {
    return requestError(
      'The logo must be a PNG, JPG, SVG or WebP image.',
      422
    );
  }

  if (file.size > LOGO_MAX_BYTES) {
    return requestError('The logo must be 512 KB or smaller.', 422);
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () =>
      reject(new Error('The file could not be read. Please try another image.'));
    reader.onload = () => {
      account.logo = reader.result;
      resolve(withoutPassword(account));
    };
    reader.readAsDataURL(file);
  });
}

export function removeLogo(id) {
  const account = findAccount(id);
  if (!account) return requestError('Account not found.', 404);

  account.logo = null;
  return request(withoutPassword(account));
}

/**
 * Changes the account password.
 *
 * The current password is required so that an unattended signed-in session
 * cannot be used to lock the agency out of its own account.
 */
export function changePassword(id, { currentPassword, newPassword, confirmPassword }) {
  const account = findAccount(id);
  if (!account) return requestError('Account not found.', 404);

  const errors = {};

  if (!currentPassword) {
    errors.currentPassword = 'Enter the current password.';
  } else if (currentPassword !== account.password) {
    errors.currentPassword = 'That is not the current password.';
  }

  if (!newPassword) {
    errors.newPassword = 'Enter a new password.';
  } else if (newPassword.length < 10) {
    errors.newPassword = 'Use at least 10 characters.';
  } else if (newPassword === currentPassword) {
    errors.newPassword = 'The new password must be different from the current one.';
  }

  if (newPassword && confirmPassword !== newPassword) {
    errors.confirmPassword = 'This does not match the new password.';
  }

  if (Object.keys(errors).length > 0) {
    return validationError(errors, 'The password could not be changed.');
  }

  account.password = newPassword;
  return request({ changedOn: new Date().toISOString().slice(0, 10) });
}
