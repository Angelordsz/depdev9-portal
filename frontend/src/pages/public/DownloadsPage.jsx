import { useMemo, useState } from 'react';
import { FileText, Mail, Search } from 'lucide-react';
import {
  Alert,
  Breadcrumb,
  EmptyState,
  ErrorState,
  Loading,
} from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { DOWNLOAD_CATEGORIES, getDownloads } from '../../services/contentService';
import { agency } from '../../data/agency';
import { formatDate } from '../../utils/format';
import './InfoPages.css';
import './DownloadsPage.css';

/* global __PUBLIC_PATH__ */
const BASE_PATH = __PUBLIC_PATH__;

/** A file is linked only once it is marked as uploaded in data/downloads. */
function fileUrl(item) {
  return `${BASE_PATH}${item.file.replace(/^\//, '')}`;
}

function requestLink(item) {
  const subject = encodeURIComponent(`Request for a copy: ${item.title}`);
  return `mailto:${agency.email}?subject=${subject}`;
}

export default function DownloadsPage() {
  useDocumentTitle('Downloads');

  const downloads = useAsync(() => getDownloads(), []);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const all = useMemo(() => downloads.data || [], [downloads.data]);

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
      return `${item.title} ${item.description}`.toLowerCase().includes(term);
    });
  }, [all, category, search]);

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Downloads' }]} />

      <div className="page">
        <div className="container">
          <header className="page__header">
            <h1 className="page__title">Downloads</h1>
            <p className="page__lead">
              Forms, plans and reports, Council resolutions, guidelines and
              procurement notices issued by {agency.shortName}.
            </p>
          </header>

          <div className="info-filters" style={{ gridTemplateColumns: '1fr' }}>
            <div>
              <label className="combobox__label" htmlFor="dl-search">
                Search downloads
              </label>
              <div className="search-input">
                <Search className="search-input__icon" size={18} aria-hidden="true" />
                <input
                  id="dl-search"
                  type="search"
                  className="control search-input__control"
                  placeholder="Document title or description"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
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
                onClick={() => setCategory('')}
              >
                All<span className="chip__count">({all.length})</span>
              </button>
            </li>
            {DOWNLOAD_CATEGORIES.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                >
                  {name}
                  <span className="chip__count">({counts[name] || 0})</span>
                </button>
              </li>
            ))}
          </ul>

          {downloads.loading ? <Loading label="Loading downloads" /> : null}
          {downloads.error ? <ErrorState onRetry={downloads.reload} /> : null}

          {downloads.data && filtered.length === 0 ? (
            <EmptyState
              title="No documents found"
              description="Try another keyword or choose a different category."
            />
          ) : null}

          {filtered.length > 0 ? (
            <ul className="dl-list">
              {filtered.map((item) => (
                <li key={item.id} className="dl-item">
                  <span className="dl-item__icon" aria-hidden="true">
                    <FileText size={22} />
                    <span className="dl-item__type">{item.fileType}</span>
                  </span>

                  <div className="dl-item__body">
                    <p className="info-meta">
                      <span className="info-tag info-tag--navy">{item.category}</span>
                      <span>Updated {formatDate(item.updated)}</span>
                      {item.version ? <span>{item.version}</span> : null}
                    </p>
                    <h2 className="dl-item__title">{item.title}</h2>
                    <p className="dl-item__text">{item.description}</p>
                  </div>

                  <div className="dl-item__action">
                    {item.available ? (
                      <a
                        className="btn btn--primary btn--sm"
                        href={fileUrl(item)}
                        download
                      >
                        <span className="btn__label">
                          Download {item.fileType}
                          {item.fileSize ? `, ${item.fileSize}` : ''}
                        </span>
                      </a>
                    ) : (
                      <a className="btn btn--secondary btn--sm" href={requestLink(item)}>
                        <span className="btn__icon" aria-hidden="true">
                          <Mail size={16} />
                        </span>
                        <span className="btn__label">Request a copy</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : null}

          <Alert variant="info" title="Can't find a document?">
            <p>
              Documents not yet available for download can be requested by
              email at <a href={`mailto:${agency.email}`}>{agency.email}</a> or
              by telephone at {agency.telephone}, {agency.officeHours.weekdays}.
            </p>
          </Alert>
        </div>
      </div>
    </>
  );
}
