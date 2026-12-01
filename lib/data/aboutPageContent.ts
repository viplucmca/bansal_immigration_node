import {
  Award,
  Briefcase,
  Building,
  CalendarCheck,
  Check,
  Compass,
  FileCheck,
  FileText,
  Flag,
  GraduationCap,
  Heart,
  Languages,
  MessageCircle,
  Plane,
  Receipt,
  Scale,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { ServicePathway } from '@/components/home/ServicePathwayCard';

export const ABOUT_FAQS = [
  {
    question: 'Are your migration agents registered?',
    answer:
      'Yes. Our agents are registered with OMARA and each MARN is shown on their profile. You can look up any agent on the official register.',
  },
  {
    question: 'Do I have to use a registered agent?',
    answer:
      'You can apply on your own. If you want paid migration advice or help with an application, the person must be a registered migration agent, a lawyer or exempt. Ask for the MARN and check it.',
  },
  {
    question: 'Can you guarantee my visa?',
    answer:
      'No. Only the Department of Home Affairs decides applications. We give you an honest view of your chances before you spend money.',
  },
  {
    question: 'Can I speak to a particular agent?',
    answer:
      'Yes. Tell us when you book. Each agent has areas they focus on, shown on their profile.',
  },
  {
    question: 'Do you help people outside Australia?',
    answer:
      'Yes. We offer phone and video appointments for people overseas. Check the appointment time zone before you confirm.',
  },
  {
    question: 'What happens at the first consultation?',
    answer:
      'We listen to your situation, explain the options that apply and tell you what evidence and steps are involved. You decide whether to go ahead.',
  },
  {
    question: 'Are you part of the Australian Government?',
    answer:
      'No. Bansal Immigration is an independent service provider. The Department of Home Affairs and the relevant authorities make application decisions.',
  },
] as const;

export const ABOUT_GLANCE = [
  { label: 'Started', value: '2016' },
  { label: 'Team', value: 'Five registered migration agents' },
  { label: 'Offices', value: 'Melbourne and Adelaide' },
  { label: 'Languages', value: 'English, Hindi, Punjabi, Gujarati' },
  { label: 'Regulator', value: 'OMARA (every MARN is public)' },
] as const;

export type WhyChooseItem = { title: string; desc: string; icon: LucideIcon };

export const ABOUT_WHY_CHOOSE: WhyChooseItem[] = [
  {
    title: 'Registered Agents Only',
    desc: 'Your matter is handled by registered migration agents. Each MARN is on their profile, so you can check it on the OMARA register.',
    icon: ShieldCheck,
  },
  {
    title: 'Straight Answers',
    desc: 'If a pathway is not realistic, you hear it at the start. We never promise a result, because only the Department of Home Affairs decides.',
    icon: Check,
  },
  {
    title: 'Reviewed Before You Apply',
    desc: 'We review your situation, evidence and file for gaps before anything is lodged.',
    icon: FileCheck,
  },
  {
    title: 'Multiple Visa Pathways',
    desc: 'We look at state nomination, regional visas and employer sponsorship, so you have a Plan B.',
    icon: Compass,
  },
  {
    title: 'Your Language, Plain English',
    desc: 'Simple explanations in English, Hindi, Punjabi or Gujarati, in person, by phone or by video.',
    icon: Languages,
  },
  {
    title: 'Clear Fees',
    desc: 'Service-based fees with no success-fee model. Scope and fees are agreed in writing before work begins.',
    icon: Receipt,
  },
];

export type ValueItem = { title: string; desc: string; icon: LucideIcon };

export const ABOUT_VALUES: ValueItem[] = [
  {
    title: 'Ethical Practice',
    desc: 'We act in line with the Migration Agents Code of Conduct and put your interests first.',
    icon: Scale,
  },
  {
    title: 'Up-to-Date Visa Knowledge',
    desc: 'We keep up with changes to visa rules, so our advice reflects current law and policy.',
    icon: Building,
  },
  {
    title: 'Integrity',
    desc: 'We do what we say we will do, and we tell you early if something is not possible.',
    icon: ShieldCheck,
  },
  {
    title: 'Professional Standards',
    desc: 'You deal with registered professionals who treat you with respect.',
    icon: Award,
  },
  {
    title: 'Accurate, Plain-English Advice',
    desc: 'We explain things simply and check the details of every file.',
    icon: MessageCircle,
  },
  {
    title: 'Transparent, Service-Based Fees',
    desc: 'Transparent, service-based fees without a success-fee model. All scope and fees are explained and agreed in writing before work begins.',
    icon: FileText,
  },
];

export const ABOUT_REGULATION_TICKS = [
  'Migration Agents Code of Conduct',
  'Professional indemnity insurance',
  'Annual continuing professional development',
  'Client trust account for client money',
] as const;

export const ABOUT_PROCESS_STEPS: {
  step: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}[] = [
  {
    step: '01',
    title: 'Enquiry',
    desc: 'Share your goals and your current visa.',
    icon: CalendarCheck,
  },
  {
    step: '02',
    title: 'Consultation',
    desc: 'Your adviser explains your options, evidence and risks.',
    icon: MessageCircle,
  },
  {
    step: '03',
    title: 'Written Service Agreement',
    desc: 'Scope and fees are agreed in writing.',
    icon: FileText,
  },
  {
    step: '04',
    title: 'Preparation and Lodgement',
    desc: 'We prepare the application work agreed and respond to Department requests.',
    icon: FileCheck,
  },
  {
    step: '05',
    title: 'Updates Until a Decision',
    desc: 'We tell you about requests, deadlines and decisions as they happen.',
    icon: Users,
  },
];

/** Eight pathway cards — titles/order from About Us preview. */
export const ABOUT_PATHWAYS: ServicePathway[] = [
  {
    title: 'Skilled Migration Visas',
    desc: 'Visas 189, 190 and 491, points, skills assessment and state nomination.',
    href: '/migrate-to-australia',
    icon: Briefcase,
    image: '/img/services/skilled-640.webp',
    tint: 'bg-[#e7edf8]',
  },
  {
    title: 'Student and Graduate Visas',
    desc: 'Student visa (Subclass 500), course changes and the Temporary Graduate visa (485).',
    href: '/study-australia',
    icon: GraduationCap,
    image: '/img/services/student-640.webp',
    tint: 'bg-[#e4f3f5]',
  },
  {
    title: 'Partner and Family Visas',
    desc: 'Partner, prospective marriage, parent and child visas.',
    href: '/family-visa',
    icon: Heart,
    image: '/img/services/partner-640.webp',
    tint: 'bg-[#f4e8ef]',
  },
  {
    title: 'Employer-Sponsored Visas',
    desc: 'Skills in Demand 482, ENS 186, regional visas and DAMA.',
    href: '/employer-sponsored',
    icon: Building,
    image: '/img/services/employer-640.webp',
    tint: 'bg-[#f3efe8]',
  },
  {
    title: 'Visitor Visas',
    desc: 'Tourist, business and family visitor options.',
    href: '/visitor-visa',
    icon: Plane,
    image: '/img/services/visitor-640.webp',
    tint: 'bg-[#e7edf8]',
  },
  {
    title: 'Australian Citizenship',
    desc: 'Eligibility and applications for citizenship.',
    href: '/citizenship',
    icon: Flag,
    image: '/img/services/citizenship-640.webp',
    tint: 'bg-[#e7f1ea]',
  },
  {
    title: 'Visa Appeals and Reviews',
    desc: 'Refusals, cancellations and the Administrative Review Tribunal (ART).',
    href: '/appeals',
    icon: Scale,
    image: '/img/services/appeals-640.webp',
    tint: 'bg-[#f6eaee]',
  },
  {
    title: 'Skills Assessments',
    desc: 'Find your assessing authority and prepare your evidence.',
    href: '/occupation-finder',
    icon: Award,
    image: '/img/services/skills-640.webp',
    tint: 'bg-[#eef1f4]',
  },
];

export const ABOUT_REVIEWS = [
  {
    initials: 'RS',
    name: 'Ranjita Samyal',
    service: 'Skilled PR (Subclass 190)',
    text: 'We had the privilege of working with Bansal Immigration under the guidance of Mr. Arun Bansal. I cannot express enough gratitude for the exceptional support we received throughout our PR journey. Their team demonstrated extraordinary empathy, understanding our situation in depth and tailoring their advice with precision.',
  },
  {
    initials: 'VS',
    name: 'Vipin Sharma',
    service: 'Subclass 482 to ENS 186 PR',
    text: 'Exceptional service from the team at Bansal Immigration. From initial consultation to visa grant, their guidance was transparent, professional, and reliable. Highly recommended for employer-sponsored and permanent residency visas.',
  },
  {
    initials: 'SS',
    name: 'Simranjit Singh',
    service: 'Graduate and skilled pathway',
    text: "The best migration consultancy experience. They don't make false promises. They tell you the real legal pathway and prepare your documents with extreme care. Thank you to the whole team.",
  },
] as const;

export const ABOUT_BIZ = [
  { label: 'Phone', value: '+61 3 9602 1330', href: 'tel:+61396021330' },
  { label: 'Email', value: 'info@bansalimmigration.com.au', href: 'mailto:info@bansalimmigration.com.au' },
  { label: 'ABN', value: '70 958 120 428' },
  { label: 'Registered business name', value: 'Bansal Immigration Consultants' },
] as const;