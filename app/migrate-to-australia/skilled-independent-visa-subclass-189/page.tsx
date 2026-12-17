import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import '../migrate-v3.css';
import { MigrateV3Tracker } from '../MigrateV3Tracker';
import { MigrateCallbackForm } from '../MigrateCallbackForm';
import type { Visa189FaqItem } from './Visa189FaqAccordion';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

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
    q: "What if I turn 45 while I'm waiting?",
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

const TOC_ITEMS = [
  { href: '#overview', num: '01', label: 'Overview & recent changes' },
  { href: '#eligibility', num: '02', label: 'Eligibility' },
  { href: '#points-test', num: '03', label: 'Points test' },
  { href: '#worked-example', num: '04', label: 'Worked example & pool' },
  { href: '#english', num: '05', label: 'English requirement' },
  { href: '#why-189', num: '06', label: 'Why choose the 189' },
  { href: '#roadmap', num: '07', label: 'Your roadmap' },
  { href: '#documents', num: '08', label: 'Mistakes & documents' },
  { href: '#pathways', num: '09', label: 'Duration & citizenship' },
  { href: '#processing', num: '10', label: 'Processing times' },
  { href: '#costs', num: '11', label: 'Costs' },
  { href: '#faqs', num: '12', label: 'Why Bansal & FAQs' },
];

