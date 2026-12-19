import './FormField.css';

/**
 * FormField
 *
 * Wraps a single control with its visible label, optional hint and error
 * message, and returns the ids the control must reference so that
 * assistive technology announces them.
 *
 * Accessibility contract used by every control in this folder:
 *   - the label is always visible and bound with htmlFor/id
 *   - hint and error are linked through aria-describedby
 *   - an errored control carries aria-invalid="true"
 *   - required is conveyed in text, not by an unexplained asterisk alone
 */
export default function FormField({
  id,
  label,
  hint,
  error,
  required = false,
  className = '',
  children,
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`.trim()}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="field__required"> (required)</span>
        ) : (
          <span className="field__optional"> (optional)</span>
        )}
      </label>

      {hint ? (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}

      {children({ id, hintId, errorId, invalid: Boolean(error) })}

      {error ? (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Builds the aria-describedby value from whichever ids exist. */
export function describedBy(hintId, errorId) {
  return [hintId, errorId].filter(Boolean).join(' ') || undefined;
}
