import { useEffect } from 'react';
import { agency } from '../data/agency';

/**
 * Sets the document title for a route.
 *
 * In a single-page application the title does not change on its own, and
 * screen readers announce it on navigation. Every page sets one.
 */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${agency.shortName}`
      : `${agency.shortName} — ${agency.region}`;
  }, [title]);
}
