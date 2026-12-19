import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './Accordion.css';

/**
 * Accordion built on native buttons with aria-expanded / aria-controls.
 *
 * Content is kept in the DOM and hidden with the `hidden` attribute so
 * in-page search still finds it. `allowMultiple` lets several panels be
 * open at once; otherwise opening one closes the others.
 *
 * `items` is a list of { id, title, content }.
 */
export default function Accordion({ items = [], allowMultiple = true, defaultOpenIds = [] }) {
  const [openIds, setOpenIds] = useState(defaultOpenIds);
  const baseId = useId();

  const toggle = (id) => {
    setOpenIds((current) => {
      if (current.includes(id)) return current.filter((openId) => openId !== id);
      return allowMultiple ? [...current, id] : [id];
    });
  };

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const headerId = `${baseId}-header-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div className="accordion__item" key={item.id}>
            <h3 className="accordion__heading">
              <button
                type="button"
                id={headerId}
                className={`accordion__trigger ${isOpen ? 'is-open' : ''}`.trim()}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span className="accordion__title">{item.title}</span>
                <ChevronDown
                  className="accordion__chevron"
                  size={20}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              className="accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
            >
              <div className="accordion__content">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
