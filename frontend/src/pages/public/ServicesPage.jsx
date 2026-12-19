import { Link } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  ClipboardList,
  Clock,
  Database,
  FileCheck,
  Mail,
  Users,
} from 'lucide-react';
import { Alert, Breadcrumb, ErrorState, Loading } from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { getServices, getServiceSteps } from '../../services/contentService';
import { agency } from '../../data/agency';
import './InfoPages.css';
import './ServicesPage.css';

const ICONS = { Activity, BookOpen, ClipboardList, Database, FileCheck, Users };

/**
 * Services offered to the public, laid out the way a citizen's charter
 * presents them: who may avail, requirements, processing time and fees.
 */
export default function ServicesPage() {
  useDocumentTitle('Services');

  const services = useAsync(() => getServices(), []);
  const steps = useAsync(() => getServiceSteps(), []);

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />

      <div className="page">
        <div className="container">
          <header className="page__header">
            <h1 className="page__title">Services</h1>
            <p className="page__lead">
              Frontline services of {agency.shortName}, as listed in our
              Citizen&rsquo;s Charter. All services are free of charge unless
              stated otherwise.
            </p>
          </header>

          <div className="info-columns">
            <div>
              {services.loading ? <Loading label="Loading services" /> : null}
              {services.error ? <ErrorState onRetry={services.reload} /> : null}

              {services.data ? (
                <>
                  <nav className="service-index" aria-label="Services on this page">
                    <ul>
                      {services.data.map((service) => (
                        <li key={service.id}>
                          <a href={`#${service.slug}`}>{service.title}</a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <ol className="service-list">
                    {services.data.map((service, index) => {
                      const Icon = ICONS[service.icon] || ClipboardList;
                      return (
                        <li key={service.id} id={service.slug} className="service">
                          <header className="service__head">
                            <span className="info-card__icon" aria-hidden="true">
                              <Icon size={20} />
                            </span>
                            <div>
                              <p className="service__number">Service {index + 1}</p>
                              <h2 className="service__title">{service.title}</h2>
                            </div>
                          </header>

                          <p className="service__summary">{service.summary}</p>

                          <dl className="service__facts">
                            <div>
                              <dt>Who may avail</dt>
                              <dd>{service.clients}</dd>
                            </div>
                            <div>
                              <dt>Processing time</dt>
                              <dd>{service.processingTime}</dd>
                            </div>
                            <div>
                              <dt>Fees</dt>
                              <dd>{service.fee}</dd>
                            </div>
                          </dl>

                          <h3 className="service__subhead">Requirements</h3>
                          <ul className="service__requirements">
                            {service.requirements.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </li>
                      );
                    })}
                  </ol>
                </>
              ) : null}

              <section className="info-section" aria-labelledby="how-to-avail">
                <h2 id="how-to-avail" className="info-section__title">
                  How to avail of a service
                </h2>
                {steps.data ? (
                  <ol className="step-list">
                    {steps.data.map((item) => (
                      <li key={item.step} className="step">
                        <span className="step__number" aria-hidden="true">
                          {item.step}
                        </span>
                        <div>
                          <h3 className="step__title">{item.title}</h3>
                          <p className="step__text">{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </section>
            </div>

            <aside className="info-aside" aria-label="Service information">
              <div className="panel panel--tight">
                <h2>
                  <Clock size={18} aria-hidden="true" /> Office hours
                </h2>
                <p className="u-mt-0">{agency.officeHours.weekdays}</p>
                <p className="u-text-sm u-text-muted">{agency.officeHours.note}</p>
              </div>

              <div className="panel panel--tight">
                <h2>
                  <Mail size={18} aria-hidden="true" /> Send a request
                </h2>
                <p className="u-mt-0">
                  Email your request and requirements to{' '}
                  <a href={`mailto:${agency.email}`}>{agency.email}</a> or call{' '}
                  {agency.telephone}.
                </p>
                <ul>
                  <li>
                    <Link to="/downloads">Forms and downloads</Link>
                  </li>
                  <li>
                    <Link to="/contact">Contact details</Link>
                  </li>
                </ul>
              </div>

              <Alert variant="info" title="Anti-Red Tape Act">
                <p>
                  These services follow the processing times set under
                  Republic Act No. 11032, the Ease of Doing Business and
                  Efficient Government Service Delivery Act of 2018.
                </p>
              </Alert>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
