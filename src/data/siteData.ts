export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ProjectRecord {
  sn: number;
  developer: string;
  location: string;
  capacityMw: number;
  voltage: '33 kV' | '132 kV';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Solar Parks' | 'GSS & Switchyards' | 'DTH Piling' | 'Boundary & Civil' | 'Rooftop Solar';
  caption: string;
  alt: string;
}

export const CONTACT_EMAIL = 'prajit@srsungrid.com';

export const COMPANY_INFO = {
  brandName: 'S.R. SUNGRID',
  legalName: 'S.R. Sungrid Pvt. Ltd.',
  heritage: 'Evolved from S.R. Solars — Proven Maharashtra Solar & Grid Infrastructure Leaders',
  director: 'Sanjay B. Pawar',
  gstin: '27AEOFS6744R1ZU',
  email: CONTACT_EMAIL,
  phones: ['+91 94224 03713', '+91 83798 91223'],
  registeredOffice: 'Market Yard, Phaltan, Near Sriram Karkhana, Dist. Satara, Maharashtra 415523',
  technicalOffice: 'Office No. 302, A Akshay Terrace, Above Yashoda Jewellers, Garmal, Dhayari, Pune 411041',
};

export const HERO_METRICS = [
  {
    value: '366+ MW',
    label: 'Commissioned & Executed',
    sub: 'Across 14+ utility-scale solar park projects in Maharashtra',
  },
  {
    value: '33 / 132 kV',
    label: 'Grid & EHV Integration',
    sub: 'Substation end bays, transmission towers & bay testing',
  },
  {
    value: '7 Core Pillars',
    label: 'Turnkey Solar & Civil EPC',
    sub: 'From land aggregation & MEDA approvals to final grid sync',
  },
  {
    value: '100% In-House',
    label: 'DTH Piling & Precast Fleet',
    sub: 'Crawler EX210LC DTH rigs & rapid precast perimeter walls',
  },
];

