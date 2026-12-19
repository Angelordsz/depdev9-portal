/**
 * Administration: user accounts and participating agencies.
 * Administrator role only; guarded at the route level.
 */
import { accounts as seedAccounts, roles } from '../data/accounts';
import { agencies as seedAgencies, sectors, agencyTypes } from '../data/agencies';
import { notifications as seedNotifications } from '../data/notifications';
import { request, requestError } from './api';

let accounts = structuredClone(seedAccounts);
let agencies = structuredClone(seedAgencies);
let notifications = structuredClone(seedNotifications);

export { roles, sectors, agencyTypes };

/* ------------------------------------------------------------- Accounts */

function withoutPassword(account) {
  const { password, ...safe } = account;
  return safe;
}

export function getAccounts() {
  return request(accounts.map(withoutPassword));
}

export function createAccount(values) {
  const duplicate = accounts.some(
    (account) => account.email.toLowerCase() === values.email.trim().toLowerCase()
  );
  if (duplicate) {
    return requestError('An account with this email address already exists.', 422);
  }

  const account = {
    id: Math.max(0, ...accounts.map((item) => item.id)) + 1,
    status: 'Active',
    lastLogin: null,
    password: 'depdev2025',
    ...values,
  };
  accounts = [...accounts, account];
  return request(withoutPassword(account));
}

export function updateAccount(id, changes) {
  const index = accounts.findIndex((account) => account.id === id);
  if (index === -1) return requestError('Account not found.', 404);

  accounts[index] = { ...accounts[index], ...changes };
  return request(withoutPassword(accounts[index]));
}

/**
 * Accounts are deactivated rather than deleted, so the audit trail on
 * previously validated records stays intact.
 */
export function deactivateAccount(id) {
  return updateAccount(id, { status: 'Inactive' });
}

export function reactivateAccount(id) {
  return updateAccount(id, { status: 'Active' });
}

/* ------------------------------------------------------------- Agencies */

export function getAgencies() {
  return request(agencies);
}

export function createAgency(values) {
  const duplicate = agencies.some(
    (agency) => agency.acronym.toLowerCase() === values.acronym.trim().toLowerCase()
  );
  if (duplicate) {
    return requestError('An agency with this acronym is already registered.', 422);
  }

  const agency = {
    id: Math.max(0, ...agencies.map((item) => item.id)) + 1,
    status: 'Active',
    ...values,
  };
  agencies = [...agencies, agency];
  return request(agency);
}

export function updateAgency(id, changes) {
  const index = agencies.findIndex((agency) => agency.id === id);
  if (index === -1) return requestError('Agency not found.', 404);

  agencies[index] = { ...agencies[index], ...changes };
  return request(agencies[index]);
}

export function deleteAgency(id) {
  const exists = agencies.some((agency) => agency.id === id);
  if (!exists) return requestError('Agency not found.', 404);

  agencies = agencies.filter((agency) => agency.id !== id);
  return request({ id });
}

/* -------------------------------------------------------- Notifications */

export function getNotifications() {
  return request(notifications, { delay: 200 });
}

export function markAllNotificationsRead() {
  notifications = notifications.map((item) => ({ ...item, read: true }));
  return request(notifications, { delay: 120 });
}

/**
 * Issues a new temporary password for an agency that has lost access.
 *
 * The administrator hands the temporary password to the agency out of
 * band; the agency then changes it on its own account page. The password
 * is returned once and is not retrievable afterwards.
 */
export function resetAccountPassword(id) {
  const index = accounts.findIndex((account) => account.id === id);
  if (index === -1) return requestError('Account not found.', 404);

  // Readable but not guessable: two words and four digits beats a random
  // string an officer has to read down a telephone line.
  const words = ['Zamboanga', 'Peninsula', 'Regional', 'Monitoring', 'Development'];
  const word = words[Math.floor(Math.random() * words.length)];
  const digits = String(Math.floor(Math.random() * 9000) + 1000);
  const temporary = `${word}-${digits}`;

  accounts[index] = { ...accounts[index], password: temporary, mustChangePassword: true };

  return request({ id, temporaryPassword: temporary });
}

/** Distinct agency types available when creating an account. */
export const ACCOUNT_TYPES = ['RLA', 'SUC', 'LGU', 'Partner', 'DEPDev'];
