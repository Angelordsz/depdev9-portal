import { useId } from 'react';
import FormField, { describedBy } from './FormField';

/**
 * Native select. `options` accepts strings or { value, label } objects.
 * `placeholder` renders a leading empty option for optional filters.
 */
export default function Select({
  label,
  hint,
  error,
  required = false,
  options = [],
  placeholder,
  fieldClassName = '',
  id: providedId,
  children,
  ...rest
}) {
  const generatedId = useId();
  const id = providedId || generatedId;

  return (
    <FormField
      id={id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={fieldClassName}
    >
      {({ hintId, errorId, invalid }) => (
        <select
          id={id}
          className="control control--select"
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy(hintId, errorId)}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {children ||
            options.map((option) => {
              const value = typeof option === 'string' ? option : option.value;
              const text = typeof option === 'string' ? option : option.label;
              return (
                <option key={value} value={value}>
                  {text}
                </option>
              );
            })}
        </select>
      )}
    </FormField>
  );
}
