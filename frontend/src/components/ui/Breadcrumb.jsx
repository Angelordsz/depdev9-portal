import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './Breadcrumb.css';

/**
 * Breadcrumb trail.
 *
 * `items` is an ordered list of { label, to }. The final item is the
 * current page: it is rendered as text, not a link, and carries
 * aria-current="page".
 */
export default function Breadcrumb({ items = [] }) {
  if (items.length === 0) return null;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <div className="container">
        <ol className="breadcrumb__list">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li className="breadcrumb__item" key={item.label}>
                {isLast || !item.to ? (
                  <span className="breadcrumb__current" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <>
                    <Link className="breadcrumb__link" to={item.to}>
                      {item.label}
                    </Link>
                    <ChevronRight
                      className="breadcrumb__separator"
                      size={14}
                      aria-hidden="true"
                    />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
