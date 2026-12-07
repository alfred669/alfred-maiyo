export type PillarIconKey =
  | 'education'
  | 'infrastructure'
  | 'agriculture'
  | 'women'
  | 'healthcare';

export interface CommitmentItem {
  id: string;
  target: number;
  suffix?: string;
  label: string;
  description: string;
  pillarNumber: number;
}

export interface PillarSubSection {
  key: 'A' | 'B' | 'C';
  title: string;
  summary: string;
  points: string[];
  highlightNote?: string;
  specialisations?: string[];
  hasWardChart?: boolean;
}

export interface PillarImage {
  src: string;
  alt: string;
  caption: string;
}

export interface WardPoultryAllocation {
  ward: string;
  groups: number;
  sharePercent: number;
}

export interface PillarItem {
  number: number;
  id: string;
  shortTitle: string;
  title: string;
  iconKey: PillarIconKey;
  intro: string;
  subSections: PillarSubSection[];
  promise: string;
  imageSide: 'left' | 'right';
  images: PillarImage[];
}

export const VISION_TEXT =
  'To transform Nandi Hills into a constituency where every child has access to quality education, every young person has an opportunity to earn a living, farmers enjoy better returns, women become economically independent, and every family can access affordable healthcare.';

export const AGENDA_INTRO_LEAD =
  'A people-centred development agenda: empowering communities, creating opportunities and building prosperity.';

export const AGENDA_INTRO_CLOSING =
  'Development must go beyond promises. It must create opportunities, put money into the hands of our people, strengthen local institutions and ensure that every ward benefits equitably.';

export const COMMITMENTS: CommitmentItem[] = [
  {
    id: 'education-funding',
    target: 30,
    suffix: '%',
    label: 'Education funding',
    description: 'Target allocation of NG-CDF to education',
    pillarNumber: 1,
  },
  {
    id: 'satellite-polytechnics',
    target: 4,
    label: 'Satellite polytechnics',
    description: 'One specialised vocational centre per ward',
    pillarNumber: 1,
  },
  {
    id: 'sexed-semen',
    target: 2000,
    label: 'Sexed semen doses annually',
    description: "Improving dairy genetics and farmers' earnings",
    pillarNumber: 3,
  },
  {
    id: 'womens-groups',
    target: 100,
    label: "Women's groups",
    description: 'Poultry empowerment across all four wards',
    pillarNumber: 4,
  },
  {
    id: 'sha-families',
    target: 2000,
    label: 'Families supported annually',
    description: 'SHA healthcare contribution support',
    pillarNumber: 5,
  },
];

export const WARD_POULTRY_ALLOCATIONS: WardPoultryAllocation[] = [
  { ward: "Ol'lessos Ward", groups: 20, sharePercent: 20 },
  { ward: 'Kapchorua Ward', groups: 20, sharePercent: 20 },
  { ward: 'Chepkunyuk Ward', groups: 30, sharePercent: 30 },
  { ward: 'Nandi Hills Ward', groups: 30, sharePercent: 30 },
];

