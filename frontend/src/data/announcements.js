/**
 * Public announcements, advisories and news releases.
 *
 * `slug` is the public URL segment. `body` is an array of paragraphs so the
 * detail page can render them without parsing markup.
 */
export const ANNOUNCEMENT_CATEGORIES = [
  'Advisory',
  'News Release',
  'Bid and Award',
  'Job Vacancy',
  'Resolution',
];

export const announcements = [
  {
    id: 'ANN-2026-021',
    slug: 'rdc-ix-full-council-third-quarter-2026-meeting',
    title: 'RDC IX Full Council convenes for the third quarter 2026 meeting',
    category: 'News Release',
    date: '2026-09-04',
    author: 'DEPDev Region IX Secretariat',
    summary:
      'The Regional Development Council IX confirmed the 2027 Regional Development Investment Program and endorsed twelve priority infrastructure projects for national funding.',
    body: [
      'The Regional Development Council IX (RDC IX) held its third quarter Full Council meeting on 3 September 2026 at the Regional Government Center in Pagadian City, presided over by the Council Chairperson with DEPDev Region IX sitting as Secretariat.',
      'The Council confirmed the 2027 Regional Development Investment Program and endorsed twelve priority infrastructure projects for inclusion in the national budget, covering farm-to-market roads, water supply systems and health facility upgrades across the three provinces of the region.',
      'The Council also reviewed the Annual 2025 accomplishment of the Zamboanga Peninsula Regional Development Plan 2023-2028. Of the indicators validated to date, the Secretariat noted that the majority have met or exceeded their annual targets, with shortfalls concentrated in secondary education completion and tourist arrivals.',
      'Regional line agencies were reminded to submit their outstanding Annual 2025 accomplishments through this portal on or before 30 September 2026.',
    ],
    status: 'published',
    tags: ['RDC IX', 'RDIP', 'Full Council'],
  },
  {
    id: 'ANN-2026-020',
    slug: 'deadline-submission-annual-2025-indicators',
    title: 'Advisory: Final deadline for outstanding Annual 2025 indicator accomplishments',
    category: 'Advisory',
    date: '2026-09-01',
    author: 'Policy Formulation and Planning Division',
    summary:
      'Agencies with unsubmitted or returned Annual 2025 records must complete them on or before 30 September 2026.',
    body: [
      'All participating regional line agencies (RLAs) and state universities and colleges (SUCs) with outstanding Annual 2025 indicator accomplishments are directed to complete their submissions through the Development Monitoring Portal on or before 30 September 2026.',
      'Submissions must include the data source for every reported figure. Records submitted without a cited source will be returned to the encoding agency for completion, which may delay the consolidation of the regional report.',
      'Agency focal persons who have not yet received their portal credentials should coordinate with the Policy Formulation and Planning Division through the contact details published on this site.',
      'A returned record must be corrected and resubmitted; it is not counted as submitted until it has been validated.',
    ],
    status: 'published',
    tags: ['Deadline', 'Indicator Reporting'],
  },
  {
    id: 'ANN-2026-019',
    slug: 'zampen-rdp-midterm-update-public-consultation',
    title: 'Public consultation on the mid-term update of the Zamboanga Peninsula RDP 2023-2028',
    category: 'Advisory',
    date: '2026-08-21',
    author: 'Development Research, Communication and Advocacy Division',
    summary:
      'Stakeholder consultations on the mid-term update of the regional development plan will be held in Pagadian City, Dipolog City and Zamboanga City in October 2026.',
    body: [
      'DEPDev Region IX will conduct a series of stakeholder consultations on the mid-term update of the Zamboanga Peninsula Regional Development Plan 2023-2028.',
      'The consultations are open to local government units, civil society organisations, the academe, the private sector and other interested parties. Sessions will be held in Pagadian City, Dipolog City and Zamboanga City during October 2026. Exact venues and dates will be announced on this page.',
      'Written position papers may be submitted to the Development Research Division in advance of the consultations. Submissions should identify the specific chapter or outcome being addressed.',
    ],
    status: 'published',
    tags: ['Public Consultation', 'RDP 2023-2028'],
  },
  {
    id: 'ANN-2026-010',
    slug: 'regional-statistics-month-observance',
    title: 'Region IX observes the National Statistics Month',
    category: 'News Release',
    date: '2026-08-14',
    author: 'DEPDev Region IX Secretariat',
    summary:
      'The regional observance highlighted the use of administrative data in monitoring the regional development plan and recognised three agencies for consistent and complete reporting.',
    body: [
      'The Regional Statistics Committee IX, with DEPDev Region IX as vice-chair, led the regional observance of the National Statistics Month with a forum on the use of administrative data in development planning.',
      'The forum brought together statistics focal persons from regional line agencies, local government units and state universities and colleges to discuss data quality, timeliness and the consistent use of definitions across reporting agencies.',
      'Three agencies were recognised for consistent and complete submission of their plan indicators during the reporting year.',
    ],
    status: 'published',
    tags: ['Statistics', 'RSC IX'],
  },
  {
    id: 'ANN-2026-018',
    slug: 'invitation-to-bid-office-equipment-2026-08',
    title: 'Invitation to Bid: Supply and delivery of office information technology equipment',
    category: 'Bid and Award',
    date: '2026-08-07',
    author: 'Bids and Awards Committee',
    summary:
      'The Bids and Awards Committee invites eligible suppliers to bid for the supply and delivery of information technology equipment for the regional office.',
    body: [
      'The Bids and Awards Committee of DEPDev Region IX invites eligible and interested suppliers to submit bids for the supply and delivery of office information technology equipment.',
      'Bidding will be conducted through open competitive bidding procedures in accordance with the implementing rules and regulations of Republic Act No. 9184, the Government Procurement Reform Act.',
      'Prospective bidders may obtain the bidding documents from the Bids and Awards Committee Secretariat during office hours. The complete invitation, including the approved budget for the contract and the schedule of activities, is available on the Downloads page of this site.',
    ],
    status: 'published',
    tags: ['Procurement', 'RA 9184'],
  },
  {
    id: 'ANN-2026-017',
    slug: 'job-vacancy-economic-development-specialist-ii',
    title: 'Job Vacancy: Economic Development Specialist II',
    category: 'Job Vacancy',
    date: '2026-07-28',
    author: 'Human Resource Management Unit',
    summary:
      'DEPDev Region IX is accepting applications for one permanent position of Economic Development Specialist II under the Policy Formulation and Planning Division.',
    body: [
      'DEPDev Region IX is accepting applications for one (1) permanent position of Economic Development Specialist II under the Policy Formulation and Planning Division.',
      'Applicants must be citizens of the Philippines and must meet the qualification standards prescribed by the Civil Service Commission for the position, including the required education, training, experience and eligibility.',
      'Interested applicants must submit a letter of application, a fully accomplished Personal Data Sheet with a recent passport-sized photograph, a Work Experience Sheet, and authenticated copies of their eligibility, transcript of records and certificates of training.',
      'Applications must reach the Human Resource Management Unit on or before the closing date stated in the published vacancy notice. Applications received after the closing date will not be considered.',
    ],
    status: 'published',
    tags: ['Vacancy', 'Civil Service'],
  },
  {
    id: 'ANN-2026-016',
    slug: 'rdc-ix-resolution-2026-042',
    title: 'RDC IX Resolution No. 42, series of 2026',
    category: 'Resolution',
    date: '2026-07-16',
    author: 'RDC IX Secretariat',
    summary:
      'Endorsing the proposed regional infrastructure program for fiscal year 2027 to the national government for funding consideration.',
    body: [
      'RDC IX Resolution No. 42, series of 2026, endorses the proposed regional infrastructure program for fiscal year 2027 to the national government for funding consideration.',
      'The resolution was adopted during the second quarter Full Council meeting following the review and recommendation of the Infrastructure Development Committee.',
      'The full text of the resolution is available for download from the Downloads page of this site.',
    ],
    status: 'published',
    tags: ['RDC IX', 'Resolution', 'Infrastructure'],
  },
  {
    id: 'ANN-2026-012',
    slug: 'portal-scheduled-maintenance-march-2026',
    title: 'Advisory: Scheduled maintenance of the Development Monitoring Portal',
    category: 'Advisory',
    date: '2026-07-03',
    author: 'Management Information Systems Unit',
    summary:
      'The portal will be unavailable for scheduled maintenance. Agencies are advised to save encoded records before the maintenance window begins.',
    body: [
      'The Development Monitoring Portal will undergo scheduled maintenance to apply system updates.',
      'Agency focal persons are advised to save any encoded records before the maintenance window begins. Records that are saved as drafts will not be affected.',
      'Normal service will resume immediately after the maintenance window. The Management Information Systems Unit will post a notice on this page once the work is complete.',
    ],
    status: 'published',
    tags: ['System Maintenance'],
  },
  {
    id: 'ANN-2026-015',
    slug: 'regional-development-report-2025-released',
    title: 'Regional Development Report 2025 now available',
    category: 'News Release',
    date: '2026-06-19',
    author: 'Development Research, Communication and Advocacy Division',
    summary:
      'The annual assessment of the regional economy and the accomplishment of the RDP 2023-2028 for calendar year 2025 is now available for download.',
    body: [
      'The Regional Development Report 2025 is now available for download from this site.',
      'The report presents the annual assessment of the regional economy and the accomplishment of the Zamboanga Peninsula Regional Development Plan 2023-2028 for calendar year 2025, organised by sector outcome.',
      'Printed copies are available at the regional office for local government units and academic institutions upon written request.',
    ],
    status: 'published',
    tags: ['Publication', 'RDP 2023-2028'],
  },
  {
    id: 'ANN-2026-013',
    slug: 'orientation-agency-focal-persons-2026',
    title: 'Orientation for agency focal persons on indicator reporting',
    category: 'News Release',
    date: '2026-06-05',
    author: 'Policy Formulation and Planning Division',
    summary:
      'Newly designated focal persons from twelve regional line agencies attended an orientation on encoding and submitting plan indicators through the portal.',
    body: [
      'Newly designated agency focal persons from twelve regional line agencies and two state universities and colleges attended an orientation on indicator reporting conducted by the Policy Formulation and Planning Division.',
      'The orientation covered the structure of the plan results matrix, the definitions and computation of assigned indicators, the required supporting documentation, and the encoding and submission workflow of this portal.',
      'Agencies that were unable to send a representative may request a separate briefing through the regional office.',
    ],
    status: 'published',
    tags: ['Training', 'Focal Persons'],
  },
  {
    id: 'ANN-2026-011',
    slug: 'advisory-office-hours-during-holidays',
    title: 'Advisory: Office hours during the holiday period',
    category: 'Advisory',
    date: '2026-05-22',
    author: 'Finance and Administrative Division',
    summary:
      'Frontline services will follow adjusted hours during declared holidays. Online services on this portal remain available at all times.',
    body: [
      'Frontline services at the regional office will follow adjusted hours during declared national and local holidays.',
      'Clients are encouraged to transact during regular office hours, Monday to Friday, 8:00 AM to 5:00 PM. There is no noon break; frontline services remain open from 12:00 NN to 1:00 PM.',
      'Online services on this portal, including access to published development data and downloadable forms, remain available at all times.',
    ],
    status: 'published',
    tags: ['Office Hours'],
  },
  {
    id: 'ANN-2026-014',
    slug: 'regional-project-monitoring-committee-field-validation',
    title: 'Regional Project Monitoring Committee conducts field validation',
    category: 'News Release',
    date: '2026-05-08',
    author: 'Project Monitoring and Evaluation Division',
    summary:
      'The committee conducted field validation of eighteen ongoing infrastructure projects across the three provinces of the region.',
    body: [
      'The Regional Project Monitoring Committee conducted field validation of eighteen ongoing infrastructure projects across Zamboanga del Norte, Zamboanga del Sur and Zamboanga Sibugay.',
      'The validation covered physical accomplishment, compliance with programme of works, and the status of right-of-way acquisition where applicable.',
      'Findings and recommendations were transmitted to the implementing agencies concerned and will be reported to the Council at its next regular meeting.',
    ],
    status: 'published',
    tags: ['RPMC', 'Project Monitoring'],
  },
];
