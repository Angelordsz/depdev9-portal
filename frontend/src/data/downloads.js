/**
 * Downloadable forms, reports and issuances.
 *
 * `file` is the public path a real file would be served from. To publish a
 * file, copy it to frontend/public at that path and add `available: true`
 * to its entry; until then the Downloads page offers "Request a copy" by
 * email instead of a link that would lead nowhere. When the Laravel
 * backend exists, `file` can point at its storage endpoint instead.
 */
export const DOWNLOAD_CATEGORIES = [
  'Forms',
  'Reports',
  'Resolutions',
  'Guidelines',
  'Procurement',
];

export const downloads = [
  {
    id: 'DL-001',
    title: 'Regional Development Data Request Form',
    category: 'Forms',
    description:
      'Form for requesting validated regional development indicators and statistics for research, planning or official use.',
    file: '/files/forms/data-request-form.pdf',
    fileType: 'PDF',
    fileSize: '182 KB',
    updated: '2026-06-15',
    version: 'Version 3',
  },
  {
    id: 'DL-002',
    title: 'Indicator Reporting Template (Annual)',
    category: 'Forms',
    description:
      'Prescribed template for agency focal persons reporting annual accomplishments against the plan results matrix.',
    file: '/files/forms/indicator-reporting-template.xlsx',
    fileType: 'XLSX',
    fileSize: '96 KB',
    updated: '2026-05-30',
    version: 'Version 2',
  },
  {
    id: 'DL-003',
    title: 'Project Proposal Format for RDC Endorsement',
    category: 'Forms',
    description:
      'Prescribed format for programmes and projects submitted for evaluation and endorsement by the Regional Development Council.',
    file: '/files/forms/project-proposal-format.docx',
    fileType: 'DOCX',
    fileSize: '74 KB',
    updated: '2026-04-11',
    version: 'Version 4',
  },
  {
    id: 'DL-004',
    title: 'Quarterly Project Status Report Form',
    category: 'Forms',
    description:
      'Form for implementing agencies reporting the physical and financial accomplishment of monitored projects.',
    file: '/files/forms/quarterly-project-status-report.xlsx',
    fileType: 'XLSX',
    fileSize: '118 KB',
    updated: '2026-07-02',
    version: 'Version 2',
  },
  {
    id: 'DL-005',
    title: 'Zamboanga Peninsula Regional Development Plan 2023-2028',
    category: 'Reports',
    description:
      'The full regional development plan, including the results matrices for each chapter and sector outcome.',
    file: '/files/reports/zampen-rdp-2023-2028.pdf',
    fileType: 'PDF',
    fileSize: '14.2 MB',
    updated: '2024-03-30',
    version: 'Final',
  },
  {
    id: 'DL-006',
    title: 'Regional Development Report 2024',
    category: 'Reports',
    description:
      'Annual assessment of the regional economy and the accomplishment of the regional development plan for 2024.',
    file: '/files/reports/regional-development-report-2024.pdf',
    fileType: 'PDF',
    fileSize: '6.8 MB',
    updated: '2026-06-19',
    version: 'Final',
  },
  {
    id: 'DL-007',
    title: 'Regional Development Investment Program 2026',
    category: 'Reports',
    description:
      'Programmed investment requirements for the region for fiscal year 2026, as confirmed by the Full Council.',
    file: '/files/reports/rdip-2026.pdf',
    fileType: 'PDF',
    fileSize: '3.1 MB',
    updated: '2026-09-04',
    version: 'Confirmed',
  },
  {
    id: 'DL-008',
    title: 'RDC IX Resolution No. 42, series of 2025',
    category: 'Resolutions',
    description:
      'Endorsing the proposed regional infrastructure program for fiscal year 2026 for national funding consideration.',
    file: '/files/resolutions/rdc9-res-42-2025.pdf',
    fileType: 'PDF',
    fileSize: '240 KB',
    updated: '2026-07-16',
    version: 'Certified',
  },
  {
    id: 'DL-009',
    title: 'RDC IX Resolution No. 38, series of 2025',
    category: 'Resolutions',
    description:
      'Adopting the guidelines on the monitoring and evaluation of regionally funded programmes and projects.',
    file: '/files/resolutions/rdc9-res-38-2025.pdf',
    fileType: 'PDF',
    fileSize: '196 KB',
    updated: '2026-04-24',
    version: 'Certified',
  },
  {
    id: 'DL-010',
    title: 'Guidelines on Indicator Reporting and Validation',
    category: 'Guidelines',
    description:
      'Procedures, definitions and documentary requirements for agencies reporting plan indicators through this portal.',
    file: '/files/guidelines/indicator-reporting-guidelines.pdf',
    fileType: 'PDF',
    fileSize: '1.4 MB',
    updated: '2026-05-30',
    version: 'Version 2',
  },
  {
    id: 'DL-011',
    title: 'Citizen’s Charter',
    category: 'Guidelines',
    description:
      'Published charter of frontline services, requirements, processing times and fees of the regional office.',
    file: '/files/guidelines/citizens-charter.pdf',
    fileType: 'PDF',
    fileSize: '2.6 MB',
    updated: '2026-02-20',
    version: 'Edition 4',
  },
  {
    id: 'DL-012',
    title: 'Invitation to Bid: Office Information Technology Equipment',
    category: 'Procurement',
    description:
      'Complete invitation to bid, including the approved budget for the contract and the schedule of bidding activities.',
    file: '/files/procurement/itb-it-equipment-2025-11.pdf',
    fileType: 'PDF',
    fileSize: '410 KB',
    updated: '2026-08-07',
    version: 'Original',
  },
  {
    id: 'DL-013',
    title: 'Notice of Award: Supply of Office Supplies 2025',
    category: 'Procurement',
    description:
      'Notice of award issued for the supply and delivery of common-use office supplies for calendar year 2025.',
    file: '/files/procurement/noa-office-supplies-2025.pdf',
    fileType: 'PDF',
    fileSize: '128 KB',
    updated: '2026-03-12',
    version: 'Original',
  },
  {
    id: 'DL-014',
    title: 'Personal Data Sheet (CS Form No. 212)',
    category: 'Forms',
    description:
      'Civil Service Commission prescribed personal data sheet, required for all applications to posted vacancies.',
    file: '/files/forms/cs-form-212-personal-data-sheet.xlsx',
    fileType: 'XLSX',
    fileSize: '88 KB',
    updated: '2025-10-08',
    version: 'Revised 2017',
  },
];
