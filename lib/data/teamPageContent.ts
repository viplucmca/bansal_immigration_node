import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  Scale,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';

export const TEAM_PAGE_SEO = {
  title: 'Meet Our Registered Migration Agents | Bansal Immigration',
  description:
    "Choose your migration agent. See each OMARA-registered agent's MARN, languages and visa focus, then book online, by phone or by video.",
  h1: 'Meet the Migration Agents Behind Your Visa Advice',
  heroLead:
    "Every adviser at Bansal Immigration is a registered migration agent. See each person's MARN, languages and visa focus, check their registration on the OMARA register, and choose the agent who suits your situation.",
  ogTitle: 'Meet Our Registered Migration Agents',
  ogDescription: "Check each agent's MARN, languages and visa focus, then book with the right person.",
  canonical: 'https://www.bansalimmigration.com.au/team',
} as const;

export const TEAM_PROOF: { title: string; line: string; icon: LucideIcon }[] = [
  {
    title: 'Registered agents',
    line: 'Registered with OMARA. MARN shown for every agent.',
    icon: ShieldCheck,
  },
  {
    title: 'Migration law training',
    line: 'Qualified advisers, registered to give immigration advice.',
    icon: GraduationCap,
  },
  {
    title: 'Your language',
    line: 'Advice in English, Hindi, Punjabi and Gujarati.',
    icon: Languages,
  },
  {
    title: 'Code of Conduct',
    line: 'Our agents are bound by the Migration Agents Code of Conduct.',
    icon: Scale,
  },
];

export const TEAM_REGULATION_TICKS = [
  'Migration Agents Code of Conduct',
  'Professional indemnity insurance',
  'Annual continuing professional development',
  'Client trust account for client money',
] as const;

export const TEAM_MARNS = [
  { name: 'Arun Bansal', marn: '2418466' },
  { name: 'Vipul Goyal', marn: '2418571' },
  { name: 'Mamta Puri', marn: '2418481' },
  { name: 'Shubam Kumar', marn: '2619683' },
  { name: 'Shaveena', marn: '2619533' },
  { name: 'Celesty Parmar', marn: '2619664' },
] as const;

export type TeamLanguageCard = {
  language: string;
  agents: string;
  icon: LucideIcon;
};

export const TEAM_LANGUAGE_CARDS: TeamLanguageCard[] = [
  {
    language: 'English',
    agents: 'Arun Bansal, Vipul Goyal, Mamta Puri, Shubam Kumar, Shaveena, Celesty Parmar',
    icon: Languages,
  },
  {
    language: 'Hindi',
    agents: 'Arun Bansal, Vipul Goyal, Mamta Puri, Shubam Kumar, Shaveena, Celesty Parmar',
    icon: Languages,
  },
  {
    language: 'Punjabi',
    agents: 'Arun Bansal, Shubam Kumar, Shaveena',
    icon: Languages,
  },
  {
    language: 'Gujarati',
    agents: 'Celesty Parmar',
    icon: Languages,
  },
];

export const TEAM_PROCESS_STEPS: { step: string; title: string; desc: string; icon: LucideIcon }[] = [
  { step: '01', title: 'Enquiry', desc: 'Share your goals and your current visa.', icon: Users },
  { step: '02', title: 'Consultation', desc: 'Your adviser explains your options, evidence and risks.', icon: ShieldCheck },
  { step: '03', title: 'Written agreement', desc: 'Scope and fees are agreed in writing.', icon: Scale },
  {
    step: '04',
    title: 'Preparation and lodgement',
    desc: 'We prepare the application work agreed and respond to Department requests.',
    icon: CheckCircle2,
  },
  { step: '05', title: 'Updates', desc: 'We tell you about requests, deadlines and decisions as they happen.', icon: Clock },
];

export const TEAM_FAQS = [
  {
    question: 'Can I choose my agent?',
    answer:
      'Yes. Choose the person whose focus fits your situation, or book a consultation and we will match you with the right agent. You can change agent later if you wish.',
  },
  {
    question: 'Is every member of the team a registered agent?',
    answer:
      'Every adviser named on this page is registered with the Office of the Migration Agents Registration Authority (OMARA), and their MARN is shown.',
  },
  {
    question: "How do I check an agent's registration?",
    answer:
      "Search the OMARA register with the agent's MARN, shown on this page. The register shows whether the agent is currently registered.",
  },
  {
    question: 'Which languages do you speak?',
    answer: 'Our agents speak English and Hindi, and some also speak Punjabi or Gujarati.',
  },
  {
    question: 'Where do the agents work?',
    answer: 'Our agents work from our Melbourne and Adelaide offices and meet clients in person, by phone or by video.',
  },
  {
    question: 'What is the difference between a migration agent and a lawyer?',
    answer:
      "A registered migration agent is authorised by OMARA to give immigration assistance and must follow the Code of Conduct. A lawyer may also give immigration advice. Bansal's advisers are registered migration agents, not a law firm.",
  },
  {
    question: 'How much does it cost to speak to an agent?',
    answer:
      'A free 10-minute initial assessment is available for clients already in Australia. Longer 30-minute appointments are $150. The price for your appointment type is shown when you book. If you later ask us to act for you, we agree the work and fees in writing first.',
  },
  {
    question: 'Can an agent guarantee my visa?',
    answer:
      'No. Only the Department of Home Affairs decides visa applications. Our agents tell you honestly whether a pathway is realistic before you spend money on an application.',
  },
] as const;