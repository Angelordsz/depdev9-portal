import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import {
  Breadcrumb,
  EmptyState,
  ErrorState,
  Loading,
  Pagination,
} from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  ANNOUNCEMENT_CATEGORIES,
  getAnnouncements,
} from '../../services/contentService';
import { formatDate } from '../../utils/format';
import './InfoPages.css';
import './AnnouncementsPage.css';

const PAGE_SIZE = 8;

export default function AnnouncementsPage() {
  useDocumentTitle('Announcements');

  const announcements = useAsync(() => getAnnouncements(), []);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const all = useMemo(() => announcements.data || [], [announcements.data]);

  const counts = useMemo(() => {
    const result = {};
    for (const item of all) result[item.category] = (result[item.category] || 0) + 1;
    return result;
  }, [all]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return all.filter((item) => {
      if (category && item.category !== category) return false;
      if (!term) return true;
      return [item.title, item.summary, item.author, ...(item.tags || [])]
        .join(' ')
        .toLowerCase()
        .includes(term);
    });
  }, [all, category, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const items = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const chooseCategory = (next) => {
    setCategory(next);
    setPage(1);
  };

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Announcements' }]} />

      <div className="page">
        <div className="container">
          <header className="page__header">
            <h1 className="page__title">Announcements</h1>
            <p className="page__lead">
              Advisories, news releases, bid notices, job vacancies and
              Council resolutions from DEPDev Region IX and the Regional
              Development Council IX.
            </p>
          </header>

          <div className="info-filters info-filters--single">
            <div>
              <label className="combobox__label" htmlFor="ann-search">
                Search announcements
              </label>
              <div className="search-input">
                <Search className="search-input__icon" size={18} aria-hidden="true" />
                <input
                  id="ann-search"
                  type="search"
                  className="control search-input__control"
                  placeholder="Title, topic or issuing office"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                />
              </div>
            </div>
          </div>

          <ul className="chip-group" aria-label="Filter by category">
            <li>
              <button
                type="button"
                className="chip"
                aria-pressed={category === ''}
                onClick={() => chooseCategory('')}
              >
                All<span className="chip__count">({all.length})</span>
              </button>
            </li>
            {ANNOUNCEMENT_CATEGORIES.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={category === name}
                  onClick={() => chooseCategory(name)}
                >
                  {name}
                  <span className="chip__count">({counts[name] || 0})</span>
                </button>
              </li>
            ))}
          </ul>

          {announcements.loading ? <Loading label="Loading announcements" /> : null}
          {announcements.error ? <ErrorState onRetry={announcements.reload} /> : null}

          {announcements.data && filtered.length === 0 ? (
            <EmptyState
              title="No announcements found"
              description="Try another keyword or choose a different category."
            />
          ) : null}

          {items.length > 0 ? (
            <>
              <p className="info-count" aria-live="polite">
                Showing <strong>{filtered.length}</strong>{' '}
                {filtered.length === 1 ? 'announcement' : 'announcements'}
              </p>

              <ul className="ann-list">
                {items.map((item) => (
                  <li key={item.id} className="ann-item">
                    <p className="info-meta">
                      <span className="info-tag">{item.category}</span>
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                      <span>{item.author}</span>
                    </p>
                    <h2 className="ann-item__title">
                      <Link to={`/announcements/${item.slug}`}>{item.title}</Link>
                    </h2>
                    <p className="ann-item__summary">{item.summary}</p>
                  </li>
                ))}
              </ul>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filtered.length}
                pageSize={PAGE_SIZE}
                onPageChange={setPage}
                label="Announcements"
              />
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
