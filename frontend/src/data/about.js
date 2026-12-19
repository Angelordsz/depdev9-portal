/**
 * Content for the About page.
 *
 * Sources: Republic Act No. 12145 (Economy, Planning, and Development Act,
 * 10 April 2025), Executive Order No. 325, s. 1996 (reorganising the
 * Regional Development Councils) and the Zamboanga Peninsula Regional
 * Development Plan 2023-2028 Midterm Update.
 *
 * Names of officials are deliberately not hard-coded: they change with
 * appointments. Add them to `leadership` once the office confirms them.
 */

export const overview = [
  'The Department of Economy, Planning, and Development (DEPDev) is the government’s primary socioeconomic planning body. It formulates continuing, coordinated and fully integrated social and economic policies, plans and programmes, and leads the monitoring of how they are carried out.',
  'DEPDev Regional Office IX brings this work to the Zamboanga Peninsula. It prepares and monitors the Regional Development Plan, screens programmes and projects proposed for the region, and serves as the technical secretariat of the Regional Development Council IX, the region’s highest planning and policy-making body.',
];

export const history = [
  {
    year: '1972',
    title: 'Regional planning begins',
    text: 'The National Economic and Development Authority (NEDA) and its regional offices are established, giving each region a planning arm and a Regional Development Council.',
  },
  {
    year: '1996',
    title: 'Regional Development Councils reorganised',
    text: 'Executive Order No. 325 reorganises the Regional Development Councils, with the NEDA Regional Director serving as Vice Chairperson and the regional office as Secretariat.',
  },
  {
    year: '2023',
    title: 'Regional Development Plan 2023-2028',
    text: 'RDC IX approves the Zamboanga Peninsula Regional Development Plan 2023-2028, anchored on the region’s development banner, “VIBRANT Zamboanga Peninsula”.',
  },
  {
    year: '2025',
    title: 'NEDA becomes DEPDev',
    text: 'Republic Act No. 12145, the Economy, Planning, and Development Act, signed on 10 April 2025, reorganises NEDA into the Department of Economy, Planning, and Development. NEDA Region IX becomes DEPDev Regional Office IX.',
  },
  {
    year: '2025',
    title: 'Plan midterm update',
    text: 'The region completes the midterm update of the RDP 2023-2028, revising targets for 2025 to 2028 on the basis of the first two years of implementation.',
  },
];

export const vision = {
  statement:
    'Zamboanga Peninsula as the center of sustainable agri-fishery industries of the Philippines.',
  banner: 'VIBRANT Zamboanga Peninsula',
  bannerNote:
    'The regional development banner that anchors the strategies of the RDP 2023-2028, championing innovation, resilience and inclusive growth toward a “matatag, maginhawa, at panatag na buhay” for every Filipino.',
};

export const functions = [
  {
    icon: 'Compass',
    title: 'Regional development planning',
    text: 'Coordinates the formulation, updating and midterm review of the Regional Development Plan and its results matrix, aligned with the Philippine Development Plan.',
  },
  {
    icon: 'Landmark',
    title: 'Investment programming',
    text: 'Prepares the Regional Development Investment Program and supports the RDC in reviewing the budget proposals of regional line agencies and state universities and colleges.',
  },
  {
    icon: 'FileCheck',
    title: 'Project evaluation',
    text: 'Evaluates programmes and projects proposed for the region and prepares them for endorsement by the Regional Development Council.',
  },
  {
    icon: 'Activity',
    title: 'Monitoring and evaluation',
    text: 'Runs the Regional Project Monitoring and Evaluation System, including field validation of projects, through the Regional Project Monitoring Committee.',
  },
  {
    icon: 'Users',
    title: 'RDC IX Secretariat',
    text: 'Provides technical and administrative secretariat support to the Regional Development Council IX, its sectoral committees and advisory bodies.',
  },
  {
    icon: 'BookOpen',
    title: 'Research and advocacy',
    text: 'Produces socioeconomic reports and policy studies on the region and communicates the Plan to agencies, local governments and the public.',
  },
];

export const divisions = [
  {
    name: 'Office of the Regional Director',
    text: 'Leads the regional office and sits as Vice Chairperson of the Regional Development Council IX.',
  },
  {
    name: 'Policy Formulation and Planning Division',
    text: 'Regional development planning, policy analysis and the RDP results matrix.',
  },
  {
    name: 'Project Development, Investment Programming and Budgeting Division',
    text: 'Investment programming, project evaluation and the RDC budget review.',
  },
  {
    name: 'Project Monitoring and Evaluation Division',
    text: 'Monitoring and evaluation of programmes and projects across the region.',
  },
  {
    name: 'Development Research, Communication and Advocacy Division',
    text: 'Research, public information and advocacy for the regional development agenda.',
  },
  {
    name: 'Finance and Administrative Division',
    text: 'Personnel, finance, procurement, records and general services.',
  },
];

export const rdc = {
  summary:
    'The Regional Development Council IX (RDC IX) is the highest policy-making and planning body of the Zamboanga Peninsula. It coordinates the development efforts of national agencies, local governments and the private sector in the region, approves the Regional Development Plan and the Regional Development Investment Program, and endorses priority programmes and projects for national funding.',
  composition: [
    'Provincial governors and city mayors of the region',
    'Mayors of the provincial capital towns and representatives of the municipal mayors',
    'Regional directors of national government agencies represented in the Council',
    'Private sector representatives, making up at least one-fourth of the membership',
  ],
  leadership: [
    {
      role: 'Chairperson',
      text: 'Appointed by the President of the Philippines from among the Council members.',
    },
    {
      role: 'Vice Chairperson',
      text: 'The Regional Director of DEPDev Regional Office IX.',
    },
    {
      role: 'Secretariat',
      text: 'DEPDev Regional Office IX.',
    },
  ],
  committees: [
    { name: 'Economic Development Committee', text: 'Agriculture, industry, services, trade, investment and finance.' },
    { name: 'Social Development Committee', text: 'Health, education, nutrition, housing, labour and social protection.' },
    { name: 'Infrastructure Development Committee', text: 'Transport, water, energy, communications and other infrastructure.' },
    { name: 'Development Administration Committee', text: 'Governance, peace and security, justice and the bureaucracy.' },
    { name: 'Regional Project Monitoring Committee', text: 'Monitoring and evaluation of programmes and projects in the region.' },
    { name: 'Advisory Committee', text: 'Members of Congress from the region, who advise the Council on legislative concerns.' },
  ],
};

export const regionProfile = {
  name: 'Region IX — Zamboanga Peninsula',
  center: 'Pagadian City (regional government center)',
  lguCount: '75 local government units: 3 provinces, 5 cities and 67 municipalities',
};