export const SEGMENTS = [
  {
    id: 'utility',
    title: 'Utility-Scale Solar Parks',
    description:
      'Multi-megawatt ground-mounted solar park development from 5 MW to 80 MW+ with 33 kV and 132 kV evacuation.',
  },
  {
    id: 'industrial',
    title: 'Industrial & Open Access',
    description:
      'High-yield captive and open-access plants engineered for steel, manufacturing, and automotive leaders.',
  },
  {
    id: 'commercial',
    title: 'Commercial Rooftop EPC',
    description:
      'Custom rooftop arrays for factories, warehouses, and institutions with net-metering & subsidy support.',
  },
  {
    id: 'grid',
    title: 'Grid & Civil Infrastructure',
    description:
      'Standalone GSS End Bay development, transmission tower erection, DTH piling, and precast security walls.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'solar-epc',
    num: '01',
    title: 'Solar EPC Project Execution',
    tagline: 'End-to-end utility-scale solar park engineering & commissioning',
    description:
      'Comprehensive turnkey Engineering, Procurement, and Construction for solar parks across Maharashtra—managing every phase from land grading and Tier-1 module procurement to grid synchronization.',
    highlights: [
      'Comprehensive energy-yield design & plant engineering',
      'Strategic sourcing of Tier-1 modules, inverters & BOS',
      'Land development, grading, liaisoning & final handover',
    ],
    image: '/images/solar-mounting-structures.webp',
    imageAlt: 'Rows of galvanized solar panel mounting structures installed across a prepared solar park site',
    featured: true,
  },
  {
    id: 'transmission-towers',
    num: '02',
    title: 'Transmission Tower Installation',
    tagline: 'Reliable EHV & HV evacuation lines from plant to grid',
    description:
      'Specialized transmission tower erection and line stringing built for seamless solar power evacuation, backed by complete Right of Way (R.O.W.) legal and stakeholder management.',
    highlights: [
      'Custom tower engineering & conductor/insulator procurement',
      'Precision tower erection & overhead line stringing',
      'R.O.W. acquisition, testing & pre-commissioning clearance',
    ],
    image: '/images/transmission-corridor.webp',
    imageAlt: 'High-voltage transmission towers and overhead lines connecting a solar substation',
  },
  {
    id: 'gss-end-bay',
    num: '03',
    title: 'GSS End Bay Development',
    tagline: '33 kV & 132 kV Grid Sub-Station integration built to standard',
    description:
      'Expert Grid Sub-Station (GSS) End Bay development engineered for safety, durability, and lossless power transfer into the state and national transmission grid.',
    highlights: [
      'Regulatory-compliant 33 kV & 132 kV bay layouts',
      'Transformers, isolators, CTs/PTs & circuit breakers',
      'Rigorous bay testing, relay coordination & grid readiness',
    ],
    image: '/images/gss-golden-hour.webp',
    imageAlt: 'Completed high-voltage Grid Sub-Station switchyard gantries and isolators in golden hour sunlight',
  },
  {
    id: 'precast-wall',
    num: '04',
    title: 'Precast Boundary Wall Construction',
    tagline: 'High-security, rapid-install perimeter compound walls',
    description:
      'Engineered precast concrete boundary walls tailored specifically for sprawling solar parks—protecting critical energy assets with minimal site disruption and long-term weather resilience.',
    highlights: [
      'Quality-tested high-strength precast concrete panels',
      'Off-site manufacturing for rapid perimeter installation',
      'Low maintenance, durable & environmentally conscious',
    ],
    image: '/images/precast-boundary-wall.webp',
    imageAlt: 'Long precast concrete boundary wall securing a utility-scale solar park perimeter',
  },
  {
    id: 'rooftop-epc',
    num: '05',
    title: 'Rooftop Solar EPC',
    tagline: 'High-efficiency rooftop solar for industrial, commercial & residential assets',
    description:
      'Turnkey rooftop solar installations designed around structural roof loads and consumption profiles—lowering electricity bills and accelerating ROI with subsidy and regulatory guidance.',
    highlights: [
      'Custom structural & electrical layout per roof geometry',
      'Net-metering approvals, grid tie-in & subsidy facilitation',
      'Preventive maintenance & long-term performance O&M',
    ],
    image: '/images/rooftop-industrial.webp',
    imageAlt: 'Industrial blue metal roof fitted with high-efficiency monocrystalline rooftop solar arrays',
  },
  {
    id: 'dth-piling',
    num: '06',
    title: 'DTH Machine Piling Services',
    tagline: 'Precision Down-The-Hole foundation drilling for any terrain',
    description:
      'In-house crawler-mounted DTH (Down-The-Hole) piling rigs delivering deep, rock-solid mounting foundations rapidly—even in hard basalt, rocky, and unstable Maharashtra soils.',
    highlights: [
      'Owned EX210LC crawler DTH rigs for zero schedule delays',
      'Accurate pile depth & alignment for solar & tower footings',
      'Superior structural stability with minimal ground disturbance',
    ],
    image: '/images/dth-piling-rig.webp',
    imageAlt: 'S.R. Solars branded orange and black crawler-mounted DTH piling machine on site',
  },
  {
    id: 'project-liaisoning',
    num: '07',
    title: 'Project Liaisoning & Land Advisory',
    tagline: 'One-stop MEDA, MSEDCL/MSETCL, land & R.O.W. approvals',
    description:
      'Complete regulatory, statutory, and land documentation support—eliminating project bottlenecks from initial MEDA registration and 7/12 extracts to final grid connectivity clearances.',
    highlights: [
      'MEDA registration, grid feasibility & commitment fee filings',
      'Land lease deeds, aggregation, SRO registration & 7/12 extracts',
      'Deemed NA (Non-Agricultural) conversion & R.O.W. agreements',
    ],
    image: '/images/survey-rtk-team.webp',
    imageAlt: 'Field engineers conducting precision DGPS RTK land boundary surveying at a solar project site',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Enquiry & Feasibility',
    description: 'Load analysis, site topography review, DGPS survey, and evacuation voltage assessment.',
  },
  {
    step: '02',
    title: 'Land & MEDA Liaisoning',
    description: 'Land aggregation, 7/12 & Deemed NA clearances, MEDA registration, and grid connectivity approvals.',
  },
  {
    step: '03',
    title: 'Civil, Piling & Perimeter',
    description: 'Site grading, in-house DTH machine piling across rocky strata, and precast boundary wall security.',
  },
  {
    step: '04',
    title: 'EPC, Towers & GSS Bay',
    description: 'Structure & module erection, transmission line stringing, and 33 kV / 132 kV GSS End Bay build.',
  },
  {
    step: '05',
    title: 'Testing & Grid Sync',
    description: 'CEIG inspection, bay testing, work completion sign-off, grid synchronization, and ongoing O&M.',
  },
];

