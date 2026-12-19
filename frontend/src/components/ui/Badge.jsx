import './Badge.css';

/**
 * Status tag for the record workflow and for account state.
 *
 * Workflow statuses are the three the portal actually uses: a record an
 * agency has encoded is `pending`, DEPDev then makes it `approved` or
 * `returned`. Each badge shows its own label text, so status is never
 * conveyed by colour alone.
 */
const STATUS_LABELS = {
  not_encoded: 'Not yet encoded',
  pending: 'Pending validation',
  approved: 'Approved',
  returned: 'Returned for correction',
  active: 'Active',
  inactive: 'Inactive',
};

const STATUS_VARIANTS = {
  not_encoded: 'draft',
  pending: 'review',
  approved: 'approved',
  returned: 'returned',
  active: 'approved',
  inactive: 'draft',
};

export default function Badge({ status, children, className = '' }) {
  const key = String(status || '').toLowerCase();
  const variant = STATUS_VARIANTS[key] || 'draft';
  const label = children || STATUS_LABELS[key] || status;

  return (
    <span className={`badge badge--${variant} ${className}`.trim()}>
      {label}
    </span>
  );
}
