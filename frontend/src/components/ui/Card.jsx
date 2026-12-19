import './Card.css';

/**
 * Flat, bordered panel. No shadow, no lift on hover - structure comes
 * from the border and the heading rule.
 */
export default function Card({
  title,
  titleAs: TitleTag = 'h3',
  action,
  footer,
  className = '',
  children,
  ...rest
}) {
  return (
    <section className={`card ${className}`.trim()} {...rest}>
      {title ? (
        <div className="card__header">
          <TitleTag className="card__title">{title}</TitleTag>
          {action ? <div className="card__action">{action}</div> : null}
        </div>
      ) : null}
      <div className="card__body">{children}</div>
      {footer ? <div className="card__footer">{footer}</div> : null}
    </section>
  );
}
