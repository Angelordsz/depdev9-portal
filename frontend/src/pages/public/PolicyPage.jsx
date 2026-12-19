import { Breadcrumb } from '../../components/ui';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { agency, formatAddress } from '../../data/agency';
import './InfoPages.css';

/**
 * Privacy Notice and Accessibility Statement, linked from the footer.
 * One component, two documents: `kind` picks which.
 */
const DOCUMENTS = {
  privacy: {
    title: 'Privacy Notice',
    lead: `How ${agency.shortName} collects, uses and protects personal information submitted through this website.`,
    sections: [
      {
        heading: 'Our commitment',
        paragraphs: [
          `${agency.fullName} respects your right to privacy and processes personal information in accordance with Republic Act No. 10173, the Data Privacy Act of 2012, its implementing rules and the issuances of the National Privacy Commission.`,
        ],
      },
      {
        heading: 'What we collect',
        list: [
          'Name, email address and contact number you give us when you send an enquiry or request a service',
          'Details of the data, document or service you are requesting, and its purpose',
          'For agency focal persons: the name, position, agency and official email address needed to issue and manage a portal account',
          'Basic technical information, such as the pages visited, used only to keep the site secure and working',
        ],
      },
      {
        heading: 'Why we collect it',
        list: [
          'To act on and respond to your enquiry or service request',
          'To issue portal accounts and record who encoded and validated each indicator',
          'To prepare anonymous, aggregate statistics on the use of our services',
        ],
      },
      {
        heading: 'How we protect it',
        paragraphs: [
          'Personal information is accessible only to authorised personnel who need it to perform their duties. It is kept only for as long as necessary for the purpose for which it was collected, or as required by the National Archives of the Philippines retention schedules, and is then disposed of securely.',
          'We do not sell or share your personal information with third parties, except where required by law or with your consent.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You have the right to be informed, to access, to object, to correct, to erasure or blocking, to data portability, to file a complaint and to damages, as provided under the Data Privacy Act.',
        ],
      },
      {
        heading: 'Contact our Data Protection Officer',
        paragraphs: [
          `Send privacy concerns to the Data Protection Officer, ${agency.fullName}, ${formatAddress()}, or by email at ${agency.email}.`,
        ],
      },
    ],
  },
  accessibility: {
    title: 'Accessibility Statement',
    lead: `${agency.shortName} wants everyone to be able to use this website, including people with disabilities.`,
    sections: [
      {
        heading: 'Our standard',
        paragraphs: [
          'This website aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, in support of Republic Act No. 7277, the Magna Carta for Disabled Persons, as amended, and Batas Pambansa Blg. 344, the Accessibility Law.',
        ],
      },
      {
        heading: 'What we have done',
        list: [
          'All pages can be used with a keyboard alone, with a visible focus indicator and a “skip to main content” link',
          'Text and background colours are chosen to meet the WCAG contrast ratio of at least 4.5 to 1',
          'Data tables have captions and header cells that screen readers announce',
          'Status is never shown by colour alone; every badge and chart carries a text label',
          'Pages reflow on small screens and can be zoomed to 200 percent without losing content',
          'Printed copies of the data tables keep their headings and source',
        ],
      },
      {
        heading: 'Known limitations',
        paragraphs: [
          'Some documents on the Downloads page may be scanned PDF files that screen readers cannot read. Accessible copies of any document are available on request.',
        ],
      },
      {
        heading: 'Feedback',
        paragraphs: [
          `If you have difficulty using any part of this website, please tell us by email at ${agency.email} or by telephone at ${agency.telephone}. We aim to respond within three (3) working days.`,
        ],
      },
    ],
  },
};

export default function PolicyPage({ kind }) {
  const doc = DOCUMENTS[kind];
  useDocumentTitle(doc.title);

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: doc.title }]} />

      <div className="page">
        <div className="container container--narrow">
          <header className="page__header">
            <h1 className="page__title">{doc.title}</h1>
            <p className="page__lead">{doc.lead}</p>
          </header>

          <div className="panel info-prose">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="info-section__title" style={{ fontSize: 'var(--font-size-lg)' }}>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p key={text.slice(0, 40)}>{text}</p>
                ))}
                {section.list ? (
                  <ul>
                    {section.list.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
