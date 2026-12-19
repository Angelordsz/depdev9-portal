/**
 * Navigation structure.
 *
 * `publicNav` drives the main navigation and the mobile menu on the public
 * site. `portalNav` drives the staff sidebar; each item declares the roles
 * allowed to see it, which the sidebar filters against the signed-in user.
 */
export const publicNav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Development Data', to: '/development-data' },
  { label: 'Announcements', to: '/announcements' },
  { label: 'Downloads', to: '/downloads' },
  { label: 'Contact', to: '/contact' },
];

export const ROLES = {
  ADMIN: 'Administrator',
  VALIDATOR: 'DEPDev Validator',
  FOCAL: 'Agency Focal Person',
};

/**
 * Sidebar entries, filtered by role.
 *
 * Only routes that exist are listed. Dashboard, Reports, User Accounts and
 * Agencies are added here as each module is built, so the sidebar never
 * offers a link that leads nowhere.
 */
export const portalNav = [
  {
    section: 'Data Entry',
    items: [
      {
        label: 'My Assigned Indicators',
        to: '/portal/encoding',
        icon: 'ClipboardEdit',
        roles: [ROLES.FOCAL],
      },
      {
        label: 'Accomplishment Reports',
        to: '/portal/accomplishments',
        icon: 'FileBarChart',
        roles: [ROLES.FOCAL],
      },
    ],
  },
  {
    section: 'Monitoring',
    items: [
      {
        label: 'Dashboard',
        to: '/portal/dashboard',
        icon: 'LayoutDashboard',
        roles: [ROLES.ADMIN, ROLES.VALIDATOR],
      },
      {
        label: 'Validation Queue',
        to: '/portal/validation',
        icon: 'CheckSquare',
        roles: [ROLES.ADMIN, ROLES.VALIDATOR],
      },
    ],
  },
  {
    section: 'Administration',
    items: [
      {
        label: 'Agency Accounts',
        to: '/portal/accounts',
        icon: 'Users',
        roles: [ROLES.ADMIN],
      },
      {
        label: 'Announcements',
        to: '/portal/announcements',
        icon: 'Megaphone',
        roles: [ROLES.ADMIN],
      },
    ],
  },
];

/** Footer link groups. */
export const footerLinks = [
  {
    heading: 'About the Office',
    links: [
      { label: 'Mandate and Functions', to: '/about' },
      { label: 'Regional Development Council', to: '/about#rdc' },
      { label: 'Services Offered', to: '/services' },
    ],
  },
  {
    heading: 'Information',
    links: [
      { label: 'Development Data', to: '/development-data' },
      { label: 'Announcements', to: '/announcements' },
      { label: 'Forms and Downloads', to: '/downloads' },
    ],
  },
  {
    heading: 'Transparency',
    links: [
      { label: 'Accessibility Statement', to: '/accessibility' },
      { label: 'Privacy Notice', to: '/privacy' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];
