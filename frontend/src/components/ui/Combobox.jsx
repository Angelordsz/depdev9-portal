import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import './Combobox.css';

/**
 * Searchable single-select, following the WAI-ARIA combobox pattern.
 *
 * Built for lists that are too long to scan in a plain select - the
 * fourteen reporting agencies, and the full set of plan indicators and
 * outcomes. Typing filters the list; the value is still constrained to the
 * options, so a typo cannot produce a filter that matches nothing.
 *
 * Keyboard: Down/Up move through options (and open the list), Enter picks
 * the active one, Escape closes without changing the value, Home/End jump
 * to the ends, Tab closes and commits.
 *
 * `options` accepts strings or { value, label } objects.
 */
export default function Combobox({
  label,
  hint,
  value = '',
  onChange,
  options = [],
  placeholder = 'Type to search',
  allLabel = 'All',
  id: providedId,
  className = '',
}) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const listboxId = `${id}-listbox`;
  const hintId = hint ? `${id}-hint` : undefined;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const normalised = useMemo(
    () =>
      options.map((option) =>
        typeof option === 'string' ? { value: option, label: option } : option
      ),
    [options]
  );

  // The "all" entry clears the filter and always sits at the top.
  const withAll = useMemo(
    () => [{ value: '', label: allLabel }, ...normalised],
    [normalised, allLabel]
  );

  const selected = normalised.find((option) => option.value === value);

  // While the list is closed the input shows the current selection; while
  // it is open it shows what the person is typing.
  const displayValue = open ? query : selected?.label || '';

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return withAll;
    return withAll.filter((option) =>
      option.label.toLowerCase().includes(term)
    );
  }, [withAll, query]);

  // Close when focus or a click leaves the component.
  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
        setQuery('');
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  // Keep the active option scrolled into view as the keyboard moves it.
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const node = listRef.current?.children[activeIndex];
    node?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  const openList = () => {
    setOpen(true);
    // Start on the current selection so Enter without arrowing is a no-op
    // rather than a surprise change.
    const index = filtered.findIndex((option) => option.value === value);
    setActiveIndex(index >= 0 ? index : 0);
  };

  const commit = (option) => {
    onChange(option.value);
    setOpen(false);
    setQuery('');
    setActiveIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      openList();
      return;
    }

    if (!open) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((current) =>
          filtered.length === 0 ? -1 : (current + 1) % filtered.length
        );
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((current) =>
          filtered.length === 0
            ? -1
            : (current - 1 + filtered.length) % filtered.length
        );
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(filtered.length - 1);
        break;
      case 'Enter':
        event.preventDefault();
        if (filtered[activeIndex]) commit(filtered[activeIndex]);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        setQuery('');
        setActiveIndex(-1);
        break;
      case 'Tab':
        setOpen(false);
        setQuery('');
        break;
      default:
        break;
    }
  };

  return (
    <div className={`combobox ${className}`.trim()} ref={rootRef}>
      <label className="combobox__label" htmlFor={id}>
        {label}
      </label>

      {hint ? (
        <p className="combobox__hint" id={hintId}>
          {hint}
        </p>
      ) : null}

      <div className="combobox__control">
        <input
          id={id}
          ref={inputRef}
          type="text"
          className="control combobox__input"
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-describedby={hintId}
          aria-activedescendant={
            open && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined
          }
          placeholder={placeholder}
          value={displayValue}
          onChange={(event) => {
            setQuery(event.target.value);
            if (!open) setOpen(true);
            setActiveIndex(0);
          }}
          onFocus={() => {
            if (!open) openList();
          }}
          onKeyDown={handleKeyDown}
        />

        {value ? (
          <button
            type="button"
            className="combobox__clear"
            onClick={() => {
              onChange('');
              setQuery('');
              inputRef.current?.focus();
            }}
          >
            <X size={16} aria-hidden="true" />
            <span className="u-visually-hidden">Clear {label}</span>
          </button>
        ) : null}

        <button
          type="button"
          className="combobox__toggle"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => {
            if (open) {
              setOpen(false);
            } else {
              openList();
              inputRef.current?.focus();
            }
          }}
        >
          <ChevronDown size={18} />
        </button>
      </div>

      {/* The listbox stays in the DOM while closed so the input's
          aria-controls target always resolves. */}
      <ul
        className={`combobox__list ${open ? 'is-open' : ''}`.trim()}
        id={listboxId}
        role="listbox"
        aria-label={label}
        ref={listRef}
        hidden={!open}
      >
        {filtered.length === 0 ? (
          <li className="combobox__empty" role="presentation">
            No matches for &ldquo;{query}&rdquo;
          </li>
        ) : (
          filtered.map((option, index) => (
            <li
              key={option.value || '__all__'}
              id={`${id}-option-${index}`}
              className={`combobox__option ${
                index === activeIndex ? 'is-active' : ''
              } ${option.value === value ? 'is-selected' : ''}`.trim()}
              role="option"
              aria-selected={option.value === value}
              // onMouseDown rather than onClick: mousedown fires before the
              // input's blur, so the list is still open when this runs.
              onMouseDown={(event) => {
                event.preventDefault();
                commit(option);
              }}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {option.label}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
