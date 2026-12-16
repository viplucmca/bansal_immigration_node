export type GoogleReviewCategory =
  | 'skilled'
  | 'student'
  | 'partner'
  | 'employer'
  | 'family'
  /** From Google Places when visa type is not tagged manually. */
  | 'general';

export interface GoogleReview {
  id: string;
  name: string;
  role: string;
  category: GoogleReviewCategory;
  serviceLabel: string;
  serviceHref: string;
  date: string;
  /** Shown under the name, Google-style (e.g. "3 months ago"). */
  relativeTime: string;
  rating: number;
  quote: string;
  /** Avatar background Tailwind class when no photo is available. */
  avatarClass: string;
  confirmed: boolean;
  /** Unix seconds — newest first on the testimonials carousel. */
  publishedAt?: number;
}

export const TESTIMONIALS_LATEST_LIMIT = 15;

export function reviewPublishedAt(review: GoogleReview): number {
  return review.publishedAt ?? 0;
}

export function sortReviewsByLatest(reviews: GoogleReview[]): GoogleReview[] {
  return [...reviews].sort((a, b) => reviewPublishedAt(b) - reviewPublishedAt(a));
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** Shown on the home page “Hear from Clients We Have Helped” block (live Google reviews). */
export const HOME_FEATURED_REVIEW_IDS = ['rajdeep-kaur', 'rashmeet-kaur', 'ramandeep-kaur'] as const;

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rajdeep-kaur',
    name: 'Rajdeep kaur',
    role: '7 reviews on Google',
    category: 'partner',
    serviceLabel: 'Partner and family visa',
    serviceHref: '/family-visa',
    date: 'November 2026',
    relativeTime: '2 weeks ago',
    publishedAt: 1_765_152_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-rose-600',
    quote:
      'I would like to thank Agent Bansal from the bottom of my heart for helping us make our dream come true. My husband\'s visa has finally been granted, and we are extremely happy and grateful for the support and guidance we received throughout the process.',
  },
  {
    id: 'rashmeet-kaur',
    name: 'Rashmeet kaur',
    role: '6 reviews on Google',
    category: 'partner',
    serviceLabel: 'Temporary Graduate and partner visas',
    serviceHref: '/family-visa',
    date: 'November 2026',
    relativeTime: 'a week ago',
    publishedAt: 1_765_584_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-violet-600',
    quote:
      'I have had the best experience with Bansal Immigration. Ajmeet Sir assisted me with both my TR and partner visa applications. I am truly grateful for the professional, patient and honest guidance at every step.',
  },
  {
    id: 'rakshita',
    name: 'Rakshita',
    role: 'Google review',
    category: 'general',
    serviceLabel: 'Visa extension',
    serviceHref: '/book-an-appointment',
    date: 'December 2026',
    relativeTime: '2 weeks ago',
    publishedAt: 1_765_152_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-indigo-600',
    quote:
      'I would like to express my sincere appreciation to Bansal Immigration for their outstanding support, professionalism, and assistance throughout my visa extension process. A special thanks for the excellent guidance and timely responses at every step.',
  },
  {
    id: 'ramandeep-kaur',
    name: 'ramandeep kaur',
    role: '2 reviews on Google',
    category: 'skilled',
    serviceLabel: 'Visa application support',
    serviceHref: '/migrate-to-australia',
    date: 'October 2026',
    relativeTime: 'a month ago',
    publishedAt: 1_763_664_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-teal-600',
    quote:
      'We had a really good experience with Bansal Immigration while working on our visa application. The team was knowledgeable, responsive and made a complex process much clearer for us.',
  },
  {
    id: '1',
    name: 'Ranjita Samyal',
    role: 'Google Local Guide',
    category: 'skilled',
    serviceLabel: 'Skilled PR (Subclass 190)',
    serviceHref: '/migrate-to-australia',
    date: 'August 2026',
    relativeTime: '3 months ago',
    publishedAt: 1_758_480_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-violet-600',
    quote:
      'We had the privilege of working with Bansal Immigration. I cannot express enough gratitude for the exceptional support we received throughout our PR journey. The team demonstrated extraordinary empathy, understanding our situation in depth and tailoring their advice with precision.',
  },
  {
    id: '2',
    name: 'Vik Singh',
    role: 'Google review',
    category: 'student',
    serviceLabel: 'Student Visa (Subclass 500)',
    serviceHref: '/study-australia',
    date: 'May 2026',
    relativeTime: '6 months ago',
    publishedAt: 1_750_608_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-slate-500',
    quote:
      'I am extremely happy and grateful to Bansal Immigration Consultants for helping me successfully get my student visa grant. From start to finish, the team was professional, supportive, and very clear with every step of the process. They handled my application with care, answered all my questions patiently, and guided me with honesty and confidence.',
  },
  {
    id: 'vipin-sharma',
    name: 'Vipin Sharma',
    role: 'Google review',
    category: 'employer',
    serviceLabel: 'Subclass 482 to ENS 186 PR',
    serviceHref: '/employer-sponsored',
    date: 'July 2026',
    relativeTime: '5 months ago',
    publishedAt: 1_753_200_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-brand-800',
    quote:
      'Exceptional service from the team at Bansal Immigration. From initial consultation to visa grant, their guidance was transparent, professional, and reliable. Highly recommended for employer-sponsored and permanent residency visas.',
  },
  {
    id: 'simranjit-singh',
    name: 'Simranjit Singh',
    role: 'Google review',
    category: 'skilled',
    serviceLabel: 'Graduate and skilled pathway',
    serviceHref: '/migrate-to-australia',
    date: 'June 2026',
    relativeTime: '6 months ago',
    publishedAt: 1_750_608_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-slate-600',
    quote:
      "The best migration consultancy experience. They don't make false promises. They tell you the real legal pathway and prepare your documents with extreme care. Thank you to the whole team.",
  },
  {
    id: '3',
    name: 'Shipra Sharma',
    role: 'Google Local Guide',
    category: 'skilled',
    serviceLabel: 'General Skilled Migration',
    serviceHref: '/migrate-to-australia',
    date: 'August 2026',
    relativeTime: '3 months ago',
    publishedAt: 1_758_480_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-amber-500',
    quote:
      'I have been with Bansal Immigration for almost six years now and I am very happy with the services provided by them. I have achieved what I came to Australia for, with the excellent advice provided through Bansal Immigration. I have found worth for my every penny with them. I followed everything they asked me to and got the results I wanted for myself.',
  },
  {
    id: 'vishnu-sharma',
    name: 'vishnu sharma',
    role: 'Google review',
    category: 'employer',
    serviceLabel: 'Employer Nomination (Subclass 186)',
    serviceHref: '/employer-sponsored',
    date: 'January 2026',
    relativeTime: '11 months ago',
    publishedAt: 1_737_360_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-teal-700',
    quote:
      'I\'ve been with Bansal Immigration for the last 3 years and they have been incredible throughout my journey. They recently helped me secure my 186 visa in a surprisingly short time. The whole team is professional, honest and very responsive.',
  },
  {
    id: 'nidhi-dhiman',
    name: 'Nidhi Dhiman',
    role: 'Google review',
    category: 'general',
    serviceLabel: 'Consultant guidance',
    serviceHref: '/book-an-appointment',
    date: 'January 2026',
    relativeTime: '11 months ago',
    publishedAt: 1_737_360_000,
    rating: 5,
    confirmed: true,
    avatarClass: 'bg-rose-500',
    quote:
      'I had a really good experience with my consultant, especially Gagan Ma\'am. They were extremely supportive and patient, and always took the time to explain everything clearly. I\'m very grateful for their constant support, quick responses, and genuine care.',
  },
  {
    id: '4',
    name: 'Rajesh & Priya Sharma',
    role: 'Google review',
    category: 'partner',
    serviceLabel: 'Partner Visa (Subclass 820/801)',
    serviceHref: '/family-visa',
    date: 'July 2026',
    relativeTime: '4 months ago',
    rating: 5,
    confirmed: false,
    avatarClass: 'bg-rose-500',
    quote:
      'Bansal Immigration made our dream of living together in Australia come true. Their professional guidance in assembling the four pillars of relationship evidence and statutory declarations was exceptional. The partner visa was granted smoothly without any Requests for Information.',
  },
  {
    id: '5',
    name: 'David & Maria Rodriguez',
    role: 'Google review',
    category: 'family',
    serviceLabel: 'Contributory Parent Visa (Subclass 143)',
    serviceHref: '/family-visa',
    date: 'April 2026',
    relativeTime: '7 months ago',
    rating: 5,
    confirmed: false,
    avatarClass: 'bg-teal-600',
    quote:
      'Professional, reliable, and knowledgeable. Bansal Immigration helped our family navigate the complex balance of family test and assurance of support requirements for our parents. Their thorough approach gave us confidence at every step.',
  },
  {
    id: '6',
    name: 'James Wilson',
    role: 'Google review',
    category: 'employer',
    serviceLabel: 'Skills in Demand (Subclass 482)',
    serviceHref: '/employer-sponsored',
    date: 'June 2026',
    relativeTime: '5 months ago',
    rating: 5,
    confirmed: false,
    avatarClass: 'bg-brand-800',
    quote:
      'The employer-sponsored nomination process seemed overwhelming with labour market testing and salary benchmarking rules, but Bansal Immigration made it clear and manageable. Their corporate expertise saved our company time and ensured complete compliance.',
  },
  {
    id: '7',
    name: 'Michael & Anna Singh',
    role: 'Google review',
    category: 'skilled',
    serviceLabel: 'Skilled Work Regional (Subclass 491)',
    serviceHref: '/migrate-to-australia',
    date: 'March 2026',
    relativeTime: '8 months ago',
    rating: 5,
    confirmed: false,
    avatarClass: 'bg-indigo-600',
    quote:
      'From our initial skills assessment to South Australia regional nomination and final visa grant, the service was outstanding. Their deep knowledge of regional occupation lists and points calculation made all the difference.',
  },
];

export const CONFIRMED_GOOGLE_REVIEWS = GOOGLE_REVIEWS.filter((r) => r.confirmed);

export function getHomeFeaturedGoogleReviews(): GoogleReview[] {
  return HOME_FEATURED_REVIEW_IDS.map((id) => GOOGLE_REVIEWS.find((r) => r.id === id)).filter(
    (r): r is GoogleReview => Boolean(r),
  );
}

export function reviewInitials(review: GoogleReview): string {
  return initials(review.name);
}