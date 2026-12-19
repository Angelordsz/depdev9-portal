import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import './Table.css';

/**
 * Data table.
 *
 * `caption` is required: it is what a screen-reader user hears when they
 * land on the table. Hide it visually with captionVisible={false} when the
 * surrounding heading already states the same thing.
 *
 * The wrapper is focusable and scrollable so a keyboard user can reach a
 * wide table on a narrow screen without a mouse.
 */
export default function Table({
  caption,
  captionVisible = false,
  className = '',
  children,
}) {
  return (
    <div className="table-wrap" tabIndex={0} role="group" aria-label={caption}>
      <table className={`table ${className}`.trim()}>
        <caption className={captionVisible ? 'table__caption' : 'u-visually-hidden'}>
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

/**
 * Sortable column header.
 *
 * Sets aria-sort on the <th> so assistive technology announces the current
 * sort, and the button label states what activating it will do.
 */
export function SortableHeader({
  label,
  field,
  sortField,
  sortDirection,
  onSort,
  align = 'left',
  width,
}) {
  const isActive = sortField === field;
  const nextDirection = isActive && sortDirection === 'asc' ? 'descending' : 'ascending';
  const ariaSort = isActive
    ? sortDirection === 'asc'
      ? 'ascending'
      : 'descending'
    : 'none';

  const Icon = isActive ? (sortDirection === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown;

  return (
    <th scope="col" aria-sort={ariaSort} style={width ? { width } : undefined}>
      <button
        type="button"
        className={`table__sort table__sort--${align} ${isActive ? 'is-active' : ''}`.trim()}
        onClick={() => onSort(field)}
      >
        <span>{label}</span>
        <Icon size={14} aria-hidden="true" className="table__sort-icon" />
        <span className="u-visually-hidden">
          , sort by {label} in {nextDirection} order
        </span>
      </button>
    </th>
  );
}
