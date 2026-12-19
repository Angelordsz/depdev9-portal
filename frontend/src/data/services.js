/**
 * Services offered by the regional office, as published in a citizen's
 * charter. `icon` names a lucide-react icon resolved by the Services page.
 */
export const services = [
  {
    id: 'SVC-01',
    slug: 'development-planning-assistance',
    title: 'Development planning assistance',
    icon: 'ClipboardList',
    summary:
      'Technical assistance to local government units and regional line agencies in preparing, updating and aligning their development plans with the regional development plan.',
    clients: 'Local government units, regional line agencies, state universities and colleges',
    requirements: [
      'Written request addressed to the Regional Director',
      'Copy of the plan or document for review, where applicable',
      'Designation of an agency or local counterpart focal person',
    ],
    processingTime: 'Fifteen (15) working days from receipt of a complete request',
    fee: 'None',
  },
  {
    id: 'SVC-02',
    slug: 'regional-development-data-request',
    title: 'Regional development data request',
    icon: 'Database',
    summary:
      'Provision of validated regional development indicators and statistics for research, planning, academic and official purposes.',
    clients: 'General public, researchers, academic institutions, government agencies',
    requirements: [
      'Accomplished data request form (available on the Downloads page)',
      'Valid identification document',
      'Statement of the purpose for which the data will be used',
    ],
    processingTime: 'Five (5) working days from receipt of a complete request',
    fee: 'None. Reproduction costs apply for printed copies.',
  },
  {
    id: 'SVC-03',
    slug: 'project-evaluation-and-endorsement',
    title: 'Project evaluation and endorsement',
    icon: 'FileCheck',
    summary:
      'Evaluation of proposed programmes and projects for endorsement by the Regional Development Council to national government agencies and funding institutions.',
    clients: 'Local government units, regional line agencies',
    requirements: [
      'Project proposal with feasibility study or business case',
      'Sanggunian resolution endorsing the proposal, for local government units',
      'Certification of counterpart funding, where applicable',
    ],
    processingTime:
      'Subject to the schedule of the Regional Development Council committee concerned',
    fee: 'None',
  },
  {
    id: 'SVC-04',
    slug: 'project-monitoring-and-evaluation',
    title: 'Project monitoring and evaluation',
    icon: 'Activity',
    summary:
      'Monitoring of the physical and financial accomplishment of programmes and projects under the regional development investment programme, including field validation.',
    clients: 'Implementing agencies, local government units',
    requirements: [
      'Quarterly project status report in the prescribed format',
      'Programme of works and financial statement',
      'Geotagged photographs of the project site, where applicable',
    ],
    processingTime: 'Quarterly, following the reporting calendar',
    fee: 'None',
  },
  {
    id: 'SVC-05',
    slug: 'rdc-secretariat-services',
    title: 'Regional Development Council Secretariat services',
    icon: 'Users',
    summary:
      'Secretariat support to the Regional Development Council IX, its sectoral committees and advisory bodies, including the issuance of certified copies of Council resolutions.',
    clients: 'Council members, regional line agencies, local government units, general public',
    requirements: [
      'Written request for certified copies, stating the resolution number and series',
      'Valid identification document',
    ],
    processingTime: 'Three (3) working days from receipt of a complete request',
    fee: 'Certification fee applies for certified true copies.',
  },
  {
    id: 'SVC-06',
    slug: 'public-information-and-research',
    title: 'Public information and research assistance',
    icon: 'BookOpen',
    summary:
      'Access to regional development publications, reports and reference materials, and assistance in locating published regional statistics.',
    clients: 'General public, students, researchers, media',
    requirements: [
      'Written or in-person request stating the material sought',
      'Valid identification document for the use of reading materials on site',
    ],
    processingTime: 'Same day, subject to availability of the material',
    fee: 'None. Reproduction costs apply for photocopies.',
  },
];

/** Plain-language steps shown on the Services page. */
export const serviceSteps = [
  {
    step: 1,
    title: 'Prepare your requirements',
    description:
      'Check the requirements listed for the service you need and download the relevant form from the Downloads page.',
  },
  {
    step: 2,
    title: 'Submit your request',
    description:
      'Submit your accomplished form and supporting documents at the regional office during office hours, or through the official email address published on the Contact page.',
  },
  {
    step: 3,
    title: 'Receive an acknowledgement',
    description:
      'You will receive an acknowledgement with a reference number. Keep this number for any follow-up on your request.',
  },
  {
    step: 4,
    title: 'Claim the output',
    description:
      'Claim your requested document or output within the processing time stated for the service. You will be notified if additional information is required.',
  },
];