export const PILLARS: PillarItem[] = [
  {
    number: 1,
    id: 'pillar-1',
    shortTitle: 'Education & Youth',
    title: 'Education and Youth Empowerment',
    iconKey: 'education',
    intro:
      'Education is the foundation of social and economic transformation. Our commitment is to make education accessible, affordable and relevant while equipping young people with practical skills for employment and entrepreneurship.',
    imageSide: 'right',
    images: [
      {
        src: '/assets/aistudio/image_a5a18f30.png',
        alt: 'Pupils watching local builders construct a modern school classroom block with steel roof trusses',
        caption: 'Fig. 1 — Expanding classroom infrastructure and engaging local skilled youth in school construction across Nandi Hills.',
      },
    ],
    subSections: [
      {
        key: 'A',
        title: 'Allocate 30% of NG-CDF to Education',
        summary:
          'Prioritising sustainable constituency investment in bursaries, classrooms, and safe learning spaces.',
        points: [
          'Champion at least 30% of the Constituency Development Fund for education, subject to the applicable NG-CDF framework.',
          'Strengthen bursary support for bright and needy students across secondary, tertiary, and university levels.',
          'Prioritise school infrastructure including classrooms, sanitation facilities, and safer learning environments.',
        ],
      },
      {
        key: 'B',
        title: 'Affordable Senior School Education',
        summary:
          'Ensuring financial hardship never forces a learner in Grades 10, 11, or 12 out of school.',
        highlightNote: 'Proposed annual support package: KSh 24,000 per learner (subject to ward verification & framework confirmation)',
        points: [
          'Structured programme to support learners in Grades 10, 11, and 12 enrolled in public day secondary schools.',
          'Proposed annual support package of KSh 24,000 per learner including essential learning materials and textbooks.',
          'Transparent ward-level vetting to ensure financial challenges do not force any child to abandon education.',
        ],
      },
      {
        key: 'C',
        title: 'Four Satellite Polytechnics (One Per Ward)',
        summary:
          'Industry-aligned vocational training centres linking youth directly to employers, contractors, and self-employment.',
        specialisations: [
          'Woodwork and carpentry',
          'Metal fabrication and welding',
          'Masonry and building construction',
          'Plant and machinery operation',
        ],
        points: [
          'Establish one specialised satellite vocational polytechnic in each of the four wards of Nandi Hills Constituency.',
          'Partner closely with local employers, infrastructure contractors, and regional industries for hands-on apprenticeships.',
          'Equip graduates with certified, market-ready trades that lead directly to employment and local enterprise.',
        ],
      },
    ],
    promise: 'Every young person deserves an opportunity to learn, work and prosper.',
  },
  {
    number: 2,
    id: 'pillar-2',
    shortTitle: 'Roads & Infrastructure',
    title: 'Labour-Based Infrastructure and Road Development',
    iconKey: 'infrastructure',
    intro:
      'Development must create jobs while improving infrastructure, prioritising local labour, local skills and local economic participation.',
    imageSide: 'left',
    images: [
      {
        src: '/assets/aistudio/image_33fe9e9c.png',
        alt: 'Caterpillar motor grader levelling a rural feeder road in red highland soil',
        caption: 'Fig. 2a — Constituency-owned motor grader opening and maintaining rural feeder roads connecting farms to markets.',
      },
      {
        src: '/assets/aistudio/image_e7452545.png',
        alt: 'BOMAG compactor roller compacting a freshly graded rural road',
        caption: 'Fig. 2b — Dedicated compactor roller ensuring durable, all-weather ward roads across all four wards.',
      },
    ],
    subSections: [
      {
        key: 'A',
        title: 'Constituency-Owned Road Maintenance Equipment',
        summary:
          'Acquiring dedicated road machinery to cut contractor delays and keep every ward connected year-round.',
        points: [
          'Purchase one motor grader and one compactor roller owned directly by the constituency for continuous maintenance.',
          'Implement a structured, published road maintenance calendar covering all four wards.',
          'Prioritise feeder roads connecting dairy and tea farmers to markets, schools, health facilities, and trading centres.',
        ],
      },
      {
        key: 'B',
        title: 'Labour-Based Classroom Construction',
        summary:
          'Engaging trained youth from our local polytechnics rather than relying exclusively on external contractors.',
        points: [
          'Create direct skilled and semi-skilled jobs for local youth and polytechnic graduates.',
          'Reduce external contractor mark-ups and overall project costs for faster classroom delivery.',
          'Retain development funds inside Nandi Hills while giving vocational trainees practical on-site experience.',
          'Keep wages circulating within local shops, hardware suppliers, and households.',
        ],
      },
      {
        key: 'C',
        title: 'Equal Development Across All Four Wards',
        summary:
          'Fair, community-driven resource allocation across Ol’lessos, Kapchorua, Chepkunyuk, and Nandi Hills.',
        points: [
          'Project selection guided strictly by identified community priorities and public barazas.',
          'Transparent planning schedules and ward-by-ward implementation tracking.',
          'Equitable distribution of infrastructure funds and equipment time across every ward.',
        ],
      },
    ],
    promise: 'Every development project must leave behind infrastructure and income opportunities for our people.',
  },
  {
    number: 3,
    id: 'pillar-3',
    shortTitle: 'Dairy & Agriculture',
    title: "Agriculture, Dairy Improvement and Farmers' Prosperity",
    iconKey: 'agriculture',
    intro:
      "Agriculture is the backbone of Nandi Hills' economy. Dairy farming will be at the centre of our agricultural transformation agenda.",
    imageSide: 'right',
    images: [
      {
        src: '/assets/aistudio/image_bcbd598b.png',
        alt: 'High-yielding Friesian dairy cows feeding on chopped fodder and silage inside a clean dairy barn',
        caption: 'Fig. 3a — Upgrading dairy herd genetics and zero-grazing nutrition for higher daily milk yields.',
      },
      {
        src: '/assets/aistudio/image_375e5ece.png',
        alt: 'Dairy farmers delivering milk in aluminum cans at a local cooperative collection centre',
        caption: 'Fig. 3b — Strengthening cooperative collection centres, fair weighing, and timely farmer payouts.',
      },
    ],
    subSections: [
      {
        key: 'A',
        title: '2,000 Free Quality Sexed Semen Doses Annually',
        summary:
          'Accelerating dairy herd breed improvement with qualified veterinary and AI professionals.',
        points: [
          'Improve the genetic quality of dairy herds and increase production of high-yielding dairy heifers.',
          'Raise daily milk production per cow, boost household farm incomes, and lower breeding service costs.',
          'Delivered exclusively through qualified veterinary and artificial insemination professionals for accountability and high conception rates.',
        ],
      },
      {
        key: 'B',
        title: 'Farmer Training and Capacity Building',
        summary:
          'KSh 10 million annually dedicated to practical bi-annual farmer training across all wards.',
        highlightNote: 'Dedicated annual budget: KSh 10 million · Biannual ward-level workshops',
        points: [
          'Training held twice a year on modern dairy husbandry, balanced animal nutrition, silage making, and pasture management.',
          'Hands-on sessions covering disease prevention, artificial insemination timing, and herd breeding records.',
          'Coaching on clean milk hygiene, value addition, and profitable farm business management.',
        ],
      },
      {
        key: 'C',
        title: 'Stronger Agricultural Value Chains',
        summary:
          'Protecting farmers’ earnings through organised market access and cooperative partnerships.',
        points: [
          'Build stronger partnerships between smallholder dairy farmers, local cooperatives, milk processors, and agricultural institutions.',
          'Improve cold-chain collection, fair grading, and reliable market off-take.',
          'Shield farmers from middlemen exploitation and seasonal price shocks.',
        ],
      },
    ],
    promise: 'Better breeds, better farming practices, more milk and better incomes.',
  },
  {
    number: 4,
    id: 'pillar-4',
    shortTitle: 'Women Empowerment',
    title: 'Women Empowerment and Economic Independence',
    iconKey: 'women',
    intro:
      "Our empowerment agenda moves beyond handouts to sustainable income-generating activities, through a constituency-wide poultry programme for organised women's groups in all four wards.",
    imageSide: 'left',
    images: [
      {
        src: '/assets/aistudio/image_59bbb7a2.png',
        alt: 'Smiling Kenyan woman poultry farmer holding three healthy yellow chicks inside her poultry house',
        caption: 'Fig. 4a — Improved dual-purpose poultry flocks turning women-led groups into reliable income enterprises.',
      },
      {
        src: '/assets/aistudio/image_da390934.png',
        alt: 'Members of an organised women’s community group proudly holding chicks during distribution',
        caption: 'Fig. 4b — Organised women’s groups across all four wards receiving starter flocks together.',
      },
      {
        src: '/assets/aistudio/image_8417bde8.png',
        alt: 'Women poultry farmers weighing a bird and recording growth metrics in a farm notebook',
        caption: 'Fig. 4c — Cooperative record-keeping, weight tracking, and veterinary extension support.',
      },
    ],
    subSections: [
      {
        key: 'A',
        title: 'Poultry Empowerment Programme (100 Women’s Groups)',
        summary:
          'Equitable ward distribution reaching 100 registered women’s groups with complete poultry starter packages.',
        hasWardChart: true,
        points: [
          'Improved dual-purpose chicks (Kuroiler / improved Kienyeji) to establish productive, resilient flocks.',
          'Starter poultry feeds, feeders, drinkers, and technical guidance on hygienic poultry housing.',
          'Structured vaccination calendars and regular veterinary extension follow-ups.',
          'Group governance and flock record-keeping mentorship to track yields and profits.',
        ],
      },
      {
        key: 'B',
        title: 'Group Financial Literacy & Enterprise Governance',
        summary:
          'Equipping women’s chamas and cooperatives to reinvest earnings and scale sustainably.',
        points: [
          'Practical bookkeeping, cost-per-bird tracking, and transparent profit-sharing models.',
          'Revolving fund mentorship enabling groups to expand from starter flocks to commercial egg and meat production.',
          'Peer-to-peer mentorship connecting successful groups across Ol’lessos, Kapchorua, Chepkunyuk, and Nandi Hills.',
        ],
      },
      {
        key: 'C',
        title: 'Guaranteed Market Linkages & Value Addition',
        summary:
          'Connecting women producers directly to institutional buyers for predictable household income.',
        points: [
          'Link organised women’s poultry groups to local boarding schools, hospitals, hotels, and regional buyers.',
          'Support collective egg grading, packaging, and aggregation to command stronger market prices.',
          'Move households from seasonal dependency to year-round financial independence.',
        ],
      },
    ],
    promise: 'When we empower a woman with a sustainable enterprise, we uplift an entire household and secure the future of Nandi Hills.',
  },
  {
    number: 5,
    id: 'pillar-5',
    shortTitle: 'Healthcare & SHA',
    title: 'Affordable Healthcare and SHA Family Support',
    iconKey: 'healthcare',
    intro:
      'Access to quality, affordable healthcare is a fundamental right. Our commitment protects vulnerable households from devastating medical bills through Social Health Authority (SHA) sponsorship and stronger ward clinics.',
    imageSide: 'right',
    images: [
      {
        src: '/assets/aistudio/image_d7aaade9.png',
        alt: 'Social Health Authority (SHA) outreach officers registering and verifying an elderly citizen on a laptop',
        caption: 'Fig. 5a — Ward-level SHA enrollment and verification drives reaching 2,000 vulnerable families annually.',
      },
      {
        src: '/assets/aistudio/image_aaea2121.png',
        alt: 'Community health promoter conducting a household check-in with a mother and young child using a digital tablet',
        caption: 'Fig. 5b — Empowering community health promoters for doorstep maternal, child, and preventive care.',
      },
      {
        src: '/assets/aistudio/image_8a53fe8d.png',
        alt: 'Nurse checking the blood pressure of a senior woman inside a primary healthcare clinic',
        caption: 'Fig. 5c — Strengthening local dispensaries with chronic-care screening, diagnostics, and essential medicines.',
      },
    ],
    subSections: [
      {
        key: 'A',
        title: 'SHA Contribution Support for 2,000 Families Annually',
        summary:
          'Subsidising annual Social Health Authority (SHA) contributions for vulnerable and elderly households.',
        highlightNote: 'Target coverage: 2,000 families per year across all 4 wards',
        points: [
          'Sponsor annual SHA health insurance contributions for 2,000 needy, elderly, and single-parent families every year.',
          'Host decentralised SHA registration and digital verification desks at ward and location centres.',
          'Ensure families can access inpatient, outpatient, and emergency hospital care with dignity.',
        ],
      },
      {
        key: 'B',
        title: 'Community Health Promoters & Household Outreach',
        summary:
          'Supporting frontline community health teams who bring preventive care directly to homes.',
        points: [
          'Equip Community Health Promoters (CHPs) with digital reporting tablets and basic diagnostic kits.',
          'Facilitate regular home visits for expectant mothers, young children, and seniors.',
          'Early referral of high-risk cases to local health centres before complications escalate.',
        ],
      },
      {
        key: 'C',
        title: 'Upgraded Dispensaries & Primary Care Clinics',
        summary:
          'Improving everyday healthcare delivery right inside Ol’lessos, Kapchorua, Chepkunyuk, and Nandi Hills.',
        points: [
          'Expand blood pressure, diabetes, and maternal screening capacity at ward dispensaries.',
          'Advocate for reliable essential medicine stocks, maternity wings, and clean water in all public clinics.',
          'Reduce long, costly travel to referral hospitals for routine primary care.',
        ],
      },
    ],
    promise: 'No family in Nandi Hills should fall into poverty because of a hospital bill.',
  },
];

