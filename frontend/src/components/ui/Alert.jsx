import { AlertTriangle, CheckCircle2, Info, XCircle, X } from 'lucide-react';
import './Alert.css';

const ICONS = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};

/**
 * Notice banner.
 *
 * variant: info | success | warning | error
 *
 * Errors and warnings use role="alert" so they are announced immediately;
 * informational notices use role="status" so they do not interrupt.
 * Meaning is carried by the icon and heading as well as the colour.
 */
export default function Alert({
  variant = 'info',
  title,
  onDismiss,
  className = '',
  children,
}) {
  const Icon = ICONS[variant] || Info;
  const assertive = variant === 'error' || variant === 'warning';

  return (
    <div
      className={`alert alert--${variant} ${className}`.trim()}
      role={assertive ? 'alert' : 'status'}
    >
      <span className="alert__icon" aria-hidden="true">
        <Icon size={20} strokeWidth={2} />
      </span>

      <div className="alert__body">
        {title ? <p className="alert__title">{title}</p> : null}
        {children ? <div className="alert__content">{children}</div> : null}
      </div>

      {onDismiss ? (
        <button type="button" className="alert__dismiss" onClick={onDismiss}>
          <X size={18} aria-hidden="true" />
          <span className="u-visually-hidden">Dismiss this notice</span>
        </button>
      ) : null}
    </div>
  );
}
