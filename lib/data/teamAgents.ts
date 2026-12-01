export interface TeamAgent {
  id: string;
  name: string;
  roleLabel: string;
  qualificationsLine: string;
  marn: string;
  marnUrl: string;
  languages: string;
  office: string;
  focus: string;
  tags: string[];
  image: string;
  /** Placeholder initials when photo is not ready (SVG assets). */
  photoPlaceholder?: { initials: string; label: string };
}

const OMARA = 'https://portal.mara.gov.au/search-the-register-of-migration-agents/';

export const TEAM_AGENTS: TeamAgent[] = [
  {
    id: 'arun-bansal',
    name: 'Arun Bansal',
    roleLabel: 'Registered Migration Agent',
    qualificationsLine: 'LLM, Graduate Certificate in Australian Migration Law, LLB',
    marn: '2418466',
    marnUrl: OMARA,
    languages: 'English, Hindi, Punjabi',
    office: 'Melbourne',
    focus:
      'Skilled migration, employer nomination, Administrative Review Tribunal reviews, visa cancellations and citizenship.',
    tags: [
      'Skilled migration (189, 190, 491)',
      'Employer Nomination (186)',
      'ART reviews',
      'NOICC and cancellations',
      'Citizenship',
    ],
    image: '/img/team/arun-bansal.avif',
  },
  {
    id: 'vipul-goyal',
    name: 'Vipul Goyal',
    roleLabel: 'Registered Migration Agent',
    qualificationsLine: 'Graduate Certificate in Australian Migration Law, Bachelor of Business',
    marn: '2418571',
    marnUrl: OMARA,
    languages: 'English, Hindi',
    office: 'Adelaide and Melbourne',
    focus: 'Employer-sponsored visas, regional visas, South Australian nomination and DAMA labour agreements.',
    tags: ['Employer-sponsored (482, 186, 494)', 'Regional visas', 'South Australia nomination', 'DAMA labour agreements'],
    image: '/img/team/vipul-goyal.avif',
  },
  {
    id: 'mamta-puri',
    name: 'Mamta Puri',
    roleLabel: 'Registered Migration Agent',
    qualificationsLine: 'Graduate Certificate in Australian Migration Law, Master of Commerce',
    marn: '2418481',
    marnUrl: OMARA,
    languages: 'English, Hindi',
    office: 'Melbourne and Adelaide',
    focus: 'Partner visas, the Prospective Marriage visa, and parent and child visas.',
    tags: ['Partner (820/801, 309/100)', 'Prospective Marriage (300)', 'Parent and child visas'],
    image: '/img/team/mamta-puri.avif',
  },
  {
    id: 'shubam-kumar',
    name: 'Shubam Kumar',
    roleLabel: 'Registered Migration Agent',
    qualificationsLine: 'Registered migration agent',
    marn: '2619683',
    marnUrl: OMARA,
    languages: 'English, Hindi, Punjabi',
    office: 'Melbourne',
    focus: 'Shubam is a registered migration agent at Bansal Immigration.',
    tags: ['Australian visa advice'],
    image: '/img/team/shubam-kumar.svg',
    photoPlaceholder: { initials: 'SK', label: 'Photo of Shubam Kumar to come' },
  },
  {
    id: 'shaveena',
    name: 'Shaveena',
    roleLabel: 'Registered Migration Agent',
    qualificationsLine: 'Registered migration agent',
    marn: '2619533',
    marnUrl: OMARA,
    languages: 'English, Hindi, Punjabi',
    office: 'Melbourne',
    focus: 'Shaveena is a registered migration agent at Bansal Immigration.',
    tags: ['Australian visa advice'],
    image: '/img/team/shaveena.svg',
    photoPlaceholder: { initials: 'SH', label: 'Photo of Shaveena to come' },
  },
  {
    id: 'celesty-parmar',
    name: 'Celesty Parmar',
    roleLabel: 'Registered Migration Agent',
    qualificationsLine: 'Registered with OMARA',
    marn: '2619664',
    marnUrl: OMARA,
    languages: 'English, Hindi, Gujarati',
    office: 'Melbourne',
    focus: 'Student visas, Temporary Graduate visas, skills assessment guidance and skilled migration.',
    tags: ['Student visas (500)', 'Temporary Graduate (485)', 'Skills assessment guidance', 'Skilled migration'],
    image: '/img/team/celesty-parmar.svg',
    photoPlaceholder: { initials: 'CP', label: 'Photo of Celesty Parmar to come' },
  },
];