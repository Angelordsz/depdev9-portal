import { Link } from 'react-router-dom';
import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import seal from '../assets/logo-64.png';
import { agency, formatAddress } from '../data/agency';
import { footerLinks } from '../data/navigation';
import './SiteFooter.css';

/**
 * Site footer: office identity, contact details, office hours, link
 * groups and the transparency statements expected on a government site.
 */
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container container--header">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <img
              className="site-footer__seal"
              src={seal}
              width="48"
              height="48"
              alt=""
            />
            <div>
              <p className="site-footer__name">{agency.name}</p>
              <p className="site-footer__office">
                {agency.officeName} &middot; {agency.region}
              </p>
            </div>
          </div>

          <address className="site-footer__contact">
            <p className="site-footer__contact-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{formatAddress()}</span>
            </p>
            <p className="site-footer__contact-item">
              <Phone size={16} aria-hidden="true" />
              <span>
                <span className="u-visually-hidden">Telephone: </span>
                {agency.telephone}
              </span>
            </p>
            <p className="site-footer__contact-item">
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${agency.email}`}>
                <span className="u-visually-hidden">Email: </span>
                {agency.email}
              </a>
            </p>
            <p className="site-footer__contact-item">
              <Globe size={16} aria-hidden="true" />
              <a href={agency.website} target="_blank" rel="noreferrer">
                depdev.gov.ph
              </a>
            </p>
            <p className="site-footer__contact-item">
              <MessageCircle size={16} aria-hidden="true" />
              <span>{agency.facebook}</span>
            </p>
            <p className="site-footer__contact-item">
              <Clock size={16} aria-hidden="true" />
              <span>
                {agency.officeHours.weekdays}
                <br />
                <span className="site-footer__hours-note">
                  {agency.officeHours.note}
                </span>
              </span>
            </p>
          </address>
        </div>

        <div className="site-footer__links">
          {footerLinks.map((group) => (
            <nav
              className="site-footer__group"
              key={group.heading}
              aria-label={group.heading}
            >
              <h2 className="site-footer__heading">{group.heading}</h2>
              <ul className="site-footer__list">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link className="site-footer__link" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            &copy; {year} {agency.name}, {agency.officeName}. All rights reserved.
          </p>
          <p className="site-footer__statement">
            This website is committed to meeting WCAG 2.1 Level AA. Read our{' '}
            <Link to="/accessibility">accessibility statement</Link> or report a
            barrier through the <Link to="/contact">contact page</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
