import { FileQuestion, Loader2, AlertTriangle } from 'lucide-react';
import Button from './Button';
import './States.css';

/**
 * Loading state.
 *
 * role="status" with aria-live="polite" announces the wait without
 * stealing focus. The spinner itself is decorative.
 */
export function Loading({ label = 'Loading', className = '' }) {
  return (
    <div className={`state state--loading ${className}`.trim()} role="status" aria-live="polite">
      <Loader2 className="state__spinner" size={28} aria-hidden="true" />
      <p className="state__text">{label}&hellip;</p>
    </div>
  );
}

/** Inline skeleton rows for tables that are still loading. */
export function TableSkeleton({ rows = 5, columns = 4 }) {
  return (
    <div className="skeleton" role="status" aria-live="polite">
      <span className="u-visually-hidden">Loading records</span>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div className="skeleton__row" key={rowIndex} aria-hidden="true">
          {Array.from({ length: columns }).map((__, colIndex) => (
            <span className="skeleton__cell" key={colIndex} />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Empty state. `title` states plainly what is not there, and `action`
 * offers the next step where one exists.
 */
export function EmptyState({
  title = 'No records found',
  description,
  action,
  className = '',
}) {
  return (
    <div className={`state state--empty ${className}`.trim()}>
      <FileQuestion className="state__icon" size={32} aria-hidden="true" />
      <p className="state__title">{title}</p>
      {description ? <p className="state__text">{description}</p> : null}
      {action ? <div className="state__action">{action}</div> : null}
    </div>
  );
}

/** Error state with a retry affordance. */
export function ErrorState({
  title = 'This information could not be loaded',
  description = 'There was a problem retrieving the records. Please try again. If the problem continues, contact the DEPDev Region IX office.',
  onRetry,
  className = '',
}) {
  return (
    <div className={`state state--error ${className}`.trim()} role="alert">
      <AlertTriangle className="state__icon" size={32} aria-hidden="true" />
      <p className="state__title">{title}</p>
      <p className="state__text">{description}</p>
      {onRetry ? (
        <div className="state__action">
          <Button variant="secondary" onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : null}
    </div>
  );
}
