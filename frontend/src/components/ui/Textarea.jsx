import { useId } from 'react';
import FormField, { describedBy } from './FormField';

export default function Textarea({
  label,
  hint,
  error,
  required = false,
  rows = 5,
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
        <textarea
          id={id}
          rows={rows}
          className="control control--textarea"
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy(hintId, errorId)}
          {...rest}
        />
      )}
    </FormField>
  );
}
