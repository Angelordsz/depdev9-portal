import { useMemo, useState } from 'react';

/**
 * Search, filter, sort and paginate a list.
 *
 * Every list in this portal - announcements, downloads, indicators, users,
 * agencies - behaves the same way because they all use this hook. Adding a
 * list elsewhere should mean configuring this, not writing the logic again.
 *
 * Options:
 *   searchFields  fields matched against the search term
 *   filters       { key: recordField } pairs, exact match, '' means "all"
 *   initialSort   { field, direction }
 *   pageSize      rows per page
 */
export default function useCollection(items, options = {}) {
  const {
    searchFields = [],
    filterFields = {},
    initialSort = { field: null, direction: 'asc' },
    pageSize = 10,
  } = options;

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(1);

  const source = useMemo(() => items || [], [items]);

  const processed = useMemo(() => {
    let result = [...source];

    // --- search -----------------------------------------------------------
    const term = search.trim().toLowerCase();
    if (term && searchFields.length > 0) {
      result = result.filter((item) =>
        searchFields.some((field) =>
          String(item[field] ?? '')
            .toLowerCase()
            .includes(term)
        )
      );
    }

    // --- filters ----------------------------------------------------------
    for (const [key, field] of Object.entries(filterFields)) {
      const value = filters[key];
      if (value) {
        result = result.filter((item) => String(item[field]) === String(value));
      }
    }

    // --- sort -------------------------------------------------------------
    if (sort.field) {
      const direction = sort.direction === 'asc' ? 1 : -1;

      result.sort((a, b) => {
        const left = a[sort.field];
        const right = b[sort.field];

        // Numeric strings such as '1918.40' or '11,236' must compare as
        // numbers, otherwise '9' sorts after '11'.
        const leftNumber = parseFloat(String(left).replace(/,/g, ''));
        const rightNumber = parseFloat(String(right).replace(/,/g, ''));
        const bothNumeric = !Number.isNaN(leftNumber) && !Number.isNaN(rightNumber);

        if (bothNumeric) return (leftNumber - rightNumber) * direction;

        return (
          String(left ?? '').localeCompare(String(right ?? ''), 'en', {
            sensitivity: 'base',
          }) * direction
        );
      });
    }

    return result;
  }, [source, search, filters, sort, searchFields, filterFields]);

  // --- pagination ---------------------------------------------------------
  const totalPages = Math.max(1, Math.ceil(processed.length / pageSize));
  // Clamp rather than store: if filtering shrinks the list while the user is
  // on page 5, they should see the last available page, not an empty one.
  const currentPage = Math.min(page, totalPages);

  const paged = useMemo(
    () => processed.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [processed, currentPage, pageSize]
  );

  /** Toggles direction when the same column is chosen twice. */
  const toggleSort = (field) => {
    setSort((current) =>
      current.field === field
        ? { field, direction: current.direction === 'asc' ? 'desc' : 'asc' }
        : { field, direction: 'asc' }
    );
    setPage(1);
  };

  const setFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  const updateSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const clearAll = () => {
    setSearch('');
    setFilters({});
    setPage(1);
  };

  const activeFilterCount =
    Object.values(filters).filter(Boolean).length + (search.trim() ? 1 : 0);

  return {
    items: paged,
    allMatching: processed,
    totalItems: processed.length,
    isFiltered: activeFilterCount > 0,
    activeFilterCount,

    search,
    setSearch: updateSearch,

    filters,
    setFilter,
    clearAll,

    sort,
    toggleSort,

    page: currentPage,
    totalPages,
    pageSize,
    setPage,
  };
}
