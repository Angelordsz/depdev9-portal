/**
 * Agency identity and contact details.
 *
 * Every visible reference to the office name, address, contact details and
 * office hours reads from this file.
 */
export const agency = {
  shortName: 'DEPDev Region IX',
  name: 'Department of Economy, Planning, and Development',
  officeName: 'Regional Office IX',
  fullName:
    'Department of Economy, Planning, and Development — Regional Office IX',
  region: 'Region IX — Zamboanga Peninsula',
  republic: 'Republic of the Philippines',

  address: {
    line1: 'President Corazon C. Aquino Regional Government Center',
    line2: '',
    city: 'Pagadian City',
    province: '',
    country: 'Philippines',
    postalCode: '7016',
  },
  telephone: '(062) 945 0953',
  mobile: '',
  email: 'dro9@depdev.gov.ph',
  website: 'https://depdev.gov.ph',
  facebook: 'DEPDev Zamboanga Peninsula',

  officeHours: {
    weekdays: 'Monday to Friday, 8:00 AM – 5:00 PM',
    note: 'Closed on weekends and declared national and local holidays.',
    lunch: 'No noon break. Frontline services remain open from 12:00 NN – 1:00 PM.',
  },

  plan: {
    title: 'Zamboanga Peninsula Regional Development Plan 2023–2028',
    shortTitle: 'RDP 2023–2028',
  },

  provinces: [
    'Zamboanga del Norte',
    'Zamboanga del Sur',
    'Zamboanga Sibugay',
  ],

  cities: ['Zamboanga City', 'Dapitan City', 'Dipolog City', 'Pagadian City', 'Isabela City'],
};

/** Single-line address, used in the footer and on printed records. */
export function formatAddress() {
  const { line1, line2, city, province, country, postalCode } = agency.address;
  return [line1, line2, city, province, country, postalCode]
    .filter(Boolean)
    .join(', ');
}

export default agency;
