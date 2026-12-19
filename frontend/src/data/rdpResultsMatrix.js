/**
 * Zamboanga Peninsula RDP 2023-2028 Midterm Update - core indicator results
 * matrix, as published by the client in "ZamPen RDP 2023-2028 Midterm Update
 * (as of 29 August 2025)".
 *
 * Values are kept as printed in the source (strings), so qualifiers such as
 * "decreasing", "Actual", "n.d.", ranges ("0.3-0.4") and footnote asterisks
 * survive unchanged. Conventions:
 *
 *   baseline       value as printed; '-' where the source has no baseline
 *   baselineYear   the year in brackets beside the baseline
 *   accomplishment { 2023, 2024, 2025 } - null means not yet reported
 *   target         [2025, 2026, 2027, 2028], or a single string when the
 *                  source states one target for the whole period
 *
 * The midterm update was cut off in August 2025, so it carries no 2025
 * accomplishment figures. The 2025 column is present so agencies' 2025
 * actuals can be added here once they are validated.
 */

export const MATRIX_YEARS = {
  accomplishment: [2023, 2024, 2025],
  target: [2025, 2026, 2027, 2028],
};

export const MATRIX_SOURCE =
  'Zamboanga Peninsula Regional Development Plan 2023-2028 Midterm Update (as of 29 August 2025)';

/**
 * Builds one indicator row.
 * acc = [2023, 2024] or [2023, 2024, 2025]; target = array of four or string.
 */
function row(indicator, [baseline, baselineYear], acc, target, mov, agency, extra = {}) {
  return {
    indicator,
    baseline,
    baselineYear: baselineYear || '',
    accomplishment: { 2023: acc[0] ?? null, 2024: acc[1] ?? null, 2025: acc[2] ?? null },
    target,
    mov,
    agency,
    ...extra,
  };
}

const LOWER = { lowerIsBetter: true };

// --------------------------------------------------------------------------
// Chapter 4.1 Boost Health
// --------------------------------------------------------------------------
const FHSIS = 'FHSIS / Admin data';
const DOH = 'DOH ZPCHD';

