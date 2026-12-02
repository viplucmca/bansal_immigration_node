import {
  Building,
  FileCheck,
  Flag,
  GraduationCap,
  Heart,
  LifeBuoy,
  Plane,
  Target,
} from 'lucide-react';
import type { ServicePathway } from '@/components/home/ServicePathwayCard';

/** Eight pathway cards — hover images per homepage handoff 6.1 (`img/services/*-640.webp`). */
export const HOME_PATHWAYS: ServicePathway[] = [
  {
    title: 'Skilled migration visas',
    desc: 'Subclass 189, 190 and 491, points testing and state nomination.',
    href: '/migrate-to-australia',
    icon: Target,
    image: '/img/services/skilled-640.webp',
    tint: 'bg-[#e7edf8]',
  },
  {
    title: 'Partner and family visas',
    desc: 'Partner, parent and child visas, and the evidence you need.',
    href: '/family-visa',
    icon: Heart,
    image: '/img/services/partner-640.webp',
    tint: 'bg-[#f4e8ef]',
  },
  {
    title: 'Student and graduate visas',
    desc: 'Courses, student visa applications and the Temporary Graduate (485) visa.',
    href: '/study-australia',
    icon: GraduationCap,
    image: '/img/services/student-640.webp',
    tint: 'bg-[#e4f3f5]',
  },
  {
    title: 'Employer-sponsored visas',
    desc: 'Skills in Demand (482), Employer Nomination (186) and regional visas.',
    href: '/employer-sponsored',
    icon: Building,
    image: '/img/services/employer-640.webp',
    tint: 'bg-[#f3efe8]',
  },
  {
    title: 'Visitor visas',
    desc: 'Tourist, business and family visits to Australia.',
    href: '/visitor-visa',
    icon: Plane,
    image: '/img/services/visitor-640.webp',
    tint: 'bg-[#e7edf8]',
  },
  {
    title: 'Skills assessments',
    desc: 'Find the right assessing authority for your occupation.',
    href: '/occupation-finder',
    icon: FileCheck,
    image: '/img/services/skills-640.webp',
    tint: 'bg-[#eef1f4]',
  },
  {
    title: 'Citizenship',
    desc: 'Citizenship by conferral or by descent.',
    href: '/citizenship',
    icon: Flag,
    image: '/img/services/citizenship-640.webp',
    tint: 'bg-[#e7f1ea]',
  },
  {
    title: 'Refused or cancelled visas',
    desc: 'Review rights, strict deadlines and your next options. Call us as soon as you can.',
    href: '/appeals',
    icon: LifeBuoy,
    image: '/img/services/appeals-640.webp',
    tint: 'bg-[#f6eaee]',
  },
];