export const PROJECT_PORTFOLIO: ProjectRecord[] = [
  { sn: 1, developer: 'M/s. Precision Camshafts Ltd', location: 'Bhalwani / Mangalwedha / Solapur', capacityMw: 20, voltage: '33 kV' },
  { sn: 2, developer: 'M/s. Core Power', location: 'Bhalwani / Mangalvedha / Solapur', capacityMw: 11, voltage: '33 kV' },
  { sn: 3, developer: 'M/s. NextGen Cleantech Solutions Pvt Ltd', location: 'Bhalwani / Solapur', capacityMw: 20, voltage: '33 kV' },
  { sn: 4, developer: 'Niva Avika Vadjal Solar Project Pvt Ltd', location: 'Rajuri / Sangola / Solapur', capacityMw: 20, voltage: '33 kV' },
  { sn: 5, developer: 'Gamma Renewables India Project Pvt Ltd', location: 'Parewadi / Solapur', capacityMw: 80, voltage: '132 kV' },
  { sn: 6, developer: 'Livint Technologies Pvt Ltd', location: 'Tadsar / Kadegaon / Sangli', capacityMw: 20, voltage: '33 kV' },
  { sn: 7, developer: 'Livint Technologies Pvt Ltd (Phase I)', location: 'Tadsar / Kadegaon / Sangli', capacityMw: 25, voltage: '33 kV' },
  { sn: 8, developer: 'Livint Technologies Pvt Ltd (Phase II)', location: 'Khandale / Karjat / Ahilyanagar', capacityMw: 25, voltage: '33 kV' },
  { sn: 9, developer: 'Tanpure Powers Pvt Ltd', location: 'Vairag / Solapur', capacityMw: 5, voltage: '33 kV' },
  { sn: 10, developer: 'M/s. Epic Renewable Pvt Ltd', location: 'Maharashtra Solar Park', capacityMw: 25, voltage: '33 kV' },
  { sn: 11, developer: 'M/s. Solapur Green Pvt Ltd', location: 'Solapur District', capacityMw: 25, voltage: '33 kV' },
  { sn: 12, developer: 'M/s. Niva Ecotech Project 1 Pvt Ltd (Unit A)', location: 'Palaskhel / Dighanchi / Sangli', capacityMw: 25, voltage: '33 kV' },
  { sn: 13, developer: 'M/s. Niva Ecotech Project 1 Pvt Ltd (Unit B)', location: 'Palaskhel / Dighanchi / Sangli', capacityMw: 25, voltage: '33 kV' },
  { sn: 14, developer: 'M/s. S.R. Sungrid Pvt Ltd', location: 'Karajgi / Akkalkot / Solapur', capacityMw: 40, voltage: '33 kV' },
];

