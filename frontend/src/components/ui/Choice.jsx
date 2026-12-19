import { useId } from 'react';
import './Choice.css';

/**
 * Checkbox and Radio share one component so that their box, spacing,
 * focus ring and label behaviour can never drift apart.
 *
 * Both render a real native input; only the visual box is restyled.
 */
function Choice({ type, label, hint, id: providedId, className = '', ...rest }) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div className={`choice ${className}`.trim()}>
      <input
        id={id}
        type={type}
        className="choice__input"
        aria-describedby={hintId}
        {...rest}
      />
      <label className="choice__label" htmlFor={id}>
        <span className="choice__text">{label}</span>
        {hint ? (
          <span className="choice__hint" id={hintId}>
            {hint}
          </span>
        ) : null}
      </label>
    </div>
  );
}

export function Checkbox(props) {
  return <Choice type="checkbox" {...props} />;
}

export function Radio(props) {
  return <Choice type="radio" {...props} />;
}

/**
 * Groups related checkboxes or radios under a shared <legend>, which is
 * how a screen reader announces what the options belong to.
 */
export function ChoiceGroup({ legend, hint, error, children, inline = false }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <fieldset
      className={`choice-group ${error ? 'choice-group--error' : ''}`.trim()}
      aria-describedby={describedBy}
    >
      <legend className="choice-group__legend">{legend}</legend>
      {hint ? (
        <p className="choice-group__hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      <div
        className={`choice-group__options ${inline ? 'choice-group__options--inline' : ''}`.trim()}
      >
        {children}
      </div>
      {error ? (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
