/**
 * API client placeholder.
 *
 * Nothing in this file performs a network request yet. It exists so that
 * the shape of the eventual Laravel integration is already fixed: every
 * service in this folder resolves through `request()`, and when the API is
 * ready only the body of `request()` changes.
 *
 * API_URL is supplied by dotenv-webpack from .env (see .env.example).
 */

export const API_URL = process.env.API_URL || 'http://localhost:8000/api';

/** Simulated latency, so loading states are exercised during development. */
const MOCK_LATENCY_MS = 350;

/**
 * Resolves `data` as though it came from the API.
 *
 * When the Laravel backend is available this becomes a real fetch:
 *
 *   const response = await fetch(`${API_URL}${path}`, {
 *     headers: { Accept: 'application/json', ...authHeader() },
 *     ...options,
 *   });
 *   if (!response.ok) throw new ApiError(response.status, ...);
 *   return response.json();
 *
 * Pages and components never call fetch directly, so none of them will
 * need to change at that point.
 */
export function request(data, { delay = MOCK_LATENCY_MS } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Returned data is cloned so a caller mutating a result cannot
      // corrupt the shared mock dataset - the same isolation a real HTTP
      // response would give.
      resolve(structuredClone(data));
    }, delay);
  });
}

/** Rejects with an error shaped like the one a failed request would give. */
export function requestError(message, status = 400, { delay = MOCK_LATENCY_MS } = {}) {
  return new Promise((_resolve, reject) => {
    setTimeout(() => {
      reject(new ApiError(message, status));
    }, delay);
  });
}

export class ApiError extends Error {
  constructor(message, status = 400, errors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    // Field-level errors, matching the Laravel validation response shape.
    this.errors = errors;
  }
}
