/**
 * Published content: announcements, services and downloads.
 * All of it is public and requires no sign-in.
 */
import { ANNOUNCEMENT_CATEGORIES } from '../data/announcements';
import { readPublished, findBySlug } from './announcementStore';
import { services, serviceSteps } from '../data/services';
import { downloads, DOWNLOAD_CATEGORIES } from '../data/downloads';
import { agencies, sectors, agencyTypes } from '../data/agencies';
import { request, requestError } from './api';

export { ANNOUNCEMENT_CATEGORIES, DOWNLOAD_CATEGORIES, sectors, agencyTypes };

/* -------------------------------------------------------- Announcements
   Read through the shared store and filtered to published items only, so
   a draft in the portal never reaches the public site and a newly
   published item appears at once. */

export function getAnnouncements() {
  return request(readPublished());
}

/** The few most recent items, for the home page. */
export function getLatestAnnouncements(limit = 4) {
  return request(readPublished().slice(0, limit));
}

export function getAnnouncementBySlug(slug) {
  const found = findBySlug(slug);
  // A draft is treated as absent on the public side rather than hidden,
  // so an unpublished address cannot be probed.
  if (!found || found.status !== 'published') {
    return requestError('Announcement not found.', 404);
  }
  return request(found);
}

/** Two other items from the same category, for the detail page. */
export function getRelatedAnnouncements(slug, limit = 3) {
  const current = findBySlug(slug);
  if (!current) return request([]);

  const related = readPublished()
    .filter((item) => item.slug !== slug && item.category === current.category)
    .slice(0, limit);

  return request(related);
}

/* ------------------------------------------------------------- Services */

export function getServices() {
  return request(services);
}

export function getServiceSteps() {
  return request(serviceSteps);
}

/* ------------------------------------------------------------ Downloads */

export function getDownloads() {
  return request([...downloads].sort((a, b) => (a.updated < b.updated ? 1 : -1)));
}

/**
 * Records a download and returns the file path.
 *
 * No file is served yet. When the backend exists this will hit the Laravel
 * storage endpoint; the Downloads page will not need to change.
 */
export function requestDownload(id) {
  const file = downloads.find((item) => item.id === id);
  if (!file) return requestError('File not found.', 404);
  return request({ id: file.id, file: file.file, title: file.title });
}

/* ------------------------------------------------------------- Agencies */

export function getAgencies() {
  return request(agencies);
}

export function getAgencyCount() {
  return request({
    total: agencies.length,
    rla: agencies.filter((item) => item.type === 'RLA').length,
    suc: agencies.filter((item) => item.type === 'SUC').length,
    active: agencies.filter((item) => item.status === 'Active').length,
  });
}

/* -------------------------------------------------------------- Contact */

/**
 * Submits the public enquiry form.
 *
 * Validation is performed in the form itself; this re-checks the essentials
 * so the service cannot be bypassed, and returns a reference number the way
 * the real endpoint will.
 */
export function submitEnquiry(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = 'Enter your full name.';
  if (!values.email?.trim()) errors.email = 'Enter your email address.';
  if (!values.subject?.trim()) errors.subject = 'Select a subject.';
  if (!values.message?.trim()) errors.message = 'Enter your message.';

  if (Object.keys(errors).length > 0) {
    return requestError('Some details are missing or incorrect.', 422).catch((error) => {
      error.errors = errors;
      throw error;
    });
  }

  const reference = `ENQ-${new Date().getFullYear()}-${String(
    Math.floor(Math.random() * 9000) + 1000
  )}`;

  return request({
    reference,
    receivedOn: new Date().toISOString().slice(0, 10),
  });
}