const health = {
  id: '4.1',
  title: 'Boost Health',
  sector: 'Social development',
  outcomes: [
    {
      title: 'Impact indicators',
      indicators: [
        row('Maternal mortality ratio (per 100,000 live births) decreased', ['61.4', '2022'], ['16.74', '89.03'], ['114', '104', '94', '84'], FHSIS, DOH, LOWER),
        row('Infant mortality rate (per 1,000 live births) decreased', ['6.7', '2022'], ['4.73', '7.44'], ['14', '13', '12', '11'], FHSIS, DOH, LOWER),
        row('Neonatal mortality rate (per 1,000 live births) decreased', ['3.7', '2022'], ['2.7', '4.45'], ['12', '12', '12', '12'], FHSIS, DOH, LOWER),
        row('Under-five mortality rate (per 1,000 live births) decreased', ['9.5', '2022'], ['8.26', '11.86'], ['25', '25', '25', '25'], FHSIS, DOH, LOWER),
        row('Mortality rate due to cardiovascular disease (per 1,000 population aged 30-70) decreased', ['84.8', '2022'], ['13.11', '15.67'], 'Decreasing', FHSIS, DOH, LOWER),
        row('Mortality rate due to cancer (per 1,000 population aged 30-70) decreased', ['31.1', '2022'], ['18.82', '21.50'], 'Decreasing', FHSIS, DOH, LOWER),
        row('Mortality rate due to diabetes (per 1,000 population aged 30-70) decreased', ['14.4', '2022'], ['10.72', '12.78'], 'Decreasing', FHSIS, DOH, LOWER),
        row('Mortality rate due to chronic respiratory diseases (per 1,000 population aged 30-70) decreased', ['31', '2022'], ['11.47', '11.15'], 'Decreasing', FHSIS, DOH, LOWER),
        row('Death rate due to traffic accidents (per 100,000 population) decreased', ['8.0', '2020'], ['4.45', '6.63'], ['6.0', '5.6', '5.2', '4.8'], FHSIS, DOH, LOWER),
        row('Antiretroviral therapy coverage among people living with HIV increased', ['-'], ['70-54-15', '62-55-14'], '95-95-95 (95% of PLHIV know their status; 95% on ART; 95% virally suppressed)', 'FHSIS', DOH),
      ],
    },
    {
      title: 'Outcome 1: Social determinants of health improved',
      indicators: [
        row('Proportion of households with access to basic water supply (%) increased', ['-'], ['74.95', '92.58'], '92.49', FHSIS, DOH),
        row('Proportion of households using safely managed drinking-water services (%) increased', ['-'], ['53.40', '60.40'], ['78.01', '82.41', '86.81', '91.21'], FHSIS, DOH),
        row('Proportion of households with access to basic sanitation facility (%) increased', ['-'], ['60.01', '89.94'], '89.09', FHSIS, DOH),
        row('Proportion of households using safely managed sanitation services (%) increased', ['-'], ['53.39', '68.77'], ['78.81', '83.05', '87.29', '91.53'], FHSIS, DOH),
      ],
    },
    {
      title: 'Outcome 2: Healthy choices and behavior enabled',
      indicators: [
        row('Demand for modern family planning satisfied (%) increased', ['42%', '2017'], ['73.28', '85.80'], '75', FHSIS, DOH),
        row('Proportion of fully immunized children (%) increased', ['56%', '2022'], ['54.43', '63.46'], '95', FHSIS, DOH),
      ],
    },
    {
      title: 'Outcome 3: Access, quality, and efficiency of healthcare services improved',
      indicators: [
        row('Percentage of women aged 15-49 who received antenatal care from skilled health personnel (% of 8 antenatal visits) increased', ['80.85', '2021'], ['81.62', '79.12'], ['89.30', '90.50', '91.60', '92.70'], FHSIS, DOH),
        row('Proportion of target population covered by social health insurance (%) increased', ['99.23', '2022'], ['102', '81'], ['100', '100', '100', '100'], 'Admin data', 'PhilHealth IX'),
      ],
    },
    {
      title: 'Outcome 4: Health systems strengthened',
      indicators: [
        row('Percent of LGUs with functional epidemiology and surveillance unit increased', ['-'], ['100', '100'], ['67', '73', '83', '100'], FHSIS, DOH),
        row('Number of research projects endorsed for funding increased', ['4', '2022'], ['5', '1'], ['3', '3', '3', '3'], 'Admin data', DOH),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 4.2 Improve Education and Lifelong Learning
// --------------------------------------------------------------------------
const DEPED = 'DepEd IX';
const EBEIS = 'EBEIS';
const TESDA = 'TESDA IX';
const T2MIS = 'T2MIS';

const education = {
  id: '4.2',
  title: 'Improve Education and Lifelong Learning',
  sector: 'Social development',
  outcomes: [
    {
      title: 'Outcome 1: Quality, inclusive, adaptive, resilient, and future-ready basic education for all achieved',
      indicators: [
        row('Cohort survival rate, elementary (%)', ['91.13%', '2021'], ['99.06%', '90.03%'], ['93.89%', '94.83%', '95.78%', '96.74%'], EBEIS, DEPED),
        row('Cohort survival rate, junior high school (%)', ['93.31%', '2021'], ['85.26%', '75.10%'], ['96.14%', '97.10%', '98.07%', '99.05%'], EBEIS, DEPED),
        row('Cohort survival rate, senior high school (%)', ['79.21%', '2021'], ['76.42%', '62.50%'], ['81.61%', '82.43%', '83.25%', '84.08%'], EBEIS, DEPED),
        row('Dropout (school leavers) rate, elementary (%)', ['3.02%', '2021'], ['0.18%', '1.63%'], ['2.76%', '2.70%', '2.65%', '2.59%'], EBEIS, DEPED, LOWER),
        row('Dropout (school leavers) rate, junior high school (%)', ['4.58%', '2021'], ['5.25%', '9.05%'], ['4.18%', '4.05%', '3.93%', '3.82%'], EBEIS, DEPED, LOWER),
        row('Dropout (school leavers) rate, senior high school (%)', ['4.72%', '2021'], ['5.24%', '9.16%'], ['4.58%', '4.53%', '4.49%', '4.44%'], EBEIS, DEPED, LOWER),
        row('Net enrollment rate, kindergarten (%)', ['67.24%', '2021'], ['75.47%', '75.21%'], ['71.36%', '72.78%', '74.24%', '75.72%'], EBEIS, DEPED),
        row('Net enrollment rate, elementary (%)', ['89.19%', '2021'], ['87.80%', '86.07%'], ['94.65%', '96.54%', '98.47%', '100.44%'], EBEIS, DEPED),
        row('Net enrollment rate, junior high school (%)', ['74.84%', '2021'], ['77.91%', '73.45%'], ['78.26%', '79.43%', '80.62%', '81.83%'], EBEIS, DEPED),
        row('Net enrollment rate, senior high school (%)', ['38.45%', '2021'], ['57.60%', '59.18%'], ['41.77%', '42.94%', '44.14%', '45.38%'], EBEIS, DEPED),
        row('Completion rate, elementary (%)', ['84.54%', '2021'], ['98.72%', '88.84%'], ['89.71%', '91.51%', '93.34%', '95.21%'], EBEIS, DEPED),
        row('Completion rate, junior high school (%)', ['87.1%', '2021'], ['84.85%', '73.05%'], ['92.43%', '94.28%', '96.17%', '98.09%'], EBEIS, DEPED),
        row('Completion rate, senior high school (%)', ['77%', '2021'], ['73.96%', '60.79%'], ['81.71%', '83.35%', '85.01%', '86.71%'], EBEIS, DEPED),
        row('Transition rate, Grade 6 to 7 (%)', ['NA'], ['98.15%', '95.06%'], ['100%', '100%', '100%', '100%'], EBEIS, DEPED),
        row('Transition rate, Grade 10 to 11 (%)', ['NA'], ['95.54%', '93.48%'], ['100%', '100%', '100%', '100%'], EBEIS, DEPED),
      ],
    },
    {
      title: 'Outcome 3: Quality TVET for decent work, sustainable development and global citizenship achieved',
      indicators: [
        row('TESDA graduates, institution-based training', ['15,126', '2022'], ['18,906', '24,120'], ['24,448', '18,384', '19,303', '20,268'], T2MIS, TESDA),
        row('TESDA graduates, enterprise-based training', ['2,241', '2022'], ['3,899', '5,439'], ['6,985', '2,722', '2,858', '3,000'], T2MIS, TESDA),
        row('TESDA graduates, community-based training', ['24,947', '2022'], ['43,872', '34,290'], ['36,671', '30,321', '31,837', '33,428'], T2MIS, TESDA),
        row('TVET certification rate (%)', ['92%', '2022'], ['90.70%', '91.52%'], ['93.00%', '93.50%', '94.00%', '94.50%'], T2MIS, TESDA),
        row('Employment rate of TVET graduates (%)', ['85%', '2022'], ['79%', null], ['78.98%', '85%', '85%', '85%'], T2MIS, TESDA),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 5 Increase Income-Earning Ability
// --------------------------------------------------------------------------
const DOLE = 'DOLE IX';
const DOLE_DATA = 'DOLE Admin Data';

const income = {
  id: '5',
  title: 'Increase Income-Earning Ability',
  sector: 'Social development',
  outcomes: [
    {
      title: 'Outcome 1: Employability in quality jobs increased',
      indicators: [
        row('Number of Special Program for Employment of Students (SPES) beneficiaries increased', ['9,970', '2022'], ['8,879', '6,712'], ['5,700', '6,175*', '8,653', '9,518'], DOLE_DATA, DOLE),
        row('Number of Government Internship Program beneficiaries', ['-', '2022'], ['1,210', '3,039'], ['1,750', 'Actual', 'Actual', 'Actual'], DOLE_DATA, DOLE),
      ],
    },
    {
      title: 'Outcome 2: Access to employment opportunities expanded',
      indicators: [
        row('Placement rate of PESOs (%) increased', ['90%', '2022'], ['95.2%', '91.7%'], ['83%', '83%', '83%', '83%'], DOLE_DATA, DOLE),
        row('Number of individuals reached by labor market information', ['273,622', '2022'], ['279,939', '460,533'], ['85,000', '85,000', '85,000', '85,000'], DOLE_DATA, DOLE),
        row('Number of DOLE Integrated Livelihood Program beneficiaries', ['1,045', '2022'], ['4,972', '4,946'], ['1,850', '2,985*', '2,045', 'n.d.'], DOLE_DATA, DOLE),
        row('Number of TUPAD Program beneficiaries', ['310,067', '2022'], ['138,605', '278,663'], ['155,675', 'Actual', 'Actual', 'Actual'], DOLE_DATA, DOLE),
        row('Number of establishments inspected (Labor Inspection Program)', ['2,018', '2022'], ['603', '706'], ['5,677', 'n.d.', 'n.d.', 'n.d.'], DOLE_DATA, DOLE),
        row('Number of Labor and Employment Education Program beneficiaries', ['66,665', '2022'], ['60,255', '63,276'], ['58,668', 'n.d.', 'n.d.', 'n.d.'], DOLE_DATA, DOLE),
      ],
    },
    {
      title: 'Outcome 3: Shared labor market governance',
      indicators: [
        row('Number of resolutions or position papers on labor and employment issues submitted to the National Tripartite Industrial Peace Council', ['-', '2022'], ['12', '8'], ['2', 'n.d.', 'n.d.', 'n.d.'], DOLE_DATA, DOLE),
        row("Number of workers served (Workers' Organizations Development Program)", ['63', '2022'], ['145', '232'], ['100', 'n.d.', 'n.d.', 'n.d.'], DOLE_DATA, DOLE),
        row('Number of workers served (Family Welfare Program and Kasambahay Program)', ['3,591', '2022'], ['2,347', '2,133'], ['Actual', 'n.d.', 'n.d.', 'n.d.'], DOLE_DATA, DOLE),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 6.1 Ensure Food Security and Proper Nutrition
// --------------------------------------------------------------------------
const NNC = 'NNC IX';
const OPT = 'OPT Plus Results';

const nutrition = {
  id: '6.1',
  title: 'Ensure Food Security and Proper Nutrition',
  sector: 'Social development',
  outcomes: [
    {
      title: 'Outcome 1: Sufficient and stable supply of food commodities attained',
      indicators: [
        row('Food inflation rate (%) kept within target', ['3.1', '2021'], ['8.5', '4.1'], ['Below 3', 'Below 3', 'Below 3', 'Below 3'], 'PSA', 'PSA IX', LOWER),
      ],
    },
    {
      title: 'Outcome 3: Nutrition across all ages improved',
      indicators: [
        row('Prevalence of stunting among children under 5 years (%) decreased', ['8.5', '2022'], ['5.70', '5.2'], ['6.37', '5.67', '4.96', '4.25'], OPT, NNC, LOWER),
        row('Prevalence of wasting among children under 5 years (%) decreased', ['2.8', '2022'], ['2.0', '1.5'], ['2.4', '2.27', '2.13', '2.0'], OPT, NNC, LOWER),
        row('Prevalence of underweight among children under 5 years (%) decreased', ['4.8', '2022'], ['3.5', '3.0'], ['3.6', '3.2', '2.8', '2.4'], OPT, NNC, LOWER),
        row('Prevalence of overweight among children under 5 years (%) decreased', ['2.2', '2022'], ['1.53', '1.35'], ['2.05', '2.0', '1.95', '1.09'], OPT, NNC, LOWER),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 6.2 Strengthen Social Protection
// --------------------------------------------------------------------------
const DSWD = 'DSWD IX';
const DSWD_DATA = 'DSWD Admin Data';

const socialProtection = {
  id: '6.2',
  title: 'Strengthen Social Protection',
  sector: 'Social development',
  outcomes: [
    {
      title: 'Outcome 1: Individual and lifecycle risks mitigated',
      indicators: [
        row('Number of Conditional Cash Transfer beneficiaries covered', ['287,736', '2022'], ['285,475', '283,010'], ['286,562', '310,772', '342,204', '356,619'], DSWD_DATA, DSWD),
        row('Number of eligible senior citizens who received social pension', ['207,254', '2022'], ['217,051', '222,207'], ['216,571', '178,186', '236,843', '239,165'], DSWD_DATA, DSWD),
        row('Number of beneficiaries under the Expanded Centenarian Act', ['-', '2022'], ['8', '70'], ['8,866*', '9,698*', '10,183*', '10,692*'], DSWD_DATA, DSWD, { note: 'Target includes octogenarians and nonagenarians.' }),
        row('Number of clients served in residential and non-residential care facilities', ['5,797', '2022'], ['4,969', '7,087'], ['5,829', '5,919', '5,778', '5,721'], DSWD_DATA, DSWD),
        row('Number of trafficked persons provided with social services', ['432', '2022'], ['205', '297'], ['314', '202', '264', '260'], DSWD_DATA, DSWD),
      ],
    },
    {
      title: 'Outcome 2: Economic risks managed',
      indicators: [
        row('Number of SLP households with one adult member assisted through employment facilitation or micro-enterprise track', ['12,731', '2022'], ['171', '15,614'], ['11,261', '11,204', '12,945', '12,945'], DSWD_DATA, DSWD),
      ],
    },
    {
      title: 'Outcome 4: Governance and political risks addressed',
      indicators: [
        row('Number of LGUs compliant with social welfare development laws', ['-', '2022'], ['22', '69'], ['70', '75', '75', '75'], DSWD_DATA, DSWD),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 7 Modernize Agriculture and Agribusiness
// --------------------------------------------------------------------------
const DA = 'DA IX';
const DA_SRC = 'PSA IX, DA IX, PCA IX, PhilFIDA IX';

const agriculture = {
  id: '7',
  title: 'Modernize Agriculture and Agribusiness',
  sector: 'Economic development',
  outcomes: [
    {
      title: 'Outcome 1: Efficiency of agriculture, forestry and fisheries (AFF) production enhanced',
      indicators: [
        row('Growth in AFF gross value added (% in constant prices) increased', ['2.5', '2022-2023'], ['1.9', '-3.4'], ['0.3-0.4', '0.4-0.5', '0.4-0.5', '0.4-0.8'], DA_SRC, DA),
        row('AFF share to GRDP (%)', ['18.7', '2022'], ['17.1', '15.8'], ['17.38', '17.08', '16.79', '16.52'], DA_SRC, DA),
        row('Average yield, palay (MT/ha)', ['4.12', '2022'], ['4.13', '4.13'], ['4.46', '4.53', '4.6', '4.66'], DA_SRC, DA),
        row('Average yield, white corn (MT/ha)', ['1.44', '2022'], ['1.41', '1.43'], ['1.79', '1.85', '1.91', '1.98'], DA_SRC, DA),
        row('Average yield, yellow corn (MT/ha)', ['2.66', '2022'], ['2.92', '3.22'], ['3.53', '3.63', '3.74', '3.85'], DA_SRC, DA),
        row('Livestock volume of production, carabao (MT)', ['7,842', '2022'], ['7,527.73', '7,765.08'], ['8,334', '8,513', '8,701', '8,896'], DA_SRC, DA),
        row('Livestock volume of production, cattle (MT)', ['9,750', '2022'], ['9,395.94', '10,091.49'], ['9,737', '9,640', '9,836', '9,934'], DA_SRC, DA),
        row('Livestock volume of production, hog (MT)', ['85,147', '2022'], ['91,718.20', '84,411.01'], ['89,010', '91,236', '93,516', '95,854'], DA_SRC, DA),
        row('Livestock volume of production, goat (MT)', ['2,657', '2022'], ['2,591.25', '2,257.41'], ['2,552', '2,603', '2,655', '2,708'], DA_SRC, DA),
        row('Livestock volume of production, chicken (MT)', ['39,689', '2022'], ['38,005.05', '40,455.04'], ['45,291', '46,876', '48,399', '49,972'], DA_SRC, DA),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 8 Revitalize Industry
// --------------------------------------------------------------------------
const DTI = 'DTI IX';

const industry = {
  id: '8',
  title: 'Revitalize Industry',
  sector: 'Economic development',
  outcomes: [
    {
      title: 'Outcome 1: Domestic market production and supply base expanded',
      indicators: [
        row('Industry GVA share to GRDP (%) increased', ['29.7', '2021'], ['28.8', '29.3'], ['30.53', '30.78', '31.03', '31.28'], 'Official Statistics', 'PSA IX'),
        row('Growth rate of industry GVA (%) increased', ['7.4', '2021'], ['1.8', '5.8'], ['7.4', '7.8', '8.0', '8.1'], 'Official Statistics', 'PSA IX'),
        row('Number of common or shared service facilities established and maintained', ['92', '2021'], ['240', '181'], ['145', '145', '145', '145'], 'PGS Scorecard', DTI),
      ],
    },
    {
      title: 'Outcome 2: Value chain approach intensified',
      indicators: [
        row('Number of beneficiaries of training, reskilling and retooling activities', ['10,863', '2021'], ['37,361', '41,199'], ['12,575', '13,204', '13,864', '14,557'], 'Industry Cluster Reports', DTI),
        row('Number of Halal products certified', ['13', '2021'], ['37', '31'], ['19', '20', '22', '24'], 'PGS Scorecard', DTI),
        row('Number of prototypes developed by existing FABLABs', ['134', '2021'], ['115', '216'], ['155', '163', '171', '180'], 'ONG Report', DTI),
        row('Number of startups and innovative products increased', ['20', '2021'], ['41', '261'], ['155', '163', '171', '180'], 'ONG Report', DTI),
        row('Number of new business models', ['2', '2021'], ['5', '10'], ['15', '20', '25', '30'], 'PGS Scorecard', DTI),
      ],
    },
    {
      title: 'Outcome 3: Inter-sectoral linkages enhanced',
      indicators: [
        row('Number of industry roadmaps, policies, plans, researches, studies and position papers formulated', ['55', '2021'], ['30', '93'], ['55', '55', '55', '55'], 'OORC', DTI),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 9 Reinvigorate Services
// --------------------------------------------------------------------------
const DOT = 'DOT IX';
const CDA = 'CDA IX';

const services = {
  id: '9',
  title: 'Reinvigorate Services',
  sector: 'Economic development',
  outcomes: [
    {
      title: 'Outcome 1: Market access and development achieved',
      indicators: [
        row('GVA growth rate in the services sector (%) improved', ['6.0', '2021'], ['7.0', '5.8'], ['5.1-6.6', '5.5-6.3', '5.7-7.2', '5.9-7.3'], 'National Income Accounts', 'PSA IX'),
        row('Services share to GRDP (%) increased', ['51.57', '2021'], ['54.1', '54.9'], ['51.84', '51.89', '51.93', '51.95'], 'National Income Accounts', 'PSA IX'),
        row('Number of tourist arrivals increased', ['367,163', '2021'], ['1,292,313', '1,953,463'], ['1,018,702', '1,111,316', '1,314,643', '1,481,748'], 'Annual Report', DOT),
        row('Number of cooperative handholding services increased', ['283', '2021'], ['286', '289'], ['292', '295', '298', '300'], 'CSM', CDA),
        row('Number of issued Cooperative Certificates of Registration increased', ['37', '2021'], ['40', '43'], ['45', '48', '51', '55'], 'CoR', CDA),
      ],
    },
    {
      title: 'Outcome 2: Creativity and innovation in value proposition strengthened',
      indicators: [
        row('Number of MSMEs assisted increased', ['26,812', '2021'], ['28,321', '28,722'], ['30,000', '32,000', '35,000', '38,000'], 'Annual Report', DTI),
        row('Number of LGUs that formulated a tourism development plan increased', ['7', '2021'], ['1', '9'], ['18', '26', '33', '40'], 'Annual Report', DOT),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 11 Promote Trade and Investments
// --------------------------------------------------------------------------
const ZEZ = 'ZAMBOECOZONE';

const trade = {
  id: '11',
  title: 'Promote Trade and Investments',
  sector: 'Economic development',
  outcomes: [
    {
      title: 'Outcome 1: Global position of ZamPen export sectors restored, sustained, and strengthened',
      indicators: [
        row('Amount of exports generated (US$ million) increased', ['152.09', '2021'], ['55.89', '184.15'], ['176.06', '184.87', '194.11', '203.82'], 'BOC Report', DTI),
        row('Number of investors increased', ['147', '2021'], ['140', '177'], ['156', '159', '162', '165'], 'OORC', DTI),
      ],
    },
    {
      title: 'Outcome 2: Total investments increased and targeted to boost trade, skills upgrading and sustainability',
      indicators: [
        row('Actual investments by the Zamboanga City Special Economic Zone Authority (PHP million) increased', ['2,500', '2021'], ['2,672', '3,387'], ['3,800', '3,900', '4,000', '4,100'], 'Annual Report', ZEZ),
        row('Number of registered ecozone locators increased', ['85', '2021'], ['108', '143'], ['102', '104', '106', '108'], 'Annual Report', ZEZ),
        row('Amount of foreign direct investment in the ecozone (PHP million) increased', ['360', '2021'], ['430.74', '480.38'], ['510', '560', '610', '660'], 'Annual Report', ZEZ),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 12 Promote Financial Inclusion and Improve Public Financial Mgt
// --------------------------------------------------------------------------
const finance = {
  id: '12',
  title: 'Promote Financial Inclusion and Improve Public Financial Management',
  sector: 'Economic development',
  outcomes: [
    {
      title: 'Outcome 1: Financial inclusion and innovation accelerated',
      indicators: [
        row('Number of banks increased', ['279', '2022'], ['282', '286'], ['-', '-', '-', '-'], 'BSP', 'BSP'),
        row('Number of ATMs increased', ['442', '2022'], ['453', '443'], ['-', '-', '-', '-'], 'BSP', 'BSP'),
        row('Number of financial learning activities conducted increased', ['44', '2022'], ['43', '71'], ['40', '40', '40', '40'], 'BSP', 'BSP'),
      ],
    },
    {
      title: 'Outcome 2: Local government finance strengthened',
      indicators: [
        row('LGUs’ NTA dependency rate (%) decreased', ['91', '2022'], ['88', '88'], ['-', '-', '-', '-'], 'BLGF IX', 'BLGF IX', LOWER),
      ],
    },
    {
      title: 'Outcome 3: Efficient taxation implemented and public financial management improved',
      indicators: [
        row('Tax revenue (PHP billion) increased', ['7.62', '2022'], ['9.20', '10.50'], ['11.96', '13.64', '15.55', '17.72'], 'BIR', 'BIR'),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 14.1 Ensure Peace and Security
// --------------------------------------------------------------------------
const PRO = 'PRO 9';

const peace = {
  id: '14.1',
  title: 'Ensure Peace and Security',
  sector: 'Peace, security and governance',
  outcomes: [
    {
      title: 'Outcome 1: Protection and development of conflict-affected communities sustained',
      indicators: [
        row('Beneficiary barangays of the Barangay Development Program provided with socio-economic interventions', ['84', '2022'], ['39', '31'], ['50', '55', '61', '67'], 'Admin data', 'DILG IX'),
        row('Former rebels provided with assistance (%)', ['100%', '2022'], ['100%', '100%'], ['100%', '100%', '100%', '100%'], 'Admin data', 'DILG IX'),
      ],
    },
    {
      title: 'Outcome 2: Quality of life of people safeguarded from criminality',
      indicators: [
        row('Number of murder cases decreased by 10% annually', ['200', '2022'], ['232', '252'], ['162', '146', '132', '119'], 'Admin data', PRO, LOWER),
        row('Monthly non-index crime rate reduced', ['6.77', '2022'], ['7.33', '8.52'], ['5.48', '4.93', '4.44', '3.99'], 'Admin data', PRO, LOWER),
        row('Crime clearance efficiency rate improved', ['100%', '2022'], ['99.70%', '99.80%'], ['100%', '100%', '100%', '100%'], 'Admin data', PRO),
        row('Crime solution efficiency rate improved', ['100%', '2022'], ['83.78%', '83.61%'], ['100%', '100%', '100%', '100%'], 'Admin data', PRO),
      ],
    },
    {
      title: 'Outcome 3: Protection and safety from natural hazards and other security threats ensured',
      indicators: [
        row('Fireman to population ratio (1:2,000) maintained', ['1:2,317', '2022'], ['1:216', '1:2,122'], ['1:2,000', '1:2,000', '1:2,000', '1:2,000'], 'Admin data', 'BFP IX'),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 15 Practice Good Governance
// --------------------------------------------------------------------------
const DILG = 'DILG IX';
const CSC = 'CSC IX';

const governance = {
  id: '15',
  title: 'Practice Good Governance and Improve Bureaucratic and Regulatory Efficiency',
  sector: 'Peace, security and governance',
  outcomes: [
    {
      title: 'Outcome 1: Participatory governance deepened',
      indicators: [
        row('Number of LGUs with local special bodies meeting the required minimum membership maintained', ['75', '2022'], ['75', '75'], ['75', '75', '75', '75'], 'Admin data', DILG),
        row('Number of LGUs with functional CSO desks increased', ['32', '2022'], ['75', '63'], ['50', '65', '70', '75'], 'Admin data', DILG),
        row("Percentage of LGUs with People's Council increased", ['20%', '2022'], ['27%', '48%'], ['60%', '70%', '80%', '90%'], 'Admin data', DILG),
      ],
    },
    {
      title: 'Outcome 2: Public accountability and integrity bolstered',
      indicators: [
        row('Number of LGUs compliant with the Full Disclosure Policy maintained', ['75', '2022'], ['75', '75'], ['75', '75', '75', '75'], 'Admin data', DILG),
        row('Number of LGUs that consistently receive awards or incentives for the Seal of Good Local Governance', ['6', '2022'], ['10', '22'], ['9', '10', '11', '12'], 'Admin data', DILG),
      ],
    },
    {
      title: 'Outcome 3: Government systems and mechanisms rationalized and strengthened',
      indicators: [
        row('Number of LGUs provided with technical assistance on Ease of Doing Business maintained', ['10', '2022'], ['42', '75'], ['12', '12', '12', '12'], 'Admin data', DILG),
        row('Number of LGUs with development plan maintained', ['12', '2022'], ['31', '47'], ['50', '52', '55', '57'], 'Admin data', DILG),
      ],
    },
    {
      title: 'Outcome 4: Competent, motivated, agile and resilient public servants supported',
      indicators: [
        row('Number of HRM systems recognized maintained', ['12', '2022'], ['17', '8'], ['14', '16', '17', '18'], 'Admin data', CSC),
      ],
    },
  ],
};

// --------------------------------------------------------------------------
// Chapter 16 Accelerate Climate Action and Strengthen Disaster Resilience
// --------------------------------------------------------------------------
const MGB = 'MGB IX';
const OCD = 'OCD IX';

const climate = {
  id: '16',
  title: 'Accelerate Climate Action and Strengthen Disaster Resilience',
  sector: 'Environment and resilience',
  outcomes: [
    {
      title: 'Outcome 1: Climate and disaster risk resilience of communities and institutions increased',
      indicators: [
        row('Quadrangle mapping and updating of 1:10,000-scale geohazard maps increased', ['11', '2022'], ['5', '4'], ['4', '4', '4', '4'], 'Admin data', MGB),
        row('Groundwater resource availability and vulnerability assessment increased', ['58', '2022'], ['3', '3'], ['3', '3', '3', '3'], 'Admin data', MGB),
        row('Coastal geohazard assessment reports increased', ['16', '2022'], ['8', '4'], ['4', '4', '4', '4'], 'Admin data', MGB),
        row('Number of individuals employed in the mining industry increased', ['1,095', '2022'], ['1,326', '1,777'], ['1,459', '1,605', '1,766', '1,943'], 'Admin data', MGB),
        row('Number of vulnerability and risk assessments conducted increased', ['5', '2022'], ['5', '4'], ['6', '6', '6', '6'], 'Admin data', OCD),
        row('Number of LGUs with Local Disaster Risk Reduction and Management Plans', ['72', '2022'], ['74', '75'], ['95', '95', '95', '95'], 'Admin data', OCD),
      ],
    },
  ],
};

export const RDP_CHAPTERS = [
  health,
  education,
  income,
  nutrition,
  socialProtection,
  agriculture,
  industry,
  services,
  trade,
  finance,
  peace,
  governance,
  climate,
];

/** Display label for a chapter, e.g. "Chapter 4.1 - Boost Health". */
export function chapterLabel(chapter) {
  return `Chapter ${chapter.id} – ${chapter.title}`;
}
