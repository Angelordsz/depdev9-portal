/**
 * The single in-memory copy of the indicator dataset.
 *
 * Both the staff service and the public service read through this module,
 * so a record approved in the validation queue is immediately visible on
 * the public register. Keeping two copies of the data - one per service -
 * silently breaks that link.
 *
 * When the Laravel API arrives this module disappears: each service calls
 * the API instead, and the database becomes the single copy.
 */
import { indicators as seed } from '../data/indicators';

let records = structuredClone(seed);

/** The live array. Callers must not mutate what they are given. */
export function readAll() {
  return records;
}

export function findById(id) {
  return records.find((record) => record.id === id);
}

/** Replaces one record and returns the updated version, or null if absent. */
export function updateRecord(id, changes) {
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) return null;

  records[index] = { ...records[index], ...changes };
  return records[index];
}

export function addRecord(record) {
  records = [record, ...records];
  return record;
}

/** Restores the seed data. Used by tests and the development reset. */
export function resetStore() {
  records = structuredClone(seed);
  return records;
}
