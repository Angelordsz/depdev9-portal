/**
 * Participating agencies that encode development and performance indicators
 * for DEPDev Region IX.
 *
 * Each agency signs in with its own government account; there is no
 * per-person account.
 *
 * Four types take part, as set out in the project scope: Regional Line
 * Agencies (RLA), State Universities and Colleges (SUC), Local Government
 * Units (LGU) and other partner agencies (Partner).
 */
export const agencies = [
  { id: 1, name: 'Department of Health', acronym: 'DOH IX', type: 'RLA', email: 'msantos@doh9.gov.ph', sector: 'Social', status: 'Active' },
  { id: 2, name: 'Department of Education', acronym: 'DepEd IX', type: 'RLA', email: 'jdelacruz@deped9.gov.ph', sector: 'Social', status: 'Active' },
  { id: 3, name: 'Department of Social Welfare and Development', acronym: 'DSWD IX', type: 'RLA', email: 'rreyes@dswd9.gov.ph', sector: 'Social', status: 'Active' },
  { id: 4, name: 'Department of Labor and Employment', acronym: 'DOLE IX', type: 'RLA', email: 'cgarcia@dole9.gov.ph', sector: 'Economic', status: 'Active' },
  { id: 5, name: 'Department of Trade and Industry', acronym: 'DTI IX', type: 'RLA', email: 'afernandez@dti9.gov.ph', sector: 'Economic', status: 'Active' },
  { id: 6, name: 'Department of Environment and Natural Resources', acronym: 'DENR IX', type: 'RLA', email: 'pvillanueva@denr9.gov.ph', sector: 'Environment', status: 'Active' },
  { id: 7, name: 'Department of Agriculture', acronym: 'DA IX', type: 'RLA', email: 'emorales@da9.gov.ph', sector: 'Economic', status: 'Active' },
  { id: 8, name: 'Department of Public Works and Highways', acronym: 'DPWH IX', type: 'RLA', email: 'mtorres@dpwh9.gov.ph', sector: 'Infrastructure', status: 'Active' },
  { id: 9, name: 'Department of Tourism', acronym: 'DOT IX', type: 'RLA', email: 'lcastro@dot9.gov.ph', sector: 'Economic', status: 'Active' },
  { id: 10, name: 'Department of the Interior and Local Government', acronym: 'DILG IX', type: 'RLA', email: 'raquino@dilg9.gov.ph', sector: 'Governance', status: 'Active' },
  { id: 11, name: 'Philippine Statistics Authority', acronym: 'PSA IX', type: 'RLA', email: 'glim@psa9.gov.ph', sector: 'Governance', status: 'Active' },
  { id: 12, name: 'Technical Education and Skills Development Authority', acronym: 'TESDA IX', type: 'RLA', email: 'mramos@tesda9.gov.ph', sector: 'Social', status: 'Active' },
  { id: 13, name: 'Western Mindanao State University', acronym: 'WMSU', type: 'SUC', email: 'pmendoza@wmsu.edu.ph', sector: 'Social', status: 'Active' },
  { id: 14, name: 'J.H. Cerilles State College', acronym: 'JHCSC', type: 'SUC', email: 'dflores@jhcsc.edu.ph', sector: 'Social', status: 'Active' },

  // Local Government Units
  { id: 15, name: 'Provincial Government of Zamboanga del Norte', acronym: 'PG Zamboanga del Norte', type: 'LGU', email: 'ppdo@zamboangadelnorte.gov.ph', sector: 'Governance', status: 'Active' },
  { id: 16, name: 'Provincial Government of Zamboanga del Sur', acronym: 'PG Zamboanga del Sur', type: 'LGU', email: 'ppdo@zamboangadelsur.gov.ph', sector: 'Governance', status: 'Active' },
  { id: 17, name: 'Provincial Government of Zamboanga Sibugay', acronym: 'PG Zamboanga Sibugay', type: 'LGU', email: 'ppdo@zambosibugay.gov.ph', sector: 'Governance', status: 'Active' },
  { id: 18, name: 'City Government of Zamboanga', acronym: 'CG Zamboanga', type: 'LGU', email: 'cpdo@zamboangacity.gov.ph', sector: 'Governance', status: 'Active' },
  { id: 19, name: 'City Government of Pagadian', acronym: 'CG Pagadian', type: 'LGU', email: 'cpdo@pagadiancity.gov.ph', sector: 'Governance', status: 'Active' },
  { id: 20, name: 'City Government of Dipolog', acronym: 'CG Dipolog', type: 'LGU', email: 'cpdo@dipologcity.gov.ph', sector: 'Governance', status: 'Active' },

  // Other partner agencies
  { id: 21, name: 'Zamboanga City Water District', acronym: 'ZCWD', type: 'Partner', email: 'planning@zcwd.gov.ph', sector: 'Infrastructure', status: 'Active' },
  { id: 22, name: 'Zamboanga Economic Zone Authority', acronym: 'ZAMBOECOZONE', type: 'Partner', email: 'planning@zamboecozone.gov.ph', sector: 'Economic', status: 'Active' },
];

export const sectors = ['Economic', 'Social', 'Infrastructure', 'Environment', 'Governance'];

export const agencyTypes = ['RLA', 'SUC', 'LGU', 'Partner'];

/** Full names for the type codes, used in tables and filters. */
export const AGENCY_TYPE_LABELS = {
  RLA: 'Regional Line Agency',
  SUC: 'State University or College',
  LGU: 'Local Government Unit',
  Partner: 'Partner Agency',
};