export const CANDIDATE_PORTRAIT =
  '/assets/aistudio/WhatsApp_Image_2026-12-07_at_11.33.21-Photoroom_24418801.png';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  location: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/assets/aistudio/image_514533de.png',
    alt: 'Alfred Kibiwott Maiyo speaking directly with youth and residents outdoors in Nandi Hills',
    caption: 'Direct dialogue with youth and community members on skills, jobs, and education.',
    location: 'Ward Baraza',
  },
  {
    src: '/assets/aistudio/image_7f6e6eaa.png',
    alt: 'Alfred Kibiwott Maiyo listening to residents gathered along a rural road',
    caption: 'Listening closely to local priorities and road infrastructure needs.',
    location: 'Community Engagement',
  },
  {
    src: '/assets/aistudio/image_7a730eee.png',
    alt: 'Large group of Nandi Hills residents gathered outdoors for a community meeting',
    caption: 'Residents turning out across the constituency to shape Agenda ni Tano Tano Fresh.',
    location: 'Nandi Hills Constituency',
  },
  {
    src: '/assets/aistudio/image_757a0c78.png',
    alt: 'Full community assembly gathered around Kamini Cattle Dip in Nandi Hills',
    caption: 'Public forum at Kamini Cattle Dip bringing dairy farmers and families together.',
    location: 'Kamini Cattle Dip',
  },
  {
    src: '/assets/aistudio/image_a2a3d2eb.png',
    alt: 'Community elders and residents seated together at a local development meeting',
    caption: 'Inclusive consultations with elders, women, and farmers on ward equity.',
    location: 'Public Consultation',
  },
  {
    src: '/assets/aistudio/image_21e68c4a.png',
    alt: 'Nandi Hills residents gathered on a green hillside field with tea plantations in the background',
    caption: 'Residents conversing outdoors across Nandi Hills highlands.',
    location: 'Nandi Hills Constituency',
  },
  {
    src: '/assets/aistudio/image_46996e55.png',
    alt: 'Community gathering on a grassy field surrounded by trees in Nandi Hills',
    caption: 'Grassroots dialogue with residents across ward communities.',
    location: 'Community Forum',
  },
  {
    src: '/assets/aistudio/image_95555d7e.png',
    alt: 'Alfred Kibiwott Maiyo greeting and speaking warmly with youth and elders in the field',
    caption: 'Warm engagement with youth and elders during ward outreach.',
    location: 'Ward Outreach',
  },
  {
    src: '/assets/aistudio/image_9769db3b.png',
    alt: 'Wide gathering of youth, women, and farmers during a Nandi Hills field meeting',
    caption: 'Farmers, women, and youth discussing constituency priorities together.',
    location: 'Field Meeting',
  },
  {
    src: '/assets/aistudio/image_96e5733e.png',
    alt: 'Women leaders seated in a community circle discussion in Nandi',
    caption: 'Women leaders sharing economic empowerment priorities in Nandi.',
    location: 'Women Leaders Forum',
  },
  {
    src: '/assets/aistudio/image_38e0822c.png',
    alt: 'Alfred Maiyo campaign team speaking with youth and residents outdoors',
    caption: 'Direct grassroots mobilisation with youth across the wards.',
    location: 'Ward Mobilisation',
  },
  {
    src: '/assets/aistudio/image_837e87a1.png',
    alt: 'Youth and community members seated attentively on a green school field',
    caption: 'Youth listening and contributing ideas on skills and employment.',
    location: 'Youth Baraza',
  },
  {
    src: '/assets/aistudio/image_cebb2dbb.png',
    alt: 'Full community baraza seated on a school field listening to an address',
    caption: 'Public address and open forum with residents in Nandi Hills.',
    location: 'School Field Baraza',
  },
];

export const WARDS = [
  {
    name: "Ol'lessos Ward",
    poultryGroups: 20,
    focus: 'Dairy genetics, rural market roads, satellite polytechnic & poultry enterprise',
  },
  {
    name: 'Kapchorua Ward',
    poultryGroups: 20,
    focus: 'Tea-zone feeder roads, senior school bursaries, farmer training & SHA outreach',
  },
  {
    name: 'Chepkunyuk Ward',
    poultryGroups: 30,
    focus: 'Vocational skills centre, dairy cooperative value chain & 30 women poultry groups',
  },
  {
    name: 'Nandi Hills Ward',
    poultryGroups: 30,
    focus: 'Classroom expansion, urban-rural road links, clinic upgrades & 30 women groups',
  },
];
