/**
 * Portal notifications shown to signed-in staff.
 * `type` selects the icon and accent used by the notification list.
 */
export const notifications = [
  {
    id: 1,
    type: 'reminder',
    title: 'Encoding deadline approaching',
    message: 'DOT IX has not yet resubmitted its Annual 2025 indicators. Deadline: 15 December 2025.',
    date: '2026-09-01',
    read: false,
    agency: 'DOT IX',
  },
  {
    id: 2,
    type: 'submission',
    title: 'New records submitted',
    message: 'TESDA IX submitted one Annual 2025 indicator for validation.',
    date: '2026-08-30',
    read: false,
    agency: 'TESDA IX',
  },
  {
    id: 3,
    type: 'submission',
    title: 'New records submitted',
    message: 'DILG IX submitted one Annual 2025 indicator for validation.',
    date: '2026-08-28',
    read: false,
    agency: 'DILG IX',
  },
  {
    id: 4,
    type: 'submission',
    title: 'New records submitted',
    message: 'DENR IX submitted one Annual 2025 indicator for validation.',
    date: '2026-08-26',
    read: false,
    agency: 'DENR IX',
  },
  {
    id: 5,
    type: 'returned',
    title: 'Record returned to agency',
    message: 'DOT IX tourist arrivals record was returned: no accomplishment value and no cited source.',
    date: '2026-08-11',
    read: true,
    agency: 'DOT IX',
  },
  {
    id: 6,
    type: 'approved',
    title: 'Records approved',
    message: 'DTI IX Annual 2025 enterprise assistance record has been validated and approved.',
    date: '2026-05-19',
    read: true,
    agency: 'DTI IX',
  },
  {
    id: 7,
    type: 'approved',
    title: 'Records approved',
    message: 'DepEd IX Annual 2025 completion rate records have been validated and approved.',
    date: '2026-04-05',
    read: true,
    agency: 'DepEd IX',
  },
];
