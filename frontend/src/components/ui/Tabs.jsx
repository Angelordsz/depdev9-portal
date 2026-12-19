import { useId, useRef, useState } from 'react';
import './Tabs.css';

/**
 * Tabs following the WAI-ARIA tabs pattern.
 *
 * Arrow keys move between tabs, Home and End jump to the ends, and only
 * the active tab is in the tab order (roving tabindex) so Tab moves out
 * of the tab list rather than through every tab.
 *
 * `tabs` is a list of { id, label, content }.
 */
export default function Tabs({ tabs = [], initialId, onChange }) {
  const [activeId, setActiveId] = useState(initialId || tabs[0]?.id);
  const baseId = useId();
  const tabRefs = useRef({});

  if (tabs.length === 0) return null;

  const selectTab = (id) => {
    setActiveId(id);
    if (onChange) onChange(id);
  };

  const handleKeyDown = (event) => {
    const index = tabs.findIndex((tab) => tab.id === activeId);
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex === null) return;

    event.preventDefault();
    const nextId = tabs[nextIndex].id;
    selectTab(nextId);
    tabRefs.current[nextId]?.focus();
  };

  const activeTab = tabs.find((tab) => tab.id === activeId) || tabs[0];

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist" onKeyDown={handleKeyDown}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              type="button"
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              className={`tabs__tab ${isActive ? 'is-active' : ''}`.trim()}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              onClick={() => selectTab(tab.id)}
            >
              {tab.label}
              {typeof tab.count === 'number' ? (
                <span className="tabs__count">{tab.count}</span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div
        className="tabs__panel"
        id={`${baseId}-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeTab.id}`}
        tabIndex={0}
      >
        {activeTab.content}
      </div>
    </div>
  );
}
