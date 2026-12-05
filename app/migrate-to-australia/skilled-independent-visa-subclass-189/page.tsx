import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Clock,
  Compass,
  FileCheck2,
  Flag,
  Globe,
  Heart,
  Landmark,
  Phone,
  Receipt,
  Scale,
  ShieldCheck,
  Target,
  Users,
  X,
} from 'lucide-react';
import Visa189FaqAccordion, { type Visa189FaqItem } from './Visa189FaqAccordion';
import './visa-189-preview.css';

const SITE_URL = 'https://www.bansalimmigration.com.au';
const PAGE_PATH = '/migrate-to-australia/skilled-independent-visa-subclass-189';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: {
    absolute: 'Skilled Independent Visa 189: Points, Cost, Process | Bansal',
  },
  description:
    'How the 189 visa works: the points test, EOI and invitation rounds, costs from AUD $6,135 and processing times. Talk to our registered migration agents.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Skilled Independent Visa 189: Points, Cost, Process | Bansal',
    description:
      'How the 189 visa works: the points test, EOI and invitation rounds, costs from AUD $6,135 and processing times. Talk to our registered migration agents.',
    url: PAGE_URL,
    siteName: 'Bansal Immigration',
    locale: 'en_AU',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/img/skilled/skilled-independent-visa-189-1200x630.jpg`,
        width: 1200,
        height: 630,
        alt: 'Skilled Independent Visa Subclass 189 | Bansal Immigration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skilled Independent Visa 189: Points, Cost, Process | Bansal',
    description:
      'How the 189 visa works: the points test, EOI and invitation rounds, costs from AUD $6,135 and processing times. Talk to our registered migration agents.',
  },
};

const ELIGIBILITY_ITEMS = [
  "You've been invited to apply through SkillSelect",
  "You're under 45 on the day you're invited",
  "You've nominated an occupation on the relevant skilled occupation list",
  'You hold a positive skills assessment for that occupation',
  'You have at least Competent English',
  'You score at least 65 points on the points test',
  'You and your family members meet the health and character requirements',
];

const POINTS_GROUPS = [
  {
    factor: 'Age (at invitation)',
    rows: [
      { need: '18 to 24', points: '25' },
      { need: '25 to 32', points: '30' },
      { need: '33 to 39', points: '25' },
      { need: '40 to 44', points: '15' },
    ],
  },
  {
    factor: 'English',
    rows: [
      { need: 'Competent English (the minimum)', points: '0' },
      { need: 'Proficient English', points: '10' },
      { need: 'Superior English', points: '20' },
    ],
  },
  {
    factor: 'Skilled employment outside Australia (last 10 years)',
    rows: [
      { need: '3 to less than 5 years', points: '5' },
      { need: '5 to less than 8 years', points: '10' },
      { need: '8 years or more', points: '15' },
    ],
  },
  {
    factor: 'Skilled employment in Australia (last 10 years)',
    rows: [
      { need: '1 to less than 3 years', points: '5' },
      { need: '3 to less than 5 years', points: '10' },
      { need: '5 to less than 8 years', points: '15' },
      { need: '8 years or more', points: '20' },
    ],
  },
  {
    factor: 'Qualifications (highest one only)',
    rows: [
      { need: 'Doctorate', points: '20' },
      { need: "Bachelor or master's degree", points: '15' },
      { need: 'Diploma or trade qualification from an Australian institution', points: '10' },
      { need: 'Other qualification recognised by your assessing authority', points: '10' },
    ],
  },
  {
    factor: 'Specialist education',
    rows: [
      {
        need: "Australian master's by research or doctorate in an eligible STEM field, with at least 2 academic years of study",
        points: '10',
      },
    ],
  },
  {
    factor: 'Australian study requirement',
    rows: [{ need: 'Meet the requirement through study in Australia', points: '5' }],
  },
  {
    factor: 'Regional study',
    rows: [
      {
        need: 'Meet the Australian study requirement while living and studying in a designated regional area',
        points: '5',
      },
    ],
  },
  {
    factor: 'Professional Year',
    rows: [{ need: 'Complete an approved Professional Year in Australia', points: '5' }],
  },
  {
    factor: 'Credentialled community language',
    rows: [{ need: 'Hold a recognised NAATI credential', points: '5' }],
  },
  {
    factor: 'Partner',
    rows: [
      {
        need: "You're single, or your partner is an Australian citizen or permanent resident",
        points: '10',
      },
      {
        need: 'Your partner applies with you, is under 45, has Competent English and a suitable skills assessment',
        points: '10',
      },
      {
        need: 'Your partner applies with you and has Competent English only',
        points: '5',
      },
    ],
  },
];

const POINTS_RULES = [
  'You only get points for your highest qualification. Specialist education, Australian study, regional study and Professional Year points are claimed on top of it.',
  'Employment points from inside and outside Australia are added together, but capped at 20 in total.',
  "Work only counts if it's in your nominated occupation or a closely related one, and your skills assessment may treat only part of your history as skilled.",
  "You'll need documents to prove every point you claim.",
];

const WORKED_EXAMPLE_ROWS = [
  { factor: 'Age 25 to 32', points: '30' },
  { factor: "Bachelor's degree", points: '15' },
  { factor: 'Proficient English (IELTS 7 each)', points: '10' },
  { factor: '5 to less than 8 years of skilled work outside Australia', points: '10' },
  { factor: 'Single', points: '10' },
  { factor: 'Total', points: '75' },
];

const ENGLISH_SCORES = [
  { test: 'IELTS (Academic or General Training)', l: '6', r: '6', w: '6', s: '6' },
  { test: 'PTE Academic', l: '47', r: '48', w: '51', s: '54' },
  { test: 'TOEFL iBT', l: '16', r: '16', w: '19', s: '19' },
  { test: 'Cambridge C1 Advanced', l: '163', r: '163', w: '170', s: '179' },
  { test: 'OET', l: '290', r: '310', w: '290', s: '330' },
  { test: 'CELPIP General', l: '7', r: '7', w: '7', s: '7' },
];

const ENGLISH_NOTES = [
  "Citizens who hold a valid passport from the UK, the US, Canada, New Zealand or Ireland can show Competent English without a test. To claim extra points, though, you'll need a test result at the higher level.",
  "Tests taken entirely online, such as IELTS Online or TOEFL iBT Home Edition, aren't accepted.",
  "For TOEFL iBT, you must choose 'Taking TOEFL for Australia' when you register, or the result won't count.",
  'Results from tests taken on or before 6 August 2025 use the older score tables. Depending on the visa, they may still be accepted until 6 August 2028. Tests are generally valid for three years, so check the date on yours.',
];

const MISTAKES = [
  {
    title: 'Treating 65 points as a guarantee.',
    desc: "It's the entry ticket to the pool, not an invitation.",
  },
  {
    title: "Claiming points you can't prove.",
    desc: 'Every point in your EOI has to be backed by documents when you apply.',
  },
  {
    title: 'Letting your results expire.',
    desc: 'Points are counted on invitation day, so a lapsed English test or a birthday can change your score.',
  },
  {
    title: 'Assuming all your work experience counts.',
    desc: 'It has to relate to your nominated occupation, and your assessing authority may recognise only part of it.',
  },
  {
    title: 'Forgetting to update your EOI.',
    desc: 'A better English result or a new qualification only helps once Home Affairs can see it.',
  },
  {
    title: "Leaving documents until you're invited.",
    desc: "You have 60 days, and Home Affairs can't extend that.",
  },
  {
    title: 'Going it alone on a high-stakes application.',
    desc: "A refused application usually doesn't get its visa charge back.",
  },
];

const DOCUMENT_CHECKLIST = [
  'passports for you and every family member',
  'your positive skills assessment',
  'your English test result',
  'qualification certificates and transcripts',
  'employment evidence, such as reference letters, payslips and tax records',
  "a police certificate from every country where you've lived for 12 months or more in the last 10 years since turning 16",
  'health examination results for you and your family',
  "evidence of your relationship, if you're claiming partner points",
  'birth certificates for your children',
];

const COMPARISON_ROWS = [
  {
    label: 'Nomination needed',
    v189: 'No',
    v190: 'State or territory',
    v491: 'State, territory or eligible family sponsor',
  },
  {
    label: 'Extra points',
    v189: '0',
    v190: '5',
    v491: '15',
  },
  {
    label: 'Visa type',
    v189: 'Permanent',
    v190: 'Permanent',
    v491: 'Provisional, with a pathway to the 191',
  },
  {
    label: 'Where you live',
    v189: 'Anywhere in Australia',
    v190: 'Usually the nominating state for a period',
    v491: 'Designated regional area',
  },
  {
    label: 'Visa charge (main applicant)',
    v189: 'AUD $6,135',
    v190: 'AUD $6,140',
    v491: 'AUD $6,140',
  },
];

const PRIORITY_STEPS = [
  'Applications linked to the construction, healthcare, teaching, agriculture, aquaculture, fishing and resources sectors, or to law enforcement and defence interests',
  'Applications where the applicant was in Australia when they lodged',
  "Applications where the main applicant was outside Australia when they lodged and the application isn't combined with another person's",
  'All other applications',
];

const COST_ROWS = [
  { applicant: 'Main applicant', charge: 'AUD $6,135' },
  { applicant: 'Each additional applicant aged 18 or over', charge: 'AUD $3,070' },
  { applicant: 'Each additional applicant under 18', charge: 'AUD $1,540' },
];

const VISA_189_FAQS: Visa189FaqItem[] = [
  {
    q: 'Is 65 points enough for a 189 visa?',
    a: "It's the minimum to lodge an EOI, but in practice many occupations need more. In the October 2026 round, many trades and some professions were invited at 65 points, while the minimum for other occupations ran from 80 up to 100. Your occupation matters as much as your score.",
  },
  {
    q: 'How often does Home Affairs hold 189 invitation rounds?',
    a: 'Rounds are held periodically through the program year, with no fixed timetable. For example, a round that was expected by 30 September 2026 was held on 15 October 2026 instead. We recommend keeping your EOI and documents ready at all times.',
  },
  {
    q: 'What happens after I receive an invitation?',
    a: "You have 60 calendar days to lodge your visa application, and Home Affairs can't extend that time. If you were invited on 15 October 2026, your deadline is 14 December 2026. Start collecting documents well before you're invited.",
  },
  {
    q: 'Can I apply for the 189 visa from inside Australia?',
    a: "Yes. You can apply from inside or outside Australia. If you're onshore, you'll generally need to hold a substantive visa or an eligible bridging visa when you lodge. If your current visa is close to expiring, get advice before your invitation arrives.",
  },
  {
    q: 'Do I need a job offer or a sponsor?',
    a: "No. The 189 doesn't need an employer, a state or territory nomination or a family sponsor. You need an invitation through SkillSelect.",
  },
  {
    q: 'Can I include my partner and children?',
    a: "Yes. You can include your partner and dependent children in your application. They must meet the health and character requirements. Family members who aren't coming with you still need to be declared, and they may need health and character checks too.",
  },
  {
    q: 'What if I turn 45 while I\'m waiting?',
    a: "Your age is checked on the day you're invited. If you turn 45 before you're invited, you won't receive an invitation. If you turn 45 after you've been invited, you can still apply within your 60 days.",
  },
  {
    q: 'How long does my EOI stay valid?',
    a: "An EOI can stay in the pool for up to two years. It's free to lodge and update. If you gain extra points, such as a better English result, update it so Home Affairs sees your new score.",
  },
  {
    q: 'How is the 189 different from the 190 and 491?',
    a: 'The 189 needs no nomination and lets you live anywhere in Australia. The 190 needs state or territory nomination, adds 5 points and usually expects you to live and work in that state for a period. The 491 is a provisional visa for people who live and work in a designated regional area, and it adds 15 points for nomination or eligible family sponsorship. The visa charge is AUD $6,135 for the 189 and AUD $6,140 for the 190 and 491.',
  },
  {
    q: 'How long does a 189 visa take to process?',
    a: 'Home Affairs reported a median of 9 months for skilled permanent visas in October 2026. Individual times vary, and applications are processed in priority order under Ministerial Direction 122. A complete application helps avoid delays.',
  },
  {
    q: 'Will the points test change?',
    a: "The government has said it will reform the permanent migration points test to select better educated, higher skilled and younger migrants. At the time of writing, no new point values, pass mark or start date had been published. Until new rules take effect, the current table applies, so if you're eligible now, it's usually worth acting now.",
  },
  {
    q: 'Can Bansal Immigration help with my skills assessment and EOI?',
    a: "Yes. Our registered migration agents can assess your occupation and points, help with your skills assessment, lodge your EOI, and prepare your visa application once you're invited.",
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Migrate to Australia',
          item: `${SITE_URL}/migrate-to-australia`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Skilled Independent Visa Subclass 189',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: VISA_189_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

function TickIcon({ variant = 'check' }: { variant?: 'check' | 'x' }) {
  return (
    <span className="tk" aria-hidden="true">
      {variant === 'x' ? (
        <X className="h-3.5 w-3.5" strokeWidth={2.6} />
      ) : (
        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
      )}
    </span>
  );
}

export default function SkilledIndependentVisa189Page() {
  return (
    <div className="visa189-preview">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* Breadcrumb */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/migrate-to-australia">Migrate to Australia</Link>
            </li>
            <li>
              <span aria-current="page">Skilled Independent Visa Subclass 189</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero (solo centred) */}
      <section className="hero solo">
        <div className="wrap">
          <div>
            <span className="badge">
              <Target className="h-5 w-5 shrink-0" aria-hidden="true" />
              Skilled migration visa
            </span>
            <h1>Skilled Independent Visa Subclass 189</h1>
            <p className="lead">
              The Skilled Independent Visa Subclass 189 gives skilled workers permanent residence in Australia without
              needing an employer, a state or a family member to sponsor them. If you&apos;re granted one, you can live,
              work and study anywhere in the country, bring your partner and children, and later apply for citizenship.
            </p>
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a Consultation
                <ArrowRight className="go h-5 w-5" aria-hidden="true" />
              </Link>
              <a className="btn btn-light" href="#eligibility">
                Check eligibility
                <ArrowRight className="go h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro callout */}
      <section className="sec">
        <div className="wrap">
          <div className="narrow">
            <div className="callout big">
              <p>
                There&apos;s a catch, though. You can&apos;t simply apply for it. You first lodge an Expression of
                Interest (EOI) in SkillSelect, and Home Affairs then invites the highest-ranked people in each
                invitation round. A big part of our job is making sure your EOI is accurate and as strong as it can be
                before that invitation lands.
              </p>
            </div>
            <p className="body">
              This page covers the points-tested stream, which is how most people apply. There&apos;s also a Hong Kong
              stream for eligible Hong Kong SAR and British National (Overseas) passport holders. It follows different
              rules, so speak to us if that&apos;s you.
            </p>
          </div>
        </div>
      </section>

      {/* What's changed recently */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>What&apos;s changed recently</h2>
          </div>
          <div className="grid g2">
            <article className="card why path">
              <span className="tile" aria-hidden="true">
                <Clock className="h-7 w-7" />
              </span>
              <h3>SkillSelect has moved to ImmiAccount.</h3>
              <p>
                From 28 November 2026 you need an ImmiAccount to submit or manage an EOI. Submitted EOIs stay valid and
                can be imported. Drafts that weren&apos;t submitted couldn&apos;t be carried across, so those have to be
                started again.
              </p>
            </article>
            <article className="card why path">
              <span className="tile" aria-hidden="true">
                <Users className="h-7 w-7" />
              </span>
              <h3>There are more places this year.</h3>
              <p>
                The 2026-27 planning level for Skilled Independent visas is 21,090, up from 16,900. That figure covers
                main and secondary applicants.
              </p>
            </article>
            <article className="card why path">
              <span className="tile" aria-hidden="true">
                <Receipt className="h-7 w-7" />
              </span>
              <h3>Government fees went up.</h3>
              <p>The main applicant charge rose to AUD $6,135 on 1 July 2026.</p>
            </article>
            <article className="card why path">
              <span className="tile" aria-hidden="true">
                <Scale className="h-7 w-7" />
              </span>
              <h3>A points test reform is coming.</h3>
              <p>
                The 2026-27 Federal Budget said the government will reform the permanent migration points test to favour
                better educated, higher skilled and younger migrants. At the time of writing, no new point values or
                start date have been published, so the table below still applies.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="sec">
        <div className="wrap">
          <div id="eligibility" className="scroll-mt-24" />
          <div className="shd">
            <h2>189 Visa Eligibility: Do You Have What It Takes?</h2>
            <p className="lede">
              To be invited and then granted the visa, you need to tick every box below. Most of them are checked on the
              day you&apos;re invited, not the day you apply. That&apos;s why we like people to start early.
            </p>
          </div>
          <div className="card elig">
            <ul className="ticks">
              {ELIGIBILITY_ITEMS.map((item) => (
                <li key={item}>
                  <TickIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How the 189 visa points test works */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>How the 189 visa points test works</h2>
          </div>
          <div className="narrow">
            <p className="body">
              Your points are counted on the day you&apos;re invited, so your age, English result and work history all
              need to be right at that moment. Birthdays matter. Turn 33 while you&apos;re waiting in the pool and your
              age points drop from 30 to 25.
            </p>
          </div>

          <div className="dtable pts" role="table" aria-label="189 visa points test">
            <div className="dh" role="row">
              <div role="columnheader">Factor</div>
              <div role="columnheader">What you need</div>
              <div role="columnheader">Points</div>
            </div>
            {POINTS_GROUPS.map((group) => (
              <div key={group.factor} className="dgrp" role="rowgroup">
                <div className="gname" role="rowheader">
                  {group.factor}
                </div>
                <div className="grows">
                  {group.rows.map((row) => (
                    <div key={row.need} className="dr2" role="row">
                      <div role="cell" data-l="What you need">
                        {row.need}
                      </div>
                      <div className="pt" role="cell" data-l="Points">
                        {row.points}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="narrow after-t">
            <p className="body">
              <strong>A few rules catch people out:</strong>
            </p>
            <ul className="ticks">
              {POINTS_RULES.map((rule) => (
                <li key={rule}>
                  <TickIcon />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <p className="body">
              Want a quick estimate? Try our{' '}
              <Link className="tlink" href="/migrate-to-australia/pr-point-calculator">
                PR points calculator
              </Link>
              , then let us check which points you can actually prove.
            </p>
          </div>
        </div>
      </section>

      {/* Points in practice: a worked example */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Points in practice: a worked example</h2>
          </div>
          <div className="narrow">
            <p className="body">
              Here&apos;s how the table plays out for a made-up applicant. Aanya is 31, single, has a bachelor&apos;s
              degree, scored 7 in every part of IELTS and has six years of skilled work experience outside Australia.
            </p>
          </div>

          <div className="dtable plain cols2 pts2 total" role="table" aria-label="Worked points example">
            <div className="dh" role="row">
              <div role="columnheader">Factor</div>
              <div role="columnheader">Points</div>
            </div>
            {WORKED_EXAMPLE_ROWS.map((row) => (
              <div key={row.factor} className="dr" role="row">
                <div className="c0" role="rowheader">
                  {row.factor}
                </div>
                <div className="c1" role="cell" data-l="Points">
                  {row.points}
                </div>
              </div>
            ))}
          </div>

          <div className="narrow after-t">
            <p className="body">
              That clears the 65-point minimum, but if her occupation is being invited at 80 or more, she&apos;s still
              waiting. Retaking her English test and reaching Superior (IELTS 8 in each part) adds another 10 points and
              takes her to 85. This example is for illustration only and doesn&apos;t predict any invitation.
            </p>
          </div>
        </div>
      </section>

      {/* 65 points gets you into the pool */}
      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">65 points gets you into the pool, not an invitation</h2>
            <p className="body">
              Here&apos;s the part many websites skip. Sixty-five points is the minimum to lodge an EOI, but it&apos;s
              rarely enough on its own. Home Affairs ranks EOIs by points within each occupation. If two people have the
              same score, the one who reached it first goes ahead. Each occupation also has a ceiling on how many
              invitations it can receive in a program year.
            </p>
            <p className="body">
              The 15 October 2026 round was the first of the 2026-27 program year, and it issued 20,000 invitations. The
              lowest score invited depended heavily on the occupation. Many trades, along with some professions such as
              solicitors and economists, were invited at 65 points. Others needed far more: 80 for roles such as
              engineering managers and secondary school teachers, and up to 100 for ICT security specialists. Rounds run
              periodically rather than on a fixed calendar, and at the time of writing the next one hadn&apos;t been
              announced.
            </p>
            <p className="body">
              So what can you do while you wait? Lift your English result. Add a Professional Year or a credentialled
              community language. Claim partner points if your partner qualifies. Or look at whether a state nominated
              visa gives you a better shot. We&apos;ll go through your points with you and tell you honestly where you
              stand.
            </p>
            <div className="callout">
              <h3>Not sure where your points and occupation really stand?</h3>
              <p>
                <Link className="tlink" href="/book-an-appointment">
                  Book a free consultation
                </Link>{' '}
                and we&apos;ll tell you honestly, before you spend a dollar on a test or an assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* English language requirement */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>English language requirement</h2>
          </div>
          <div className="narrow">
            <p className="body">
              Competent English is the minimum for the 189 visa, and it earns no points. Proficient English adds 10
              points and Superior English adds 20. For IELTS, that means 7 in each part for Proficient and 8 in each
              part for Superior. Other tests have their own score tables on the Home Affairs website.
            </p>
            <p className="body">
              These are the Competent English scores for tests taken on or after 7 August 2025. You need the score in
              every component.
            </p>
          </div>

          <div className="dtable plain cols5" role="table" aria-label="Competent English test scores">
            <div className="dh" role="row">
              <div role="columnheader">Test</div>
              <div role="columnheader">Listening</div>
              <div role="columnheader">Reading</div>
              <div role="columnheader">Writing</div>
              <div role="columnheader">Speaking</div>
            </div>
            {ENGLISH_SCORES.map((row) => (
              <div key={row.test} className="dr" role="row">
                <div className="c0" role="rowheader">
                  {row.test}
                </div>
                <div className="c1" role="cell" data-l="Listening">
                  {row.l}
                </div>
                <div className="c2" role="cell" data-l="Reading">
                  {row.r}
                </div>
                <div className="c3" role="cell" data-l="Writing">
                  {row.w}
                </div>
                <div className="c4" role="cell" data-l="Speaking">
                  {row.s}
                </div>
              </div>
            ))}
          </div>

          <div className="narrow after-t">
            <p className="body">
              <strong>A few things to watch:</strong>
            </p>
            <ul className="ticks">
              {ENGLISH_NOTES.map((note) => (
                <li key={note}>
                  <TickIcon />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose This Path? */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Why Choose This Path?</h2>
            <p className="lede">Most skilled visas come with strings attached. The 189 has fewer of them.</p>
          </div>
          <div className="flexc">
            <article className="card why txt">
              <span className="tile" aria-hidden="true">
                <Globe className="h-7 w-7" />
              </span>
              <p>
                <strong>No sponsor or nomination.</strong> You don&apos;t need an employer, a state or a relative to
                back you.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile" aria-hidden="true">
                <Compass className="h-7 w-7" />
              </span>
              <p>
                <strong>Live and work anywhere in Australia.</strong> Unlike the 190 and 491, there&apos;s no state or
                regional commitment.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile" aria-hidden="true">
                <Briefcase className="h-7 w-7" />
              </span>
              <p>
                <strong>Change jobs and cities freely.</strong> Your visa isn&apos;t tied to one employer.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile" aria-hidden="true">
                <Heart className="h-7 w-7" />
              </span>
              <p>
                <strong>Bring your family.</strong> Your partner and dependent children can be included in your
                application.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile" aria-hidden="true">
                <ShieldCheck className="h-7 w-7" />
              </span>
              <p>
                <strong>Medicare and education.</strong> You can enrol in Medicare and study at Australian institutions.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile" aria-hidden="true">
                <Users className="h-7 w-7" />
              </span>
              <p>
                <strong>Sponsor eligible relatives.</strong> Once you&apos;re a permanent resident, you may be able to
                sponsor family members for their own visas.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile" aria-hidden="true">
                <Flag className="h-7 w-7" />
              </span>
              <p>
                <strong>A clear road to citizenship.</strong> More on that below.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Your Roadmap to Success */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Your Roadmap to Success</h2>
            <p className="lede">The process looks long on paper, but it breaks down into eight steps.</p>
          </div>
          <ol className="road">
            <li>
              <span className="n">1</span>
              <span>
                <strong>Check your eligibility.</strong> Confirm your occupation is on the relevant skilled occupation
                list, count your points and make sure you&apos;ll be under 45 on invitation day. Our{' '}
                <Link className="tlink" href="/migrate-to-australia/pr-point-calculator">
                  PR points calculator
                </Link>{' '}
                and{' '}
                <Link className="tlink" href="/occupation-finder">
                  occupation finder
                </Link>{' '}
                are good places to start.
              </span>
            </li>
            <li>
              <span className="n">2</span>
              <span>
                <strong>Get a positive skills assessment.</strong> Each occupation has its own assessing authority, and
                it decides whether your qualifications and work history meet the standard. It can take a while, so
                don&apos;t leave it late. We can help with{' '}
                <Link className="tlink" href="/skill-assessment">
                  skills assessments
                </Link>
                .
              </span>
            </li>
            <li>
              <span className="n">3</span>
              <span>
                <strong>Sit your English test.</strong> Competent English is the minimum. Aim as high as you can,
                because Proficient and Superior results add points.
              </span>
            </li>
            <li>
              <span className="n">4</span>
              <span>
                <strong>Lodge your EOI.</strong> Submit it through SkillSelect in ImmiAccount. It&apos;s free, it stays
                in the pool for up to two years, and you should update it whenever your circumstances change.
              </span>
            </li>
            <li>
              <span className="n">5</span>
              <span>
                <strong>Wait for an invitation.</strong> Rounds don&apos;t follow a set calendar. Use the time to gather
                your documents.
              </span>
            </li>
            <li>
              <span className="n">6</span>
              <span>
                <strong>Lodge your visa application within 60 days.</strong> The deadline is fixed and can&apos;t be
                extended. Your application has to back up every claim you made in your EOI.
              </span>
            </li>
            <li>
              <span className="n">7</span>
              <span>
                <strong>Complete health checks and police certificates.</strong> You&apos;ll need a police certificate
                from every country where you&apos;ve lived for 12 months or more in the last 10 years since turning 16.
                You and your family will also need health examinations.
              </span>
            </li>
            <li>
              <span className="n">8</span>
              <span>
                <strong>Wait for your decision.</strong> Tell Home Affairs quickly if anything changes, such as a new
                address, a new baby or a change in your relationship.
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Seven mistakes */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Seven mistakes that cost 189 applicants time and money</h2>
          </div>
          <div className="card elig c2">
            <ul className="ticks xs">
              {MISTAKES.map((item) => (
                <li key={item.title}>
                  <TickIcon variant="x" />
                  <span>
                    <strong>{item.title}</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Your document checklist */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Your document checklist</h2>
          </div>
          <div className="narrow">
            <p className="body">Your exact list depends on the points you claim, but most applicants need:</p>
            <ul className="ticks">
              {DOCUMENT_CHECKLIST.map((doc) => (
                <li key={doc}>
                  <TickIcon />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="callout">
              <h3>Not sure what you&apos;ll need?</h3>
              <p>
                <Link className="tlink" href="/book-an-appointment">
                  Book a free consultation
                </Link>{' '}
                and we&apos;ll build your list with you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visa Duration */}
      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Visa Duration</h2>
            <p className="body">
              The 189 is a permanent visa. It starts on the day it&apos;s granted and lets you stay in Australia
              indefinitely.
            </p>
            <p className="body">
              It comes with a travel facility that lets you leave and re-enter Australia as often as you like for five
              years from the grant date. After that, you&apos;ll need a Resident Return visa or Australian citizenship
              to keep travelling in and out as a permanent resident. If you&apos;re granted the visa while you&apos;re
              outside Australia, check your grant letter for any date by which you must first enter.
            </p>
          </div>
        </div>
      </section>

      {/* Visa Pathways */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Visa Pathways: From the 189 to Australian Citizenship</h2>
          </div>
          <div className="narrow">
            <p className="body">Most 189 holders eventually apply for citizenship. To be eligible, you&apos;ll generally need to have:</p>
            <ul className="ticks">
              <li>
                <TickIcon />
                <span>
                  lived in Australia on a valid visa for four years immediately before you apply, including the last 12
                  months as a permanent resident
                </span>
              </li>
              <li>
                <TickIcon />
                <span>
                  been absent for no more than 12 months in those four years, and no more than 90 days in the 12 months
                  before you apply
                </span>
              </li>
              <li>
                <TickIcon />
                <span>met the character requirements and passed the citizenship test</span>
              </li>
            </ul>
            <p className="body">
              Time on your earlier visas counts toward the four years, so the clock may already be ticking. Our{' '}
              <Link className="tlink" href="/citizenship">
                citizenship team
              </Link>{' '}
              can check your dates.
            </p>
            <div className="callout">
              <h3>What if the 189 isn&apos;t the right fit?</h3>
              <p>
                If your points are short, a nominated visa might be. The{' '}
                <Link className="tlink" href="/migrate-to-australia/skilled-nominated-visa-subclass-190">
                  Skilled Nominated Visa Subclass 190
                </Link>{' '}
                adds 5 points for state or territory nomination. The Skilled Work Regional (Provisional) visa Subclass
                491 adds 15 points for nomination or eligible family sponsorship, and can lead to the{' '}
                <Link
                  className="tlink"
                  href="/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191"
                >
                  Permanent Residence (Skilled Regional) Visa Subclass 191
                </Link>
                . You can express interest in more than one visa in the same EOI.
              </p>
            </div>
          </div>

          <div className="dtable plain cols4" role="table" aria-label="189 vs 190 vs 491 visa comparison">
            <div className="dh" role="row">
              <div role="columnheader" />
              <div role="columnheader">189</div>
              <div role="columnheader">190</div>
              <div role="columnheader">491</div>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div key={row.label} className="dr" role="row">
                <div className="c0" role="rowheader">
                  {row.label}
                </div>
                <div className="c1" role="cell" data-l="189">
                  {row.v189}
                </div>
                <div className="c2" role="cell" data-l="190">
                  {row.v190}
                </div>
                <div className="c3" role="cell" data-l="491">
                  {row.v491}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processing Times */}
      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Processing Times</h2>
            <p className="body">
              Home Affairs&apos; headline processing figure covers skilled permanent visas as a group. In October 2026,
              the median was 9 months. Your own wait could be shorter or longer, because it depends on the size of the
              program, how complete your application is and how quickly your checks come back.
            </p>
            <p className="body">
              Since 19 September 2026, Ministerial Direction 122 has set the order in which 189 applications are
              processed:
            </p>
            <ol className="mini">
              {PRIORITY_STEPS.map((step, i) => (
                <li key={step}>
                  <span className="n">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="body">
              Home Affairs also says it doesn&apos;t always process applications in the order they arrive. What helps most
              is a complete application, lodged with all your documents, and quick replies to any request for more
              information. You can check the latest figures for your visa in the Home Affairs{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times"
                target="_blank"
                rel="noopener noreferrer"
              >
                global visa processing times guide
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Costs */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Costs</h2>
          </div>
          <div className="narrow">
            <p className="body">
              The government charge is set by Home Affairs. These are the visa application charges from 1 July 2026:
            </p>
          </div>

          <div className="dtable plain cols2 pts2" role="table" aria-label="189 visa application charges">
            <div className="dh" role="row">
              <div role="columnheader">Applicant</div>
              <div role="columnheader">Charge</div>
            </div>
            {COST_ROWS.map((row) => (
              <div key={row.applicant} className="dr" role="row">
                <div className="c0" role="rowheader">
                  {row.applicant}
                </div>
                <div className="c1" role="cell" data-l="Charge">
                  {row.charge}
                </div>
              </div>
            ))}
          </div>

          <div className="narrow after-t">
            <p className="body">
              Lodging an EOI doesn&apos;t cost anything. The visa application charge is generally not refunded if your
              application is refused, so it pays to get the application right the first time. Adults in your application
              who don&apos;t have functional English may face an extra charge.
            </p>
            <p className="body">
              The government charge is only part of the picture. Budget for a skills assessment, an English test, health
              examinations, police certificates and any translations. Our professional fees are separate, and we&apos;ll
              go through them with you at your consultation. Before you lodge, confirm the exact amount for your family
              using the{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/visa-pricing-estimator"
                target="_blank"
                rel="noopener noreferrer"
              >
                Home Affairs visa pricing estimator
              </a>
              .
            </p>
            <div className="callout">
              <h3>Want your exact total before you commit?</h3>
              <p>
                <Link className="tlink" href="/book-an-appointment">
                  Book a free consultation
                </Link>{' '}
                and we&apos;ll map out every cost for you and your family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>FAQs About the Skilled Independent Visa Subclass 189</h2>
          </div>
          <Visa189FaqAccordion faqs={VISA_189_FAQS} />
        </div>
      </section>

      {/* Talk to a Registered Migration Agent */}
      <section className="sec dark final">
        <div className="wrap">
          <h2>Talk to a Registered Migration Agent</h2>
          <p className="lead">
            Not sure where you stand? Our MARN registered migration agents will look at your occupation, points and
            English results, tell you plainly whether the 189 is realistic, and map out your next best option if it
            isn&apos;t.
          </p>
        </div>
      </section>

      {/* Why people choose Bansal Immigration */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Why people choose Bansal Immigration</h2>
          </div>
          <div className="grid g3">
            <article className="card why txt us">
              <span className="tile" aria-hidden="true">
                <ShieldCheck className="h-7 w-7" />
              </span>
              <p>
                <strong>Registered, accountable agents.</strong> All our migration agents are registered with the Office
                of the Migration Agents Registration Authority (OMARA). Arun Bansal (MARN 2418466) holds an LLM and has
                10+ years of legal and migration experience. Vipul Goyal (MARN 2418571) and Mamta Puri (MARN 2418481,
                with GSM skilled migration experience) work alongside him.
              </p>
            </article>
            <article className="card why txt us">
              <span className="tile" aria-hidden="true">
                <Award className="h-7 w-7" />
              </span>
              <p>
                <strong>10,000+ successful cases.</strong> We&apos;ve guided thousands of people through skilled,
                student, partner and appeal matters, so we know where applications go wrong.
              </p>
            </article>
            <article className="card why txt us">
              <span className="tile" aria-hidden="true">
                <FileCheck2 className="h-7 w-7" />
              </span>
              <p>
                <strong>Everything under one roof.</strong> Skills assessment, EOI, invitation and visa application,
                handled by one team who knows your file.
              </p>
            </article>
            <article className="card why txt us">
              <span className="tile" aria-hidden="true">
                <Compass className="h-7 w-7" />
              </span>
              <p>
                <strong>A plan B built in.</strong> If the 189 is out of reach, we&apos;ll look at the 190, including
                South Australia state nomination, and the 491 pathway.
              </p>
            </article>
            <article className="card why txt us">
              <span className="tile" aria-hidden="true">
                <Landmark className="h-7 w-7" />
              </span>
              <p>
                <strong>Two Australian offices.</strong> Meet us in Melbourne or Adelaide, or speak to us by phone.
              </p>
            </article>
            <article className="card why txt us">
              <span className="tile" aria-hidden="true">
                <Target className="h-7 w-7" />
              </span>
              <p>
                <strong>Free tools to start.</strong> Try our PR points calculator and occupation finder before you book.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Final CTA & Contact details */}
      <section className="sec dark final cta2">
        <div className="wrap">
          <div className="cta2-info solo2">
            <ul>
              <li>
                <strong>Melbourne:</strong> Level 8/278 Collins St, Melbourne VIC 3000
              </li>
              <li>
                <strong>Adelaide:</strong> Unit 5, 55 Gawler Pl, Adelaide SA 5000
              </li>
              <li>
                <strong>Call:</strong> +61 3 9602 1330
              </li>
              <li>
                <strong>Email:</strong> info@bansalimmigration.com.au
              </li>
            </ul>
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a free consultation
                <ArrowRight className="go h-5 w-5" aria-hidden="true" />
              </Link>
              <a className="btn btn-light" href="tel:+61396021330">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call +61 3 9602 1330
              </a>
            </div>
            <p className="fine">
              This page is general information, current at 30 November 2026, and isn&apos;t migration advice. Rules, fees
              and processing times change, so check the Department of Home Affairs website before you lodge.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
