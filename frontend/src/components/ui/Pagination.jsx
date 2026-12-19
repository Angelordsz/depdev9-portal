import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Pagination.css';

/** Builds a page list with ellipses: 1 ... 4 5 6 ... 12 */
function buildPages(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('gap-start');
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (end < total - 1) pages.push('gap-end');
  pages.push(total);

  return pages;
}

/**
 * Pagination.
 *
 * Rendered as a <nav> with a list of pages. The current page carries
 * aria-current="page"; the result range is announced politely so a
 * screen-reader user knows what changed after paging.
 */
export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  label = 'Results',
}) {
  if (totalPages <= 1) return null;

  const first = (currentPage - 1) * pageSize + 1;
  const last = Math.min(currentPage * pageSize, totalItems);

  return (
    <nav className="pagination" aria-label={`${label} pagination`}>
      <p className="pagination__status" aria-live="polite">
        Showing <strong>{first}</strong>&ndash;<strong>{last}</strong> of{' '}
        <strong>{totalItems}</strong> {label.toLowerCase()}
      </p>

      <ul className="pagination__list">
        <li>
          <button
            type="button"
            className="pagination__step"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Previous</span>
          </button>
        </li>

        {buildPages(currentPage, totalPages).map((page) =>
          typeof page === 'string' ? (
            <li key={page} className="pagination__gap" aria-hidden="true">
              &hellip;
            </li>
          ) : (
            <li key={page}>
              <button
                type="button"
                className={`pagination__page ${page === currentPage ? 'is-current' : ''}`.trim()}
                onClick={() => onPageChange(page)}
                aria-current={page === currentPage ? 'page' : undefined}
              >
                <span className="u-visually-hidden">Page </span>
                {page}
              </button>
            </li>
          )
        )}

        <li>
          <button
            type="button"
            className="pagination__step"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <span>Next</span>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
