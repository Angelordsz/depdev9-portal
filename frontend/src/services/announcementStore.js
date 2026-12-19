/**
 * The single in-memory copy of the announcements.
 *
 * The admin service writes through this module and the public content
 * service reads through it, so an announcement published in the portal
 * appears on the public site immediately. Holding a separate copy in each
 * service would quietly break that link.
 *
 * When the Laravel API arrives this module disappears: both sides call the
 * API and the database becomes the single copy.
 */
import { announcements as seed } from '../data/announcements';

let records = structuredClone(seed);

/** The live array. Callers must not mutate what they are given. */
export function readAll() {
  return records;
}

/** Published items only, newest first - what the public site may see. */
export function readPublished() {
  return records
    .filter((record) => record.status === 'published')
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function findBySlug(slug) {
  return records.find((record) => record.slug === slug);
}

export function findById(id) {
  return records.find((record) => record.id === id);
}

export function addRecord(record) {
  records = [record, ...records];
  return record;
}

export function updateRecord(id, changes) {
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) return null;

  records[index] = { ...records[index], ...changes };
  return records[index];
}

export function removeRecord(id) {
  const existed = records.some((record) => record.id === id);
  records = records.filter((record) => record.id !== id);
  return existed;
}

export function resetStore() {
  records = structuredClone(seed);
  return records;
}