function ArrowIcon() {
  return (
    <span className="i" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

export default function SkilledIndependentVisa189Page() {
  return (
    <div className={`migrate-v3 ${inter.className}`}>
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

      {/* Hero */}
      <section className="v-hero">
        <div className="v-wrap">
          <p className="v-eyebrow">Skilled migration visa · Australia</p>
          <h1>
            Skilled Independent Visa
            <br />
            (Subclass 189)
          </h1>
          <p className="v-lead">
            The Skilled Independent Visa Subclass 189 gives skilled workers permanent residence in Australia
            without needing an employer, a state or a family member to sponsor them. If you&apos;re granted
            one, you can live, work and study anywhere in the country, bring your partner and children, and
            later apply for citizenship.
          </p>
          <div className="v-btns">
            <Link className="btn btn-gold" href="/book-an-appointment">
              Book a Consultation
            </Link>
            <a className="v-link" href="#eligibility">
              Check eligibility <ArrowIcon />
            </a>
          </div>
          <dl className="v-facts" aria-label="Quick facts">
            <div>
              <dt>Visa type</dt>
              <dd>
                <b>Permanent</b>
                <small>No sponsor or nomination</small>
              </dd>
            </div>
            <div>
              <dt>Minimum points</dt>
              <dd>
                <b>65 points</b>
                <small>SkillSelect EOI threshold</small>
              </dd>
            </div>
            <div>
              <dt>Visa fee from</dt>
              <dd>
                <b>AUD $6,135</b>
                <small>Main applicant (1 July 2026)</small>
              </dd>
            </div>
            <div>
              <dt>Processing median</dt>
              <dd>
                <b>9 months</b>
                <small>Skilled permanent (Oct 2026)</small>
              </dd>
            </div>
          </dl>
          <p className="v-meta">
            This page is general information, current at 30 November 2026, and isn&apos;t migration advice.
            Rules, fees and processing times change, so check the{' '}
            <a
              href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189"
              target="_blank"
              rel="noopener noreferrer"
            >
              Department of Home Affairs
            </a>{' '}
            website before you lodge.
          </p>
        </div>
      </section>

      {/* 3-Column Content Layout */}
      <div className="v-layout v-wrap">
        <nav className="v-toc" aria-label="On this page">
          <details open>
            <summary>On this page</summary>
            <ol>
              {TOC_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span>{item.num}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        </nav>

        <article className="v-art">
          {/* 01 OVERVIEW & RECENT CHANGES */}
          <section className="s" id="overview">
            <header className="s-h">
              <span className="s-n">01</span>
              <h2>How the 189 Visa Works &amp; What&apos;s Changed Recently</h2>
            </header>
            <p className="c-info">
              There&apos;s a catch, though. You can&apos;t simply apply for it. You first lodge an Expression
              of Interest (EOI) in SkillSelect, and Home Affairs then invites the highest-ranked people in
              each invitation round. A big part of our job is making sure your EOI is accurate and as strong
              as it can be before that invitation lands.
            </p>
            <p>
              This page covers the points-tested stream, which is how most people apply. There&apos;s also a
              Hong Kong stream for eligible Hong Kong SAR and British National (Overseas) passport holders.
              It follows different rules, so speak to us if that&apos;s you.
            </p>
            <h3 className="s-sub">What&apos;s changed recently</h3>
            <div className="c-rows">
              <div>
                <h3>SkillSelect has moved to ImmiAccount.</h3>
                <p>
                  From 28 November 2026 you need an ImmiAccount to submit or manage an EOI. Submitted EOIs
                  stay valid and can be imported. Drafts that weren&apos;t submitted couldn&apos;t be carried
                  across, so those have to be started again.
                </p>
              </div>
              <div>
                <h3>There are more places this year.</h3>
                <p>
                  The 2026-27 planning level for Skilled Independent visas is 21,090, up from 16,900. That
                  figure covers main and secondary applicants.
                </p>
              </div>
              <div>
                <h3>Government fees went up.</h3>
                <p>The main applicant charge rose to AUD $6,135 on 1 July 2026.</p>
              </div>
              <div>
                <h3>A points test reform is coming.</h3>
                <p>
                  The 2026-27 Federal Budget said the government will reform the permanent migration points
                  test to favour better educated, higher skilled and younger migrants. At the time of
                  writing, no new point values or start date have been published, so the table below still
                  applies.
                </p>
              </div>
            </div>
          </section>

          {/* 02 ELIGIBILITY */}
          <section className="s" id="eligibility">
            <header className="s-h">
              <span className="s-n">02</span>
              <h2>189 Visa Eligibility: Do You Have What It Takes?</h2>
            </header>
            <p>
              To be invited and then granted the visa, you need to tick every box below. Most of them are
              checked on the day you&apos;re invited, not the day you apply. That&apos;s why we like people to
              start early.
            </p>
            <ul className="c-check">
              {ELIGIBILITY_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 03 POINTS TEST */}
          <section className="s" id="points-test">
            <header className="s-h">
              <span className="s-n">03</span>
              <h2>How the 189 Visa Points Test Works</h2>
            </header>
            <p>
              Your points are counted on the day you&apos;re invited, so your age, English result and work
              history all need to be right at that moment. Birthdays matter. Turn 33 while you&apos;re
              waiting in the pool and your age points drop from 30 to 25.
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th>What you need</th>
                    <th>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {POINTS_GROUPS.flatMap((group) =>
                    group.rows.map((row, idx) => (
                      <tr key={`${group.factor}-${row.need}`}>
                        <td>{idx === 0 ? <b>{group.factor}</b> : group.factor}</td>
                        <td data-l="What you need">{row.need}</td>
                        <td data-l="Points">
                          <b>{row.points}</b>
                        </td>
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            </div>
            <h3 className="s-sub">A few rules catch people out</h3>
            <ul className="c-check">
              {POINTS_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
            <p>
              Want a quick estimate? Try our{' '}
              <Link href="/migrate-to-australia/pr-point-calculator">PR points calculator</Link>, then let us
              check which points you can actually prove.
            </p>
          </section>

          {/* 04 WORKED EXAMPLE & POOL */}
          <section className="s" id="worked-example">
            <header className="s-h">
              <span className="s-n">04</span>
              <h2>Points in Practice &amp; How Invitations Work</h2>
            </header>
            <p>
              Here&apos;s how the table plays out for a made-up applicant. Aanya is 31, single, has a
              bachelor&apos;s degree, scored 7 in every part of IELTS and has six years of skilled work
              experience outside Australia.
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th>Points</th>
                  </tr>
                </thead>
                <tbody>
                  {WORKED_EXAMPLE_ROWS.map((row) => (
                    <tr key={row.factor}>
                      <td>{row.factor === 'Total' ? <b>{row.factor}</b> : row.factor}</td>
                      <td data-l="Points">
                        <b>{row.points}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              That clears the 65-point minimum, but if her occupation is being invited at 80 or more,
              she&apos;s still waiting. Retaking her English test and reaching Superior (IELTS 8 in each
              part) adds another 10 points and takes her to 85. This example is for illustration only and
              doesn&apos;t predict any invitation.
            </p>

            <h3 className="s-sub">65 points gets you into the pool, not an invitation</h3>
            <p>
              Here&apos;s the part many websites skip. Sixty-five points is the minimum to lodge an EOI, but
              it&apos;s rarely enough on its own. Home Affairs ranks EOIs by points within each occupation. If
              two people have the same score, the one who reached it first goes ahead. Each occupation also
              has a ceiling on how many invitations it can receive in a program year.
            </p>
            <p>
              The 15 October 2026 round was the first of the 2026-27 program year, and it issued 20,000
              invitations. The lowest score invited depended heavily on the occupation. Many trades, along
              with some professions such as solicitors and economists, were invited at 65 points. Others
              needed far more: 80 for roles such as engineering managers and secondary school teachers, and up
              to 100 for ICT security specialists. Rounds run periodically rather than on a fixed calendar,
              and at the time of writing the next one hadn&apos;t been announced.
            </p>
            <p>
              So what can you do while you wait? Lift your English result. Add a Professional Year or a
              credentialled community language. Claim partner points if your partner qualifies. Or look at
              whether a state nominated visa gives you a better shot. We&apos;ll go through your points with
              you and tell you honestly where you stand.
            </p>
            <p className="c-note">
              <strong>Not sure where your points and occupation really stand?</strong>{' '}
              <Link href="/book-an-appointment">Book a free consultation</Link> and we&apos;ll tell you
              honestly, before you spend a dollar on a test or an assessment.
            </p>
          </section>

          {/* 05 ENGLISH REQUIREMENT */}
          <section className="s" id="english">
            <header className="s-h">
              <span className="s-n">05</span>
              <h2>English Language Requirement</h2>
            </header>
            <p>
              Competent English is the minimum for the 189 visa, and it earns no points. Proficient English
              adds 10 points and Superior English adds 20. For IELTS, that means 7 in each part for
              Proficient and 8 in each part for Superior. Other tests have their own score tables on the Home
              Affairs website.
            </p>
            <p>
              These are the Competent English scores for tests taken on or after 7 August 2025. You need the
              score in every component.
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Test</th>
                    <th>Listening</th>
                    <th>Reading</th>
                    <th>Writing</th>
                    <th>Speaking</th>
                  </tr>
                </thead>
                <tbody>
                  {ENGLISH_SCORES.map((row) => (
                    <tr key={row.test}>
                      <td>
                        <b>{row.test}</b>
                      </td>
                      <td data-l="Listening">{row.l}</td>
                      <td data-l="Reading">{row.r}</td>
                      <td data-l="Writing">{row.w}</td>
                      <td data-l="Speaking">{row.s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="s-sub">A few things to watch</h3>
            <ul className="c-check">
              {ENGLISH_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          {/* 06 WHY CHOOSE THIS PATH */}
          <section className="s" id="why-189">
            <header className="s-h">
              <span className="s-n">06</span>
              <h2>Why Choose This Path?</h2>
            </header>
            <p>Most skilled visas come with strings attached. The 189 has fewer of them.</p>
            <ul className="c-check c-2">
              <li>
                <strong>No sponsor or nomination.</strong> You don&apos;t need an employer, a state or a
                relative to back you.
              </li>
              <li>
                <strong>Live and work anywhere in Australia.</strong> Unlike the 190 and 491, there&apos;s no
                state or regional commitment.
              </li>
              <li>
                <strong>Change jobs and cities freely.</strong> Your visa isn&apos;t tied to one employer.
              </li>
              <li>
                <strong>Bring your family.</strong> Your partner and dependent children can be included in
                your application.
              </li>
              <li>
                <strong>Medicare and education.</strong> You can enrol in Medicare and study at Australian
                institutions.
              </li>
              <li>
                <strong>Sponsor eligible relatives.</strong> Once you&apos;re a permanent resident, you may be
                able to sponsor family members for their own visas.
              </li>
              <li>
                <strong>A clear road to citizenship.</strong> More on that below.
              </li>
            </ul>
          </section>

          {/* 07 ROADMAP */}
          <section className="s" id="roadmap">
            <header className="s-h">
              <span className="s-n">07</span>
              <h2>Your Roadmap to Success</h2>
            </header>
            <p>The process looks long on paper, but it breaks down into eight steps.</p>
            <ol className="c-road">
              <li>
                <span>
                  <strong>Check your eligibility.</strong> Confirm your occupation is on the relevant skilled
                  occupation list, count your points and make sure you&apos;ll be under 45 on invitation day.
                  Our <Link href="/migrate-to-australia/pr-point-calculator">PR points calculator</Link> and{' '}
                  <Link href="/occupation-finder">occupation finder</Link> are good places to start.
                </span>
              </li>
              <li>
                <span>
                  <strong>Get a positive skills assessment.</strong> Each occupation has its own assessing
                  authority, and it decides whether your qualifications and work history meet the standard. It
                  can take a while, so don&apos;t leave it late. We can help with{' '}
                  <Link href="/skill-assessment">skills assessments</Link>.
                </span>
              </li>
              <li>
                <span>
                  <strong>Sit your English test.</strong> Competent English is the minimum. Aim as high as you
                  can, because Proficient and Superior results add points.
                </span>
              </li>
              <li>
                <span>
                  <strong>Lodge your EOI.</strong> Submit it through SkillSelect in ImmiAccount. It&apos;s
                  free, it stays in the pool for up to two years, and you should update it whenever your
                  circumstances change.
                </span>
              </li>
              <li>
                <span>
                  <strong>Wait for an invitation.</strong> Rounds don&apos;t follow a set calendar. Use the
                  time to gather your documents.
                </span>
              </li>
              <li>
                <span>
                  <strong>Lodge your visa application within 60 days.</strong> The deadline is fixed and
                  can&apos;t be extended. Your application has to back up every claim you made in your EOI.
                </span>
              </li>
              <li>
                <span>
                  <strong>Complete health checks and police certificates.</strong> You&apos;ll need a police
                  certificate from every country where you&apos;ve lived for 12 months or more in the last 10
                  years since turning 16. You and your family will also need health examinations.
                </span>
              </li>
              <li>
                <span>
                  <strong>Wait for your decision.</strong> Tell Home Affairs quickly if anything changes, such
                  as a new address, a new baby or a change in your relationship.
                </span>
              </li>
            </ol>
          </section>

          {/* 08 MISTAKES & DOCUMENTS */}
          <section className="s" id="documents">
            <header className="s-h">
              <span className="s-n">08</span>
              <h2>Seven Mistakes &amp; Your Document Checklist</h2>
            </header>
            <p>Seven mistakes that cost 189 applicants time and money:</p>
            <ul className="c-check c-2 c-x">
              {MISTAKES.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> {item.desc}
                </li>
              ))}
            </ul>

            <h3 className="s-sub">Your document checklist</h3>
            <p>Your exact list depends on the points you claim, but most applicants need:</p>
            <ul className="c-check">
              {DOCUMENT_CHECKLIST.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
            <p className="c-info">
              <strong>Not sure what you&apos;ll need?</strong>{' '}
              <Link href="/book-an-appointment">Book a free consultation</Link> and we&apos;ll build your
              list with you.
            </p>
          </section>

          {/* 09 DURATION, CITIZENSHIP & COMPARISON */}
          <section className="s" id="pathways">
            <header className="s-h">
              <span className="s-n">09</span>
              <h2>Visa Duration, Citizenship &amp; Other Pathways</h2>
            </header>
            <p>
              The 189 is a permanent visa. It starts on the day it&apos;s granted and lets you stay in
              Australia indefinitely. It comes with a travel facility that lets you leave and re-enter
              Australia as often as you like for five years from the grant date. After that, you&apos;ll need
              a Resident Return visa or Australian citizenship to keep travelling in and out as a permanent
              resident. If you&apos;re granted the visa while you&apos;re outside Australia, check your grant
              letter for any date by which you must first enter.
            </p>

            <h3 className="s-sub">From the 189 to Australian citizenship</h3>
            <p>Most 189 holders eventually apply for citizenship. To be eligible, you&apos;ll generally need to have:</p>
            <ul className="c-check">
              <li>
                lived in Australia on a valid visa for four years immediately before you apply, including the
                last 12 months as a permanent resident
              </li>
              <li>
                been absent for no more than 12 months in those four years, and no more than 90 days in the 12
                months before you apply
              </li>
              <li>met the character requirements and passed the citizenship test</li>
            </ul>
            <p>
              Time on your earlier visas counts toward the four years, so the clock may already be ticking.
              Our <Link href="/citizenship">citizenship team</Link> can check your dates.
            </p>
            <p className="c-note">
              <strong>What if the 189 isn&apos;t the right fit?</strong> If your points are short, a nominated
              visa might be. The{' '}
              <Link href="/migrate-to-australia/skilled-nominated-visa-subclass-190">
                Skilled Nominated Visa Subclass 190
              </Link>{' '}
              adds 5 points for state or territory nomination. The Skilled Work Regional (Provisional) visa
              Subclass 491 adds 15 points for nomination or eligible family sponsorship, and can lead to the{' '}
              <Link href="/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191">
                Permanent Residence (Skilled Regional) Visa Subclass 191
              </Link>
              . You can express interest in more than one visa in the same EOI.
            </p>

            <h3 className="s-sub">189 vs 190 vs 491 comparison</h3>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>189</th>
                    <th>190</th>
                    <th>491</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td>
                        <b>{row.label}</b>
                      </td>
                      <td data-l="189">{row.v189}</td>
                      <td data-l="190">{row.v190}</td>
                      <td data-l="491">{row.v491}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10 PROCESSING TIMES */}
          <section className="s" id="processing">
            <header className="s-h">
              <span className="s-n">10</span>
              <h2>Processing Times</h2>
            </header>
            <p>
              Home Affairs&apos; headline processing figure covers skilled permanent visas as a group. In
              October 2026, the median was 9 months. Your own wait could be shorter or longer, because it
              depends on the size of the program, how complete your application is and how quickly your
              checks come back.
            </p>
            <p>
              Since 19 September 2026, Ministerial Direction 122 has set the order in which 189 applications
              are processed:
            </p>
            <ol className="c-steps">
              {PRIORITY_STEPS.map((step) => (
                <li key={step}>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <p>
              Home Affairs also says it doesn&apos;t always process applications in the order they arrive. What
              helps most is a complete application, lodged with all your documents, and quick replies to any
              request for more information. You can check the latest figures for your visa in the Home Affairs{' '}
              <a
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times"
                target="_blank"
                rel="noopener noreferrer"
              >
                global visa processing times guide
              </a>
              .
            </p>
          </section>

          {/* 11 COSTS */}
          <section className="s" id="costs">
            <header className="s-h">
              <span className="s-n">11</span>
              <h2>Costs</h2>
            </header>
            <p>
              The government charge is set by Home Affairs. These are the visa application charges from 1 July
              2026:
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Applicant</th>
                    <th>Charge</th>
                  </tr>
                </thead>
                <tbody>
                  {COST_ROWS.map((row) => (
                    <tr key={row.applicant}>
                      <td>{row.applicant}</td>
                      <td data-l="Charge">
                        <b>{row.charge}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Lodging an EOI doesn&apos;t cost anything. The visa application charge is generally not refunded
              if your application is refused, so it pays to get the application right the first time. Adults
              in your application who don&apos;t have functional English may face an extra charge.
            </p>
            <p>
              The government charge is only part of the picture. Budget for a skills assessment, an English
              test, health examinations, police certificates and any translations. Our professional fees are
              separate, and we&apos;ll go through them with you at your consultation. Before you lodge,
              confirm the exact amount for your family using the{' '}
              <a
                href="https://immi.homeaffairs.gov.au/visas/visa-pricing-estimator"
                target="_blank"
                rel="noopener noreferrer"
              >
                Home Affairs visa pricing estimator
              </a>
              .
            </p>
            <p className="c-note">
              <strong>Want your exact total before you commit?</strong>{' '}
              <Link href="/book-an-appointment">Book a free consultation</Link> and we&apos;ll map out every
              cost for you and your family.
            </p>
          </section>

          {/* 12 WHY BANSAL & FAQs */}
          <section className="s" id="faqs">
            <header className="s-h">
              <span className="s-n">12</span>
              <h2>Why Bansal Immigration &amp; 189 Visa FAQs</h2>
            </header>
            <p>
              Not sure where you stand? Our MARN registered migration agents will look at your occupation,
              points and English results, tell you plainly whether the 189 is realistic, and map out your
              next best option if it isn&apos;t.
            </p>
            <ul className="c-check c-2">
              <li>
                <strong>Registered, accountable agents.</strong> All our migration agents are registered with
                the Office of the Migration Agents Registration Authority (OMARA). Arun Bansal (MARN 2418466)
                holds an LLM and has 10+ years of legal and migration experience. Vipul Goyal (MARN 2418571)
                and Mamta Puri (MARN 2418481, with GSM skilled migration experience) work alongside him.
              </li>
              <li>
                <strong>10,000+ successful cases.</strong> We&apos;ve guided thousands of people through
                skilled, student, partner and appeal matters, so we know where applications go wrong.
              </li>
              <li>
                <strong>Everything under one roof.</strong> Skills assessment, EOI, invitation and visa
                application, handled by one team who knows your file.
              </li>
              <li>
                <strong>A plan B built in.</strong> If the 189 is out of reach, we&apos;ll look at the 190,
                including South Australia state nomination, and the 491 pathway.
              </li>
              <li>
                <strong>Two Australian offices.</strong> Meet us in Melbourne (Level 8/278 Collins St,
                Melbourne VIC 3000) or Adelaide (Unit 5, 55 Gawler Pl, Adelaide SA 5000), or speak to us by
                phone.
              </li>
              <li>
                <strong>Free tools to start.</strong> Try our{' '}
                <Link href="/migrate-to-australia/pr-point-calculator">PR points calculator</Link> and{' '}
                <Link href="/occupation-finder">occupation finder</Link> before you book.
              </li>
            </ul>

            <h3 className="s-sub">FAQs About the Skilled Independent Visa Subclass 189</h3>
            <div className="c-faq">
              {VISA_189_FAQS.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <div className="c-faq-body">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Related visa guides */}
          <section className="s s-rel">
            <h3 className="s-sub">Related visa guides</h3>
            <ul className="c-rel">
              <li>
                <Link href="/migrate-to-australia/skilled-nominated-visa-subclass-190">
                  Skilled Nominated (subclass 190)
                  <ArrowIcon />
                </Link>
              </li>
              <li>
                <Link href="/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491">
                  Skilled Work Regional (subclass 491)
                  <ArrowIcon />
                </Link>
              </li>
              <li>
                <Link href="/book-an-appointment">
                  Book a consultation
                  <ArrowIcon />
                </Link>
              </li>
            </ul>
          </section>
        </article>

        {/* Right Sticky Sidebar */}
        <aside className="v-side" aria-label="Book a consultation">
          <div className="v-card">
            <p className="v-card-k">Speak to an expert</p>
            <h3>Talk to a Registered Migration Agent</h3>
            <p>
              Our MARN registered migration agents will look at your occupation, points and English results,
              and tell you plainly whether the 189 is realistic.
            </p>
            <Link className="btn btn-gold" href="/book-an-appointment">
              Book a Consultation
            </Link>
            <a className="v-call" href="tel:+61396021330">
              or call +61 3 9602 1330
            </a>
          </div>
        </aside>
      </div>

      <MigrateV3Tracker />
      <MigrateCallbackForm
        subject="Callback Request: Skilled Independent Visa (Subclass 189)"
        message="Callback requested from Skilled Independent Visa Subclass 189 page."
        formSource="visa_189_callback"
      />
    </div>
  );
}
