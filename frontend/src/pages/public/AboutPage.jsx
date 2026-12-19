import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  Compass,
  FileCheck,
  Landmark,
  Users,
} from 'lucide-react';
import { Breadcrumb } from '../../components/ui';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { agency, formatAddress } from '../../data/agency';
import {
  divisions,
  functions,
  history,
  overview,
  rdc,
  regionProfile,
  vision,
} from '../../data/about';
import './InfoPages.css';

const ICONS = { Activity, BookOpen, Compass, FileCheck, Landmark, Users };

export default function AboutPage() {
  useDocumentTitle('About');

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <div className="page">
        <div className="container">
          <header className="page__header">
            <h1 className="page__title">About {agency.shortName}</h1>
            <p className="page__lead">
              The planning arm of the national government in the Zamboanga
              Peninsula, and the Secretariat of the Regional Development
              Council IX.
            </p>
          </header>

          <section className="info-section info-prose" aria-labelledby="about-overview">
            <h2 id="about-overview" className="info-section__title">
              Who we are
            </h2>
            {overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </section>

          <section className="info-section" aria-labelledby="about-vision">
            <h2 id="about-vision" className="u-visually-hidden">
              Regional vision and development banner
            </h2>
            <div className="info-highlight">
              <div>
                <p className="info-highlight__label">Regional vision</p>
                <p className="info-highlight__statement">{vision.statement}</p>
              </div>
              <div>
                <p className="info-highlight__label">Development banner</p>
                <p className="info-highlight__statement">{vision.banner}</p>
                <p className="info-highlight__note">{vision.bannerNote}</p>
              </div>
            </div>
          </section>

          <section className="info-section" aria-labelledby="about-mandate">
            <h2 id="about-mandate" className="info-section__title">
              Mandate and functions
            </h2>
            <div className="info-prose">
              <p>
                Under Republic Act No. 12145, the Economy, Planning, and
                Development Act, the regional offices of DEPDev carry out the
                Department&rsquo;s functions at the regional level and serve
                as Secretariat to the Regional Development Councils. In the
                Zamboanga Peninsula this covers the following:
              </p>
            </div>
            <ul className="info-grid info-grid--3">
              {functions.map((item) => {
                const Icon = ICONS[item.icon] || Compass;
                return (
                  <li key={item.title} className="info-card">
                    <span className="info-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3 className="info-card__title">{item.title}</h3>
                    <p className="info-card__text">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="info-section" aria-labelledby="about-history">
            <h2 id="about-history" className="info-section__title">
              Our history
            </h2>
            <ol className="timeline">
              {history.map((item) => (
                <li key={item.title} className="timeline__item">
                  <span className="timeline__year">{item.year}</span>
                  <h3 className="timeline__title">{item.title}</h3>
                  <p className="timeline__text">{item.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="info-section" aria-labelledby="about-org">
            <h2 id="about-org" className="info-section__title">
              Organisation
            </h2>
            <ul className="info-grid info-grid--3">
              {divisions.map((item) => (
                <li key={item.name} className="info-card">
                  <h3 className="info-card__title">{item.name}</h3>
                  <p className="info-card__text">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="rdc" className="info-section" aria-labelledby="about-rdc">
            <h2 id="about-rdc" className="info-section__title">
              Regional Development Council IX
            </h2>
            <div className="info-prose">
              <p>{rdc.summary}</p>

              <h3>Membership</h3>
              <ul>
                {rdc.composition.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>Officers</h3>
            </div>
            <dl className="info-dl">
              {rdc.leadership.map((item) => (
                <Fragment key={item.role}>
                  <dt>{item.role}</dt>
                  <dd>{item.text}</dd>
                </Fragment>
              ))}
            </dl>

            <div className="info-prose">
              <h3>Sectoral committees</h3>
            </div>
            <ul className="info-grid info-grid--3">
              {rdc.committees.map((item) => (
                <li key={item.name} className="info-card">
                  <h3 className="info-card__title">{item.name}</h3>
                  <p className="info-card__text">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="info-section" aria-labelledby="about-region">
            <h2 id="about-region" className="info-section__title">
              The region we serve
            </h2>
            <dl className="info-dl">
              <dt>Region</dt>
              <dd>{regionProfile.name}</dd>
              <dt>Provinces</dt>
              <dd>{agency.provinces.join(', ')}</dd>
              <dt>Cities</dt>
              <dd>{agency.cities.join(', ')}</dd>
              <dt>Local governments</dt>
              <dd>{regionProfile.lguCount}</dd>
              <dt>Regional center</dt>
              <dd>{regionProfile.center}</dd>
              <dt>Regional plan</dt>
              <dd>
                {agency.plan.title} &mdash;{' '}
                <Link to="/development-data">see the core indicators</Link>
              </dd>
              <dt>Office address</dt>
              <dd>{formatAddress()}</dd>
            </dl>
          </section>
        </div>
      </div>
    </>
  );
}
