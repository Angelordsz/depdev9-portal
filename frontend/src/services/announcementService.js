/**
 * Announcement management. Administrator only.
 *
 * Only DEPDev Region IX publishes announcements: agencies submit data, the
 * regional office speaks for the region. A draft stays inside the portal
 * until it is published; publishing puts it on the public site at once.
 */
import {
  addRecord,
  findById,
  readAll,
  removeRecord,
  updateRecord,
} from './announcementStore';
import { ANNOUNCEMENT_CATEGORIES } from '../data/announcements';
import { request, requestError } from './api';

export { ANNOUNCEMENT_CATEGORIES };

function today() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Builds a URL slug from the title.
 *
 * Kept readable rather than opaque: a citizen should be able to tell what
 * an announcement is about from the address alone.
 */
export function toSlug(title) {
  return String(title || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

/** Ensures the slug is not already taken by a different announcement. */
function uniqueSlug(title, ignoreId) {
  const base = toSlug(title);
  let slug = base;
  let suffix = 2;

  while (readAll().some((item) => item.slug === slug && item.id !== ignoreId)) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

/** Everything, drafts included. Portal use only. */
export function getAllAnnouncements() {
  return request(
    [...readAll()].sort((a, b) => (a.date < b.date ? 1 : -1))
  );
}

export function getAnnouncementById(id) {
  const found = findById(id);
  if (!found) return requestError('Announcement not found.', 404);
  return request(found);
}

/** Text from either an editable string or a stored paragraph array. */
function asText(value) {
  if (Array.isArray(value)) return value.join('\n\n');
  return String(value ?? '');
}

function validate(values) {
  const errors = {};

  // A stored announcement holds its body as an array of paragraphs while
  // the form holds it as text, and this runs against both.
  const title = asText(values.title).trim();
  const summary = asText(values.summary).trim();
  const body = asText(values.body).trim();
  const author = asText(values.author).trim();

  if (!title) errors.title = 'Enter a title.';
  else if (title.length < 10) {
    errors.title = 'The title should say what the announcement is about.';
  }

  if (!values.category?.trim()) errors.category = 'Select a category.';
  if (!values.date) errors.date = 'Enter the date of the announcement.';
  else if (values.date > today()) {
    errors.date = 'The date cannot be in the future.';
  }

  if (!author) {
    errors.author = 'Name the issuing division or office.';
  }

  if (!summary) errors.summary = 'Enter a short summary.';
  else if (summary.length > 300) {
    errors.summary = 'Keep the summary to 300 characters or fewer.';
  }

  if (!body) errors.body = 'Enter the announcement text.';

  return errors;
}

function reject(errors) {
  const error = new Error('Some details are missing or incorrect.');
  error.name = 'ApiError';
  error.status = 422;
  error.errors = errors;
  return Promise.reject(error);
}

/** Splits the textarea into paragraphs, the shape the detail page renders. */
function toParagraphs(body) {
  if (Array.isArray(body)) return body.filter(Boolean);
  return String(body || '')
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function toTags(tags) {
  if (Array.isArray(tags)) return tags;
  return String(tags || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function createAnnouncement(values, { publish = false } = {}) {
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return reject(errors);

  const year = new Date().getFullYear();
  const sequence = String(readAll().length + 1).padStart(3, '0');

  const record = {
    id: `ANN-${year}-${sequence}`,
    slug: uniqueSlug(asText(values.title)),
    title: asText(values.title).trim(),
    category: values.category,
    date: values.date,
    author: asText(values.author).trim(),
    summary: asText(values.summary).trim(),
    body: toParagraphs(values.body),
    tags: toTags(values.tags),
    status: publish ? 'published' : 'draft',
  };

  addRecord(record);
  return request(record);
}

export function updateAnnouncement(id, values, { publish } = {}) {
  const current = findById(id);
  if (!current) return requestError('Announcement not found.', 404);

  const errors = validate(values);
  if (Object.keys(errors).length > 0) return reject(errors);

  const updated = updateRecord(id, {
    title: asText(values.title).trim(),
    // The slug follows the title, but only while the item is still a draft:
    // changing it after publication would break links already shared.
    slug:
      current.status === 'draft' ? uniqueSlug(asText(values.title), id) : current.slug,
    category: values.category,
    date: values.date,
    author: asText(values.author).trim(),
    summary: asText(values.summary).trim(),
    body: toParagraphs(values.body),
    tags: toTags(values.tags),
    status: publish === undefined ? current.status : publish ? 'published' : 'draft',
  });

  return request(updated);
}

export function publishAnnouncement(id) {
  const updated = updateRecord(id, { status: 'published' });
  if (!updated) return requestError('Announcement not found.', 404);
  return request(updated);
}

/** Returns a published item to draft, removing it from the public site. */
export function unpublishAnnouncement(id) {
  const updated = updateRecord(id, { status: 'draft' });
  if (!updated) return requestError('Announcement not found.', 404);
  return request(updated);
}

export function deleteAnnouncement(id) {
  const removed = removeRecord(id);
  if (!removed) return requestError('Announcement not found.', 404);
  return request({ id });
}

/** Turns the stored paragraph array back into editable text. */
export function bodyToText(body) {
  return Array.isArray(body) ? body.join('\n\n') : String(body || '');
}
