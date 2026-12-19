import { useId } from 'react';
import FormField, { describedBy } from './FormField';

/**
 * Text input with its label, hint and error wired up.
 * Any native input type is accepted (text, email, search, date, number...).
 */
export default function Input({
  label,
  hint,
  error,
  required = false,
  type = 'text',
  fieldClassName = '',
  id: providedId,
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
        <input
          id={id}
          type={type}
          className="control"
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy(hintId, errorId)}
          {...rest}
        />
      )}
    </FormField>
  );
}
