import { Link } from 'react-router-dom';
import { ArrowRight, Download, FileText, Megaphone } from 'lucide-react';
import {
  Alert,
  Card,
  EmptyState,
  ErrorState,
  Loading,
  PerformanceTag,
} from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { getPublicIndicators, getPublicSummary } from '../../services/publicService';
import {
  achievementRate,
  performanceBand,
  PERFORMANCE,
} from '../../utils/performance';
import { getLatestAnnouncements } from '../../services/contentService';
import { agency } from '../../data/agency';
import { formatDate, formatValueWithUnit } from '../../utils/format';
import './HomePage.css';

/** Highlights shown on the landing page: the most recent reporting period. */
function selectHighlights(records, limit = 6) {
  if (!records) return [];
  const latestPeriod = [...new Set(records.map((r) => r.reportingPeriod))].sort().pop();
  return records.filter((r) => r.reportingPeriod === latestPeriod).slice(0, limit);
}

export default function HomePage() {
  useDocumentTitle('Home');

  const summary = useAsync(() => getPublicSummary(), []);
  const indicators = useAsync(() => getPublicIndicators(), []);
  const announcements = useAsync(() => getLatestAnnouncements(4), []);

  const highlights = selectHighlights(indicators.data);

  return (
    <>
      {/* Formal introduction band. Not a marketing hero: it states what
          this office publishes and where the numbers come from. */}
      <section className="intro">
        <div className="container">
          <div className="intro__inner">
            <div className="intro__content">
              <h1 className="intro__title">
                Regional development monitoring for the Zamboanga Peninsula
              </h1>
              <p className="intro__text">
                This portal publishes the validated accomplishment of regional
                line agencies against the targets set in the{' '}
                <strong>{agency.plan.title}</strong>. Figures are released only
                after they have been reviewed by {agency.shortName}, and each
                record cites the agency and the data source it came from.
              </p>
              <div className="btn-group">
                <Link className="btn btn--primary btn--md" to="/development-data">
                  <span className="btn__label">View development data</span>
                  <span className="btn__icon" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>
                <Link className="btn btn--secondary btn--md" to="/services">
                  <span className="btn__label">Services offered</span>
                </Link>
              </div>
            </div>

            <div className="intro__summary">
              {summary.loading ? <Loading label="Loading summary" /> : null}
              {summary.error ? (
                <ErrorState onRetry={summary.reload} />
              ) : null}
              {summary.data ? (
                <dl className="summary">
                  <div className="summary__item">
                    <dt className="summary__label">Published indicators</dt>
                    <dd className="summary__value">
                      {summary.data.publishedIndicators}
                    </dd>
                  </div>
                  <div className="summary__item">
                    <dt className="summary__label">Reporting agencies</dt>
                    <dd className="summary__value">
                      {summary.data.reportingAgencies}
                    </dd>
                  </div>
                  <div className="summary__item">
                    <dt className="summary__label">Targets met or exceeded</dt>
                    <dd className="summary__value">{summary.data.targetsMet}</dd>
                  </div>
                  <div className="summary__item summary__item--wide">
                    <dt className="summary__label">Latest reporting period</dt>
                    <dd className="summary__value summary__value--text">
                      {summary.data.latestPeriod}
                    </dd>
                  </div>
                </dl>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Indicator highlights */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Selected indicators</h2>
            <Link className="section__link" to="/development-data">
              View all published data
            </Link>
          </div>

          {indicators.loading ? <Loading label="Loading indicators" /> : null}
          {indicators.error ? <ErrorState onRetry={indicators.reload} /> : null}

          {indicators.data && highlights.length === 0 ? (
            <EmptyState
              title="No indicators have been published yet"
              description="Validated accomplishment data will appear here once agencies have reported for the current period."
            />
          ) : null}

          {highlights.length > 0 ? (
            <ul className="indicator-list">
              {highlights.map((record) => {
                const rate = achievementRate(record);
                const band = performanceBand(record);
                const met = band === PERFORMANCE.ABOVE || band === PERFORMANCE.ON;

                return (
                  <li className="indicator" key={record.id}>
                    <div className="indicator__head">
                      <span className="indicator__agency">{record.agency}</span>
                      <PerformanceTag band={band} />
                    </div>

                    <h3 className="indicator__name">{record.indicator}</h3>

                    <dl className="indicator__figures">
                      <div>
                        <dt>Target</dt>
                        <dd>{formatValueWithUnit(record.target, record.unit)}</dd>
                      </div>
                      <div>
                        <dt>Accomplishment</dt>
                        <dd className="indicator__actual">
                          {formatValueWithUnit(record.accomplishment, record.unit)}
                        </dd>
                      </div>
                    </dl>

                    {/* Comparison meter: the figures above already carry the
                        data, so the track itself is presentational and the
                        rate is stated in text beneath it. */}
                    {rate !== null ? (
                      <div className="indicator__meter">
                        <div className="indicator__track" aria-hidden="true">
                          <div
                            className={`indicator__fill ${met ? 'is-met' : 'is-below'}`}
                            style={{ width: `${Math.min(rate, 100)}%` }}
                          />
                        </div>
                        <span className="indicator__rate">
                          {rate}% of target
                        </span>
                      </div>
                    ) : null}

                    <p className="indicator__source">
                      {record.reportingPeriod}
                      {record.source ? ` · ${record.source}` : ''}
                    </p>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      </section>

      {/* ---------------------------------------------------- Announcements */}
      <section className="section section--surface section--bordered">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Announcements</h2>
            <Link className="section__link" to="/announcements">
              All announcements
            </Link>
          </div>

          {announcements.loading ? <Loading label="Loading announcements" /> : null}
          {announcements.error ? <ErrorState onRetry={announcements.reload} /> : null}

          {announcements.data ? (
            <ul className="announcement-list">
              {announcements.data.map((item) => (
                <li className="announcement" key={item.id}>
                  <p className="announcement__meta">
                    <span className="announcement__category">{item.category}</span>
                    <time dateTime={item.date}>{formatDate(item.date)}</time>
                  </p>
                  <h3 className="announcement__title">
                    <Link to={`/announcements/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="announcement__summary">{item.summary}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* ------------------------------------------------------- Quick links */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Frequently requested</h2>
          </div>

          <div className="grid grid--tight">
            <div className="col-4 col-md-6">
              <Card
                className="card--linked quick-link"
                title="Forms and downloads"
                titleAs="h3"
              >
                <p className="quick-link__icon" aria-hidden="true">
                  <Download size={22} />
                </p>
                <p>
                  Data request forms, indicator reporting templates, Council
                  resolutions and published reports.
                </p>
                <Link to="/downloads">Go to downloads</Link>
              </Card>
            </div>

            <div className="col-4 col-md-6">
              <Card
                className="card--linked quick-link"
                title="Request regional data"
                titleAs="h3"
              >
                <p className="quick-link__icon" aria-hidden="true">
                  <FileText size={22} />
                </p>
                <p>
                  Requirements, processing time and where to submit a request
                  for validated regional statistics.
                </p>
                <Link to="/services">View service details</Link>
              </Card>
            </div>

            <div className="col-4 col-md-12">
              <Card
                className="card--linked quick-link"
                title="Bids and vacancies"
                titleAs="h3"
              >
                <p className="quick-link__icon" aria-hidden="true">
                  <Megaphone size={22} />
                </p>
                <p>
                  Invitations to bid, notices of award and posted job
                  vacancies at the regional office.
                </p>
                <Link to="/announcements">View announcements</Link>
              </Card>
            </div>
          </div>

          <Alert variant="info" title="About the figures on this site">
            <p>
              Only records that have completed validation by {agency.shortName}{' '}
              are published here. Draft and unvalidated submissions are not
              shown. For the official citation of any figure, please request a
              certified copy through the{' '}
              <Link to="/contact">regional office</Link>.
            </p>
          </Alert>
        </div>
      </section>
    </>
  );
}
