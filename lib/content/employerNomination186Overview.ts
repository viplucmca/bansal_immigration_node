import type { ContentPageData } from '@/lib/content';
import { ENS_186_PAGE_SEO } from '@/lib/seo/ens186PageSeo';

/** CMS-shaped content for `/employer-sponsored/employer-nomination-scheme-visa-subclass-186` (Migrate V3). */
export const employerNomination186Overview: ContentPageData = {
  path: '/employer-sponsored/employer-nomination-scheme-visa-subclass-186',
  category: 'employer-sponsored',
  isHub: false,
  name: 'Employer Nomination Scheme (ENS) Subclass 186',
  primaryKeyword: 'ENS 186 visa',
  keywords: [
    'employer nomination scheme 186',
    '186 visa streams',
    '186 TRT',
    '186 direct entry',
    '186 visa cost',
    '186 visa eligibility',
  ],
  pageType: 'Visa subpage (permanent employer-sponsored visa)',
  seo: {
    title: ENS_186_PAGE_SEO.title,
    description: ENS_186_PAGE_SEO.description,
    h1: ENS_186_PAGE_SEO.h1,
  },
  openGraphImage: ENS_186_PAGE_SEO.openGraphImage,
  updated: '2026-11-18',
  hero: {
    badge: 'Employer sponsored visa',
    h1: ENS_186_PAGE_SEO.h1,
    intro: [
      'The Employer Nomination Scheme (subclass 186) is a permanent residence visa for skilled workers nominated by an approved Australian employer.',
      'Some applicants already work in Australia on a temporary skilled visa. Others apply from overseas. Your stream depends on your work history, occupation and employer.',
    ],
    buttons: [
      { label: 'Book a Consultation', href: '/book-an-appointment' },
      { label: 'Check eligibility', href: '#eligibility' },
    ],
    phone: true,
  },
  sections: [
    {
      id: 'quick-answer',
      name: 'Quick answer',
      kind: 'prose',
      h2: 'Quick answer',
      blocks: [
        {
          t: 'quote',
          x: '**Quick answer:** The 186 visa lets you live and work in Australia permanently. Your employer lodges a nomination, then you lodge the visa application. There are three streams: Temporary Residence Transition (TRT), Direct Entry and Labour Agreement.',
        },
      ],
    },
    {
      id: 'key-facts-box',
      name: 'At a glance',
      kind: 'keyfacts',
      h2: 'At a glance',
      blocks: [
        {
          t: 'table',
          head: ['Fact', 'Detail'],
          rows: [
            ['Visa type', 'Permanent, employer-sponsored'],
            ['Duration', 'Permanent'],
            ['Main applicant visa charge', 'AUD $6,140 (from 1 July 2026)'],
            [
              'Processing time',
              'No fixed time. See the [Department processing times guide](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times)',
            ],
            ['Pathway', 'Australian citizenship'],
            ['Minimum salary', 'AUD $79,423, or the market rate if higher'],
            ['Age', 'Under 45 at application, unless exempt'],
            ['English', 'Competent English, unless you hold an exempt passport'],
          ],
        },
      ],
    },
    {
      id: 'overview',
      name: 'Overview',
      kind: 'prose',
      h2: 'Overview',
      blocks: [
        {
          t: 'p',
          x: 'The 186 visa has two steps. Your employer lodges a nomination for the position, then you lodge your visa application. You can apply from inside or outside Australia.',
        },
        {
          t: 'ul',
          label: 'ticks',
          items: [
            {
              x: '**Transition stream.** For people already working in Australia on a 457 or 482 visa who want to move to permanent residence with an approved sponsor.',
            },
            {
              x: '**Direct Entry stream.** For skilled workers who have not worked in Australia on a 457 or 482 visa, or who are sponsored directly for their skills and qualifications.',
            },
            {
              x: '**Agreement stream.** For workers whose employer has a labour agreement with the Australian Government.',
            },
          ],
        },
      ],
    },
    {
      id: 'three-streams',
      name: 'The three streams',
      kind: 'prose',
      h2: 'The three streams',
      blocks: [
        {
          t: 'table',
          head: ['', 'Temporary Residence Transition', 'Direct Entry', 'Agreement'],
          rows: [
            [
              'Best for',
              '457 or 482 holders already working in Australia',
              'Overseas applicants or people with little sponsored work in Australia',
              "Workers under an employer's labour agreement",
            ],
            [
              'Occupation',
              'The occupation you worked in on your temporary visa',
              'An occupation on the Core Skills Occupation List (CSOL)',
              'Covered by the agreement',
            ],
            [
              'Work history',
              '2 years of full-time sponsored work in the last 3 years',
              'At least 3 years of relevant experience (no Australian sponsored work required)',
              'As set out in the agreement',
            ],
            [
              'Skills assessment',
              'Generally not required',
              'Required (no more than 3 years old, unless exempt)',
              'As set out in the agreement',
            ],
            [
              'Read more',
              '[ENS 186 TRT](/employer-sponsored/ens-186-trt)',
              '[ENS 186 Direct Entry](/employer-sponsored/ens-186-direct)',
              '[186 Labour Agreement stream](/employer-sponsored/ens-186-labour-agreement)',
            ],
          ],
        },
      ],
    },
    {
      id: 'eligibility',
      name: 'Eligibility',
      kind: 'prose',
      h2: 'Do you have what it takes?',
      blocks: [
        {
          t: 'h3',
          x: 'Every applicant',
        },
        {
          t: 'ul',
          label: 'ticks',
          items: [
            { x: 'An approved Australian employer nominates you.' },
            { x: 'The position is genuine and full-time.' },
            { x: 'Pay meets the income threshold and the market salary rate.' },
            { x: 'Your employer meets its sponsorship obligations.' },
            { x: 'You meet health and character standards.' },
            { x: 'You are under 45, or an age exemption applies.' },
            { x: 'You show Competent English, or hold an exempt passport.' },
          ],
        },
        {
          t: 'h3',
          x: 'Transition stream also needs',
        },
        {
          t: 'ul',
          label: 'ticks',
          items: [
            { x: 'A 457, 482 or eligible bridging visa.' },
            { x: 'Two years of full-time sponsored work in the last three years.' },
            { x: 'A role consistent with the occupation you were sponsored for.' },
          ],
        },
        {
          t: 'h3',
          x: 'Direct Entry also needs',
        },
        {
          t: 'ul',
          label: 'ticks',
          items: [
            { x: 'An occupation on the relevant skilled list.' },
            { x: 'A positive skills assessment.' },
            { x: 'At least 3 years of relevant work experience.' },
          ],
        },
      ],
    },
    {
      id: 'salary-age-english',
      name: 'Salary, age and English',
      kind: 'prose',
      h2: 'Salary requirements for 2026 to 2027',
      blocks: [
        {
          t: 'p',
          x: 'For nominations lodged from **1 July 2026 to 30 June 2027**, pay must be at least **AUD $79,423** (Core Skills Income Threshold) and at least the **market salary rate** for the role, whichever is higher.',
        },
        {
          t: 'h3',
          x: 'Age limit and exemptions',
        },
        {
          t: 'p',
          x: 'You must be **under 45** when you lodge the visa application unless an exemption applies (for example TRT high income or regional medical practitioner exemptions).',
        },
        {
          t: 'h3',
          x: 'English requirements',
        },
        {
          t: 'p',
          x: 'You need **Competent English** (for example IELTS 6 in each band or an equivalent score). Holders of a valid UK, USA, Canadian, New Zealand or Irish passport are generally exempt.',
        },
        {
          t: 'h3',
          x: 'Skills assessment',
        },
        {
          t: 'p',
          x: '**Direct Entry** applicants need a positive skills assessment that is no more than 3 years old unless an exemption applies. **TRT** applicants generally do not need one.',
        },
      ],
    },
    {
      id: 'how-to-apply',
      name: 'How to apply',
      kind: 'prose',
      h2: 'How to apply',
      blocks: [
        {
          t: 'h3',
          x: 'Step A: Your employer lodges the nomination',
        },
        {
          t: 'ol',
          label: 'road-one',
          items: [
            { x: 'Confirm the occupation and stream.' },
            { x: 'Set a salary that meets the CSIT and the market rate.' },
            {
              x: 'Gather business evidence: lawful operation, genuine need and the ability to pay for 2 years.',
            },
            { x: 'Lodge the nomination and pay the nomination fee and SAF levy.' },
          ],
        },
        {
          t: 'h3',
          x: 'Step B: You lodge the visa',
        },
        {
          t: 'ol',
          label: 'road-one',
          items: [
            { x: 'Lodge with the nomination, or within 6 months of its approval.' },
            { x: 'Add your partner and dependent children.' },
            { x: 'Complete health checks and biometrics when asked.' },
            { x: 'Reply to any request for more information by the due date.' },
            {
              x: 'Wait for a decision. If the nomination is refused, the visa cannot be granted.',
            },
          ],
        },
      ],
    },
    {
      id: 'processing',
      name: 'Processing times',
      kind: 'prose',
      h2: 'Processing times',
      blocks: [
        {
          t: 'p',
          x: 'There is **no fixed processing time** for the 186 visa. The Department publishes updated figures each month. Check the live [visa processing times](https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times) tool before you plan around a date.',
        },
      ],
    },
    {
      id: 'costs',
      name: 'Costs',
      kind: 'prose',
      h2: 'Costs',
      blocks: [
        {
          t: 'table',
          head: ['Cost', 'Amount', 'Who pays'],
          rows: [
            ['Nomination fee', 'AUD $540', 'Employer'],
            ['SAF levy, turnover under AUD $10 million', 'AUD $3,000', 'Employer only'],
            ['SAF levy, turnover AUD $10 million or more', 'AUD $5,000', 'Employer only'],
            ['Visa charge, main applicant', 'AUD $6,140', 'Applicant or employer'],
            ['Each additional applicant 18 or over', 'AUD $3,070', 'Applicant or employer'],
            ['Each additional applicant under 18', 'AUD $1,535', 'Applicant or employer'],
          ],
        },
        {
          t: 'note',
          x: 'A second visa charge instalment can apply to adult family members who do not have functional English. Confirm amounts on the Home Affairs fee schedule. Skills assessments, English tests, health checks, police checks, translations and professional fees are extra.',
        },
      ],
    },
    {
      id: 'related-stream-pages',
      name: 'Related pages',
      kind: 'related',
      h2: 'Stream guides and related visas',
      blocks: [
        {
          t: 'ul',
          items: [
            { x: '[Employer Nomination Scheme 186 (TRT)](/employer-sponsored/ens-186-trt)' },
            { x: '[Employer Nomination Scheme 186 (Direct Entry)](/employer-sponsored/ens-186-direct)' },
            { x: '[186 Labour Agreement stream](/employer-sponsored/ens-186-labour-agreement)' },
            { x: '[Skills in Demand visa (482)](/employer-sponsored/sid-visa-482)' },
            { x: '[Employer sponsored visas hub](/employer-sponsored)' },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the 186 visa in Australia?',
      a: 'The 186 visa, or Employer Nomination Scheme visa, is a permanent residence visa for skilled workers nominated by an Australian employer. It has three streams: Temporary Residence Transition, Direct Entry and Labour Agreement.',
    },
    {
      q: 'Is the 186 visa a PR visa?',
      a: 'Yes. It is a permanent visa from the day it is granted, so you become a permanent resident.',
    },
    {
      q: 'Who can apply for the 186 visa?',
      a: 'You need an approved employer to nominate you, plus the requirements of your stream. For TRT that means 2 years of eligible sponsored work in the last 3. For Direct Entry it means a CSOL occupation, a positive skills assessment and 3 years of relevant experience.',
    },
    {
      q: 'Can I get a 186 visa without working on a 482 first?',
      a: 'Yes, through the Direct Entry stream. You still need a nominating employer, a skills assessment and 3 years of relevant experience.',
    },
    {
      q: 'How long do I need to work on a 482 before applying for the 186 TRT?',
      a: 'You need 2 years of eligible sponsored work in the 3 years before you apply. Your nomination must also be approved in the 6 months before you lodge.',
    },
    {
      q: 'What is the difference between 186 TRT and Direct Entry?',
      a: 'TRT is for people already working in Australia on a 457 or 482 visa. Direct Entry is for skilled workers without that sponsored work history, and it needs a skills assessment.',
    },
    {
      q: 'What is the minimum salary for the 186 visa in 2026 to 2027?',
      a: 'At least AUD $79,423 and at least the market salary rate for your role, whichever is higher. This applies to nominations lodged from 1 July 2026.',
    },
    {
      q: 'What is the age limit for the 186 visa, and can I apply if I am over 45?',
      a: 'You must be under 45 when you lodge the visa application. If you are 45 or older you may still qualify under an exemption, such as the TRT high income exemption or the regional medical practitioner exemption.',
    },
    {
      q: 'What English level do I need for the 186 visa?',
      a: 'Competent English, which means IELTS 6 in each band or an equivalent accepted test score. Holders of a valid UK, USA, Canadian, New Zealand or Irish passport are exempt.',
    },
    {
      q: 'Do I need a skills assessment for the 186 visa?',
      a: 'Direct Entry applicants need one, and it must be no more than 3 years old unless an exemption applies. TRT applicants generally do not.',
    },
    {
      q: 'How much does the 186 visa cost in 2026?',
      a: 'The main applicant visa charge is AUD $6,140. Each additional adult costs AUD $3,070 and each child under 18 costs AUD $1,535, and your employer pays the nomination fee and SAF levy on top.',
    },
    {
      q: 'Who pays for the 186 visa, me or my employer?',
      a: 'Your employer must pay the SAF levy and cannot recover it from you. The visa application charge can be paid by you or your employer.',
    },
    {
      q: 'How long does the 186 visa take to process?',
      a: 'There is no fixed time, and Home Affairs publishes updated figures every month. Check the live processing times tool before you plan around a date.',
    },
    {
      q: 'Can I apply for the 186 visa from outside Australia?',
      a: 'Yes. You can lodge from inside or outside Australia.',
    },
    {
      q: 'Do I lodge the nomination and the visa at the same time?',
      a: 'You can. Otherwise, your visa application must be lodged within 6 months of the nomination being approved.',
    },
    {
      q: 'Can I include my partner and children in my 186 application?',
      a: 'Yes. Eligible partners and dependent children can be included, and the visa charge applies for each person.',
    },
    {
      q: 'Can I change employer after my 186 visa is granted?',
      a: 'Home Affairs says it expects you to work for your nominating employer for at least 2 years. Get advice before you resign.',
    },
    {
      q: 'Can I apply for a 186 if I hold a 491 or 494 visa?',
      a: 'Generally you must have held that visa for at least 3 years before you apply, unless special circumstances apply.',
    },
    {
      q: 'Why was my 186 nomination refused?',
      a: 'Common reasons include a role that is not genuine or full-time, pay below the market rate, a business that cannot show it is operating, or adverse information about the employer. If the nomination is refused, the visa cannot be granted.',
    },
    {
      q: 'Can I travel after my 186 visa is granted?',
      a: 'Yes. You get a 5-year travel facility, and after that you need a Resident Return visa to re-enter as a permanent resident unless you are a citizen.',
    },
    { q: 'Can I get Medicare on a 186 visa?', a: 'Yes. Permanent residents can enrol in Medicare.' },
    {
      q: 'Can I become an Australian citizen after the 186 visa?',
      a: 'Yes. Once you meet the residence requirements for citizenship, you can apply. Check the Home Affairs citizenship pages for the current rules.',
    },
  ],
  cta: {
    title: 'Talk to a registered migration agent',
    text: 'Tell us whether you are the worker or the employer, and which 186 stream may apply. We reply within one business day.',
  },
  form: true,
};