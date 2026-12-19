import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { agency, formatAddress } from '../../data/agency';
import './ContactPage.css';

export default function ContactPage() {
  useDocumentTitle('Contact');

  return (
    <div className="page contact-page">
      <div className="container">
        <header className="page__header">
          <h1 className="page__title">Contact DEPDev Region IX</h1>
          <p className="page__lead">
            Get in touch with the Department of Economy, Planning, and
            Development Regional Office IX.
          </p>
        </header>

        <section className="panel contact-details" aria-labelledby="office-contact">
          <h2 id="office-contact">Office contact details</h2>
          <address className="contact-details__list">
            <div className="contact-details__item">
              <MapPin aria-hidden="true" />
              <div>
                <h3>Office address</h3>
                <p>{formatAddress()}</p>
              </div>
            </div>
            <div className="contact-details__item">
              <Phone aria-hidden="true" />
              <div>
                <h3>Telephone</h3>
                <p>
                  <a href={`tel:${agency.telephone.replace(/[^\d+]/g, '')}`}>
                    {agency.telephone}
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-details__item">
              <Mail aria-hidden="true" />
              <div>
                <h3>Email</h3>
                <p>
                  <a href={`mailto:${agency.email}`}>{agency.email}</a>
                </p>
              </div>
            </div>
            <div className="contact-details__item">
              <Globe aria-hidden="true" />
              <div>
                <h3>Website</h3>
                <p>
                  <a href={agency.website} target="_blank" rel="noreferrer">
                    depdev.gov.ph
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-details__item">
              <Clock aria-hidden="true" />
              <div>
                <h3>Office hours</h3>
                <p>{agency.officeHours.weekdays}</p>
              </div>
            </div>
            <div className="contact-details__item">
              <MessageCircle aria-hidden="true" />
              <div>
                <h3>Facebook</h3>
                <p>{agency.facebook}</p>
              </div>
            </div>
          </address>
        </section>
      </div>
    </div>
  );
}