export const TRUSTED_CLIENTS = [
  'NextGen Cleantech',
  'Niva Ecotech Pvt. Ltd.',
  'UPC Renewables',
  'Ampyr Energy',
  'Livint Technologies',
  'Solapur Green Park Pvt. Ltd.',
  'Epic Renewable Projects',
  'Precision Camshafts Ltd',
  'Menon Pistons',
  'Menon Piston Rings',
  'Synergy Green Industries',
  'Sapre Precision Technologies',
  'Shubhada Polymers Pvt. Ltd.',
  'Shruti Industries',
  'Shirdi Steel',
  'Vamsi Labs Ltd',
  'Magnesia Chemicals',
  'Kay Bee',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/images/hero-solar-park.webp',
    title: 'Utility-Scale Solar Park Array',
    category: 'Solar Parks',
    caption: 'Multi-megawatt ground-mounted photovoltaic rows with perimeter security road',
    alt: 'Aerial view of an expansive utility-scale solar park with symmetric module rows',
  },
  {
    id: 'gal-2',
    src: '/images/rooftop-industrial.webp',
    title: 'Industrial Rooftop Solar EPC',
    category: 'Rooftop Solar',
    caption: 'High-density monocrystalline array mounted on industrial shed roofing',
    alt: 'Industrial rooftop solar PV panels mounted on a bright blue metal warehouse roof',
  },
  {
    id: 'gal-3',
    src: '/images/gss-substation-sky.webp',
    title: 'High-Voltage GSS Isolator Bay',
    category: 'GSS & Switchyards',
    caption: 'EHV switchyard structures, lightning arresters, and gantry busbars',
    alt: 'Low-angle view of high-voltage substation towers and isolators against a deep blue sky',
  },
  {
    id: 'gal-4',
    src: '/images/gss-switchyard-wide.webp',
    title: '33 kV / 132 kV Switchyard Panorama',
    category: 'GSS & Switchyards',
    caption: 'Completed gravel-bedded switchyard with control room and outgoing feeders',
    alt: 'Panoramic view of a completed grid substation switchyard and control building',
  },
  {
    id: 'gal-5',
    src: '/images/dth-piling-rig.webp',
    title: 'In-House Crawler DTH Piling Rig',
    category: 'DTH Piling',
    caption: 'Dedicated EX210LC DTH drilling rig engineered for rocky Maharashtra terrain',
    alt: 'Crawler-mounted orange and black S.R. Solars DTH piling machine',
  },
  {
    id: 'gal-6',
    src: '/images/dth-piling-field.webp',
    title: 'Precision Foundation Piling Grid',
    category: 'DTH Piling',
    caption: 'Laser-aligned concrete-grouted steel piles ready for module mounting tables',
    alt: 'Wide grid of freshly drilled and concreted solar mounting foundations across a solar park',
  },
  {
    id: 'gal-7',
    src: '/images/precast-wall-hills.webp',
    title: 'Precast Perimeter Compound Wall',
    category: 'Boundary & Civil',
    caption: 'Continuous precast boundary fencing across undulating solar park topography',
    alt: 'Precast concrete boundary wall stretching across rolling hills at a solar project',
  },
  {
    id: 'gal-8',
    src: '/images/quality-caliper-check.webp',
    title: 'Vernier Caliper QA Inspection',
    category: 'Boundary & Civil',
    caption: 'Strict dimensional tolerance verification on precast concrete panels on site',
    alt: 'Engineer measuring precast concrete wall thickness with a precision vernier caliper',
  },
  {
    id: 'gal-9',
    src: '/images/team-commissioning.webp',
    title: '33 kV Substation Bay Commissioning',
    category: 'GSS & Switchyards',
    caption: 'Engineering leadership and site team at a 33 kV bay energization ceremony',
    alt: 'S.R. Sungrid engineering team standing in front of a newly commissioned 33 kV substation bay',
  },
  {
    id: 'gal-10',
    src: '/images/land-grading-site.webp',
    title: 'Site Grading & Land Readiness',
    category: 'Boundary & Civil',
    caption: 'Compacted and leveled solar park parcel enclosed with perimeter wall',
    alt: 'Large leveled solar park land parcel with perimeter compound wall in the background',
  },
  {
    id: 'gal-11',
    src: '/images/solar-park-erection.webp',
    title: 'Mounting Structure Erection',
    category: 'Solar Parks',
    caption: 'Hot-dip galvanized tracker and fixed-tilt tables deployed across graded bays',
    alt: 'Galvanized solar module mounting frames aligned across a large solar park field',
  },
  {
    id: 'gal-12',
    src: '/images/site-engineering-inspection.webp',
    title: 'On-Site Technical Audit',
    category: 'GSS & Switchyards',
    caption: 'Senior engineering review of transformer plinths and switchyard clearances',
    alt: 'Engineers and directors inspecting electrical substation plinths and switchgear on site',
  },
];
