import './Button.css';

/**
 * Button
 *
 * variant: primary | secondary | danger | subtle | link
 * size:    sm | md | lg
 *
 * Renders a real <button> so keyboard activation, focus order and form
 * submission all behave natively. Pass `as="a"` only for true navigation.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  fullWidth = false,
  disabled = false,
  icon = null,
  iconAfter = null,
  className = '',
  children,
  ...rest
}) {
  const classNames = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classNames} disabled={disabled} {...rest}>
      {icon ? (
        <span className="btn__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="btn__label">{children}</span>
      {iconAfter ? (
        <span className="btn__icon" aria-hidden="true">
          {iconAfter}
        </span>
      ) : null}
    </button>
  );
}
