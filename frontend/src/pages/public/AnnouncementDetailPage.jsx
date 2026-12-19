import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumb, EmptyState, ErrorState, Loading } from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  getAnnouncementBySlug,
  getRelatedAnnouncements,
} from '../../services/contentService';
import { formatDate } from '../../utils/format';
import './InfoPages.css';
import './AnnouncementsPage.css';

export default function AnnouncementDetailPage() {
  const { slug } = useParams();
  const announcement = useAsync(() => getAnnouncementBySlug(slug), [slug]);
  const related = useAsync(() => getRelatedAnnouncements(slug), [slug]);

  const item = announcement.data;
  useDocumentTitle(item ? item.title : 'Announcement');

  const notFound = announcement.error?.status === 404;

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Announcements', to: '/announcements' },
          { label: item ? item.title : 'Announcement' },
        ]}
      />

      <div className="page">
        <div className="container">
          {announcement.loading ? <Loading label="Loading announcement" /> : null}

          {notFound ? (
            <EmptyState
              title="Announcement not found"
              description="It may have been removed, or the address may be mistyped."
              action={
                <Link className="btn btn--secondary btn--md" to="/announcements">
                  <span className="btn__label">Back to announcements</span>
                </Link>
              }
            />
          ) : null}

          {announcement.error && !notFound ? (
            <ErrorState onRetry={announcement.reload} />
          ) : null}

          {item ? (
            <div className="info-columns">
              <article className="ann-article">
                <header className="page__header">
                  <p className="info-meta">
                    <span className="info-tag">{item.category}</span>
                    <time dateTime={item.date}>{formatDate(item.date)}</time>
                  </p>
                  <h1 className="page__title ann-article__title">{item.title}</h1>
                  <p className="page__meta">Issued by {item.author}</p>
                </header>

                <div className="info-prose ann-article__body">
                  {item.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>

                {item.tags?.length ? (
                  <p className="info-meta ann-article__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="info-tag info-tag--navy">
                        {tag}
                      </span>
                    ))}
                  </p>
                ) : null}

                <Link className="btn btn--subtle btn--sm" to="/announcements">
                  <span className="btn__icon" aria-hidden="true">
                    <ArrowLeft size={16} />
                  </span>
                  <span className="btn__label">All announcements</span>
                </Link>
              </article>

              <aside className="info-aside" aria-label="Related announcements">
                <div className="panel panel--tight">
                  <h2>More in {item.category}</h2>
                  {related.data?.length ? (
                    <ul>
                      {related.data.map((other) => (
                        <li key={other.id}>
                          <Link to={`/announcements/${other.slug}`}>{other.title}</Link>
                          <span className="ann-related__date">
                            {formatDate(other.date)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="u-text-muted u-text-sm">No other items yet.</p>
                  )}
                </div>
              </aside>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
