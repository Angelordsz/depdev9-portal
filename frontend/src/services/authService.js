/**
 * Mock authentication for agency sign-in.
 *
 * Accounts belong to agencies, not to individuals: an agency signs in with
 * its official government address and whoever is on duty works under it.
 *
 * This is a front-end stand-in only. Credentials are compared against local
 * mock data and the "session" is a value in localStorage. It is not secure
 * and is not intended to be: when the Laravel API exists, loginUser() will
 * post to the sessions endpoint and the server will own the session.
 *
 * Nothing on the public side of the portal uses this module.
 */
import { accounts } from '../data/accounts';
import { request, requestError } from './api';

const SESSION_KEY = 'depdev.session';

/** Strips the password before an account is handed to the interface. */
function toSafeAccount(account) {
  const { password, ...safe } = account;
  return safe;
}

export function loginUser({ email, password }) {
  const account = accounts.find(
    (item) => item.email.toLowerCase() === String(email || '').trim().toLowerCase()
  );

  // The same message is returned whether the address or the password was
  // wrong, so the form does not reveal which accounts exist.
  if (!account || account.password !== password) {
    return requestError('The email address or password is incorrect.', 401);
  }

  if (account.status !== 'Active') {
    return requestError(
      'This account is inactive. Contact the DEPDev Region IX administrator.',
      403
    );
  }

  const safe = toSafeAccount(account);

  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify({ id: safe.id }));
  } catch {
    // Private browsing or blocked storage: the session lasts for this page
    // view only, which is acceptable for a mock.
  }

  return request(safe);
}

export function logoutUser() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Nothing to clean up if storage is unavailable.
  }
  return request({ ok: true }, { delay: 120 });
}

/**
 * Restores a session on page load.
 *
 * Only the account id is stored, and the account is re-read from the
 * source here, so a signed-in session always reflects the current details
 * and status rather than a stale copy from when it was created.
 */
export function getStoredSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    const { id } = JSON.parse(raw);
    const account = accounts.find((item) => item.id === id);
    if (!account || account.status !== 'Active') return null;

    return toSafeAccount(account);
  } catch {
    return null;
  }
}

/** Role helpers, used by the sidebar and the route guards. */
export const ROLES = {
  ADMIN: 'Administrator',
  VALIDATOR: 'DEPDev Validator',
  FOCAL: 'Agency Focal Person',
};

export function isStaff(account) {
  return account?.role === ROLES.ADMIN || account?.role === ROLES.VALIDATOR;
}

export function isFocal(account) {
  return account?.role === ROLES.FOCAL;
}

/** Where an account lands after signing in, based on what it may do. */
export function landingRouteFor(account) {
  return isFocal(account) ? '/portal/encoding' : '/portal/dashboard';
}
