import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import './migrate-v3.css';
import RichText from '@/components/content/RichText';
import { getContent, plainText } from '@/lib/content';
import { SKILLED_PAGE_REVIEWER, SKILLED_PAGE_UPDATED } from '@/lib/siteConfig';
import { MigrateV3Tracker } from './MigrateV3Tracker';
import { MigrateCallbackForm } from './MigrateCallbackForm';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

/** This hub is a file in content/pages.json, built with the rest of the visa pages. */
export const dynamic = 'force-static';

const PATH = '/migrate-to-australia';
const SITE = 'https://www.bansalimmigration.com.au';

const TITLE = 'Skilled Migration Visas: 189, 190, 491 | Bansal Immigration';
const DESCRIPTION =
  'Compare skilled visas 189, 190 and 491, check your points and plan your route to PR with registered migration agents in Melbourne and Adelaide.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'skilled migration Melbourne',
    'skilled migration agent Melbourne',
    'subclass 189 visa',
    'subclass 190 visa',
    'subclass 491 visa',
    'skilled visa Australia',
    'state nomination Victoria',
    'registered migration agent Adelaide',
  ],
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}${PATH}`,
    type: 'website',
    images: ['/img/team/team-bansal-960.jpg'],
  },
};

/* ---------------- content ---------------- */

const mainVisas = [
  {
    id: 'visa-189',
    name: 'Skilled Independent',
    sub: 'Subclass 189',
    kind: 'Permanent',
    sponsor: 'No sponsor',
    points: '0 extra points',
    where: 'Live and work anywhere in Australia',
    best: 'High-scoring applicants in an in-demand occupation who want to live anywhere in Australia.',
    href: '/migrate-to-australia/skilled-independent-visa-subclass-189',
    link: 'Subclass 189 requirements',
  },
  {
    id: 'visa-190',
    name: 'Skilled Nominated',
    sub: 'Subclass 190',
    kind: 'Permanent',
    sponsor: 'State or territory nominates you',
    points: '5 extra points',
    where: 'Intend to settle in the nominating state',
    best: 'Applicants whose occupation is on a state list and who are happy to settle in that state.',
    href: '/migrate-to-australia/skilled-nominated-visa-subclass-190',
    link: 'Subclass 190 requirements',
  },
  {
    id: 'visa-491',
    name: 'Skilled Work Regional',
    sub: 'Subclass 491',
    kind: 'Provisional, up to 5 years',
    sponsor: 'State, territory or eligible relative',
    points: '15 extra points',
    where: 'Live and work in a designated regional area',
    best: 'Applicants who want a lower-competition route and will live and work in regional Australia.',
    href: '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491',
    link: 'Subclass 491 requirements',
  },
];

const otherPathways = [
  {
    name: 'PR Skilled Regional (191)',
    desc: 'Permanent visa for eligible 491 holders who have lived and worked in a regional area.',
    href: '/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191',
  },
  {
    name: 'Skilled Regional (887)',
    desc: 'Permanent visa for holders of eligible older regional provisional visas.',
    href: '/migrate-to-australia/skilled-regional-visa-subclass-887',
  },
  {
    name: 'Temporary Graduate (485)',
    desc: 'Temporary post-study work visa. It is not points-tested and does not lead to PR on its own.',
    href: '/migrate-to-australia/temporary-graduate-visa-subclass-485',
  },
];

const startHere = [
  {
    situation: 'Your points are high and your occupation is on the national list',
    start: 'Skilled Independent (189)',
    href: '/migrate-to-australia/skilled-independent-visa-subclass-189',
  },
  {
    situation: 'A state lists your occupation and you are happy to settle there',
    start: 'Skilled Nominated (190)',
    href: '/migrate-to-australia/skilled-nominated-visa-subclass-190',
  },
  {
    situation: 'Your points are lower, or you will live and work in a regional area',
    start: 'Skilled Work Regional (491)',
    href: '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491',
  },
  {
    situation: 'You are finishing, or have finished, study in Australia',
    start: 'Temporary Graduate (485)',
    href: '/migrate-to-australia/temporary-graduate-visa-subclass-485',
  },
];

const whoFor = [
  {
    title: 'Graduates studying or working in Australia',
    desc: 'You may hold a Temporary Graduate visa (subclass 485). You can use Australian study points, regional study points and a state nomination.',
    href: '/migrate-to-australia/temporary-graduate-visa-subclass-485',
    link: 'Temporary Graduate visa (485)',
  },
  {
    title: 'Skilled professionals overseas',
    desc: 'You have a degree and several years in fields such as health, engineering, IT, teaching or accounting. You will need a skills assessment before you can be invited.',
    href: '#check-you-are-ready',
    link: 'Check you are ready',
  },
  {
    title: 'Tradespeople',
    desc: 'Electricians, chefs, mechanics, carpenters and plumbers need a trade skills assessment from the assessing authority for your occupation.',
    href: '/occupation-finder',
    link: 'Find your assessing authority',
  },
];

const readiness = [
  {
    title: 'Your occupation',
    desc: 'It must be on the Skilled Occupation List that applies to your visa.',
    href: '/occupation-finder',
    link: 'Use the Occupation Finder',
  },
  {
    title: 'A skills assessment',
    desc: 'The assessing authority for your occupation confirms your qualification and experience.',
    href: '/skill-assessment',
    link: 'How assessments work',
  },
  {
    title: 'An English test',
    desc: 'Competent English is the minimum. Test results expire, so check the dates.',
    href: '/migrate-to-australia/points-for-english-score',
    link: 'English points',
  },
  {
    title: 'Your age',
    desc: 'You must be under 45 when you are invited.',
    href: '/skilled-migration/how-points-are-calculated',
    link: 'Age points',
  },
  {
    title: 'Your points',
    desc: 'You need at least 65 points to lodge an Expression of Interest. Invitations often go to higher scores.',
    href: '/migrate-to-australia/pr-point-calculator',
    link: 'Check my points',
  },
  {
    title: 'An Expression of Interest',
    desc: 'You lodge it in SkillSelect. It is not a visa application.',
    href: '#how-the-pathway-runs',
    link: 'How the pathway runs',
  },
];

const timeline = [
  { title: 'Skills assessment', desc: 'Confirms your occupation.' },
  { title: 'English test', desc: 'Shows your level.' },
  { title: 'Points and EOI', desc: 'You lodge it in SkillSelect.' },
  { title: 'Invitation', desc: 'Issued by the Department or a state.' },
  { title: 'Visa application', desc: 'Lodged after you are invited.' },
  { title: 'Decision', desc: 'Made by the Department.' },
];

const studyPath = [
  { title: 'Study in Australia', desc: 'Complete a course on a student visa.', href: '/study-australia' },
  { title: 'Temporary Graduate (485)', desc: 'Work in Australia after your course.', href: '/migrate-to-australia/temporary-graduate-visa-subclass-485' },
  { title: 'Assessment and EOI', desc: 'Get a skills assessment and lodge an Expression of Interest.', href: '#how-the-pathway-runs' },
  { title: 'Invitation', desc: 'Apply for the 189, 190 or 491.', href: '/migrate-to-australia/skilled-independent-visa-subclass-189' },
  { title: 'PR Skilled Regional (191)', desc: 'If you hold a 491, apply after meeting its requirements.', href: '/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191' },
];

const states = [
  {
    name: 'Victoria',
    desc: '190 Registrations of Interest are open. The 491 is not. Rank yourself with the Victorian Points Test.',
    href: '/migrate-to-australia/victoria-state-nomination',
    link: 'Victoria state nomination',
  },
  {
    name: 'New South Wales',
    desc: 'The 190 is by invitation. New 491 applications are closed this program year.',
    href: '/migrate-to-australia/nsw-state-nomination',
    link: 'New South Wales state nomination',
  },
  {
    name: 'Queensland',
    desc: 'You need a new Registration of Interest for 2026–27, plus a current Expression of Interest.',
    href: '/migrate-to-australia/queensland-state-nomination',
    link: 'Queensland state nomination',
  },
  {
    name: 'Western Australia',
    desc: 'WA invites from SkillSelect. There is no separate Registration of Interest.',
    href: '/migrate-to-australia/western-australia-state-nomination',
    link: 'Western Australia state nomination',
  },
  {
    name: 'South Australia',
    desc: 'Read the graduate, employment and offshore streams Migration SA uses.',
    href: '/south-australia-state-nomination',
    link: 'South Australia state nomination',
  },
  {
    name: 'Tasmania',
    desc: 'A free Registration of Interest is ranked using Gold, Green and Orange attributes.',
    href: '/migrate-to-australia/tasmania-state-nomination',
    link: 'Tasmania state nomination',
  },
  {
    name: 'Australian Capital Territory',
    desc: 'Canberra uses the Canberra Matrix, which is separate from the Home Affairs points test.',
    href: '/migrate-to-australia/act-state-nomination',
    link: 'ACT state nomination',
  },
  {
    name: 'Northern Territory',
    desc: 'Most new applications are closed. A few onshore 491 cases can still apply.',
    href: '/migrate-to-australia/northern-territory-state-nomination',
    link: 'Northern Territory state nomination',
  },
];

const costTypes = [
  { title: 'Skills assessment fee', desc: 'Paid to the assessing authority for your occupation.' },
  { title: 'English test fee', desc: 'Paid to the test provider.' },
  {
    title: 'Visa application charge',
    desc: 'Paid to the Department of Home Affairs. Check the Department’s website for the current figure.',
  },
  {
    title: 'Health checks and police certificates',
    desc: 'Paid to the clinic or the police authority for you and any family on the application.',
  },
  {
    title: 'State nomination, where it applies',
    desc: 'A state may have its own requirements and fees. Check the state’s website.',
  },
  { title: 'Professional fees', desc: 'Our fees are agreed with you in writing before you proceed.' },
];

const notInvited = [
  'SkillSelect ranks Expressions of Interest by points, then by the date you reached that score.',
  'Invitation rounds depend on the number of places for each occupation.',
  'A high score does not guarantee an invitation, and the minimum of 65 points is often not enough in a competitive occupation.',
  'You can improve your position with a better English result, extra eligible points or a state nomination. A registered agent can tell you which is realistic.',
];

const tools = [
  { title: 'PR Points Calculator', href: '/migrate-to-australia/pr-point-calculator' },
  { title: 'Occupation Finder', href: '/occupation-finder' },
  { title: 'Regional Postcode Checker', href: '/postcode-checker' },
  { title: 'How points are calculated', href: '/skilled-migration/how-points-are-calculated' },
  { title: 'How the pathway runs', href: '#how-the-pathway-runs' },
];

const agents = [
  { name: 'Arun Bansal', marn: '2418466', href: '/team/arun-bansal' },
  { name: 'Vipul Goyal', marn: '2418571', href: '/team/vipul-goyal' },
  { name: 'Mamta Puri', marn: '2418481', href: '/team/mamta-puri' },
  { name: 'Shubam Kumar', marn: '2619683', href: '/team/shubam-kumar' },
  { name: 'Celesty Parmar', marn: '2619664', href: '/team/celesty-parmar' },
];

const whyUs = [
  'Your matter is handled by registered migration agents. Each agent’s MARN is on their profile.',
  'We assess your occupation, points and circumstances, then recommend a realistic pathway.',
  'Our fees, Department charges and third-party costs are explained before you proceed.',
  'We keep you updated on requests, deadlines and decisions as they happen.',
];

const tocItems = [
  { href: '#compare', num: '01', label: 'Compare 189, 190 & 491' },
  { href: '#which-visa', num: '02', label: 'Which visa first?' },
  { href: '#is-it-right-for-you', num: '03', label: 'Who it is for' },
  { href: '#check-you-are-ready', num: '04', label: 'Check you are ready' },
  { href: '#how-the-pathway-runs', num: '05', label: 'How the pathway runs' },
  { href: '#from-study-to-pr', num: '06', label: 'Study to PR pathway' },
  { href: '#which-state', num: '07', label: 'States & territories' },
  { href: '#costs', num: '08', label: 'Costs' },
  { href: '#invitations', num: '09', label: 'Invitations & family' },
  { href: '#why-us', num: '10', label: 'Tools & why Bansal' },
  { href: '#faqs', num: '11', label: 'FAQs' },
];

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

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

/* ---------------- page ---------------- */

export default function Page() {
  const c = getContent(PATH);
  if (!c) notFound();

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faqs.map((f) => ({
      '@type': 'Question',
      name: plainText(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plainText(f.a).replace(/\n- /g, ' ') },
    })),
  };

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Skilled migration visa assistance',
    serviceType: 'Skilled migration (subclasses 189, 190 and 491)',
    url: `${SITE}${PATH}`,
    areaServed: [
      { '@type': 'City', name: 'Melbourne' },
      { '@type': 'City', name: 'Adelaide' },
      { '@type': 'Country', name: 'Australia' },
    ],
    provider: {
      '@type': 'LegalService',
      name: 'Bansal Immigration',
      url: SITE,
      telephone: '+61-3-9602-1330',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Skilled visa pathways',
      itemListElement: mainVisas.map((v) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `${v.name} visa (${v.sub})`, url: `${SITE}${v.href}` },
      })),
    },
  };

  return (
    <div className={`migrate-v3 ${inter.className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      {/* Breadcrumb */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Skilled Migration</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="v-hero">
        <div className="v-wrap">
          <p className="v-eyebrow">Skilled migration · Australia</p>
          <h1>
            Skilled Migration to Australia:
            <br />
            Choose Your Visa Pathway
          </h1>
          <p className="v-lead">
            Australia invites skilled people to live and work here permanently. Compare the 189, 190 and 491,
            check your points and see your next step with registered migration agents in Melbourne and Adelaide.
          </p>
          <div className="v-btns">
            <Link className="btn btn-gold" href="/migrate-to-australia/pr-point-calculator">
              Check my points
            </Link>
            <Link className="v-link" href="/occupation-finder">
              Find my occupation <ArrowIcon />
            </Link>
          </div>
          <dl className="v-facts" aria-label="Quick facts">
            <div>
              <dt>Subclass 189</dt>
              <dd>
                <b>Permanent</b>
                <small>No sponsor · 0 extra points</small>
              </dd>
            </div>
            <div>
              <dt>Subclass 190</dt>
              <dd>
                <b>Permanent</b>
                <small>State nomination · +5 points</small>
              </dd>
            </div>
            <div>
              <dt>Subclass 491</dt>
              <dd>
                <b>Up to 5 years</b>
                <small>Regional · +15 points</small>
              </dd>
            </div>
            <div>
              <dt>Minimum points</dt>
              <dd>
                <b>65 points</b>
                <small>SkillSelect EOI threshold</small>
              </dd>
            </div>
          </dl>
          <p className="v-meta">
            Last updated <time dateTime={SKILLED_PAGE_UPDATED}>{formatDate(SKILLED_PAGE_UPDATED)}</time>.
            {SKILLED_PAGE_REVIEWER ? ` Reviewed by ${SKILLED_PAGE_REVIEWER}.` : ''} Figures come from the{' '}
            <a
              href="https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect"
              target="_blank"
              rel="noopener noreferrer"
            >
              Department of Home Affairs
            </a>{' '}
            and are checked on the dates shown.
          </p>
        </div>
      </section>

      {/* 3-Column Content Layout */}
      <div className="v-layout v-wrap">
        <nav className="v-toc" aria-label="On this page">
          <details open>
            <summary>On this page</summary>
            <ol>
              {tocItems.map((item) => (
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
          {/* 01 COMPARE */}
          <section className="s" id="compare">
            <header className="s-h">
              <span className="s-n">01</span>
              <h2>Compare the Three Main Skilled Visas</h2>
            </header>
            <p>
              All three are points-tested. They differ in who sponsors you, how many extra points you get and
              where you live.
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Visa</th>
                    <th>Type</th>
                    <th>Sponsor</th>
                    <th>Extra points</th>
                    <th>Where you live</th>
                  </tr>
                </thead>
                <tbody>
                  {mainVisas.map((v) => (
                    <tr key={v.id} id={v.id}>
                      <td>
                        <b>{v.sub}</b> — {v.name}
                        <br />
                        <Link href={v.href}>{v.link}</Link>
                      </td>
                      <td data-l="Type">{v.kind}</td>
                      <td data-l="Sponsor">{v.sponsor}</td>
                      <td data-l="Extra points">
                        <b>{v.points}</b>
                      </td>
                      <td data-l="Where you live">{v.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="s-sub">Other skilled pathways</h3>
            <div className="c-rows">
              {otherPathways.map((p) => (
                <div key={p.href}>
                  <h3>
                    <Link href={p.href}>{p.name}</Link>
                  </h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 02 WHICH VISA FIRST */}
          <section className="s" id="which-visa">
            <header className="s-h">
              <span className="s-n">02</span>
              <h2>Which Visa Should You Look At First?</h2>
            </header>
            <p>Find the line that sounds most like you. It is a starting point, not advice.</p>
            <div className="c-rows">
              {startHere.map((r) => (
                <div key={r.start}>
                  <h3>
                    <Link href={r.href}>{r.start}</Link>
                  </h3>
                  <p>{r.situation}</p>
                </div>
              ))}
            </div>
            <p className="c-info">
              <strong>Still unsure?</strong>{' '}
              <Link href="/#pathways">Browse visa pathways on the home page</Link> or{' '}
              <Link href="/book-an-appointment">book a consultation</Link>.
            </p>
          </section>

          {/* 03 WHO IT IS FOR */}
          <section className="s" id="is-it-right-for-you">
            <header className="s-h">
              <span className="s-n">03</span>
              <h2>Is Skilled Migration Right for You?</h2>
            </header>
            <p>
              It suits you if you have a qualification and work experience in an occupation Australia needs.
              Most people fall into one of three groups.
            </p>
            <ul className="c-check">
              {whoFor.map((w) => (
                <li key={w.title}>
                  <strong>{w.title}.</strong> {w.desc}{' '}
                  <Link href={w.href}>{w.link}</Link>
                </li>
              ))}
            </ul>
          </section>

          {/* 04 CHECK YOU ARE READY */}
          <section className="s" id="check-you-are-ready">
            <header className="s-h">
              <span className="s-n">04</span>
              <h2>Check You Are Ready</h2>
            </header>
            <p>Six things decide whether you can lodge an Expression of Interest. Work through them in this order.</p>
            <ol className="c-steps">
              {readiness.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>
                    {r.desc} <Link href={r.href}>{r.link}</Link>
                  </p>
                </li>
              ))}
            </ol>
            <p className="c-note">
              Minimum of 65 points: Department of Home Affairs, checked 12 November 2026. Tools give an estimate
              only. A registered agent can confirm your result.
            </p>
          </section>

          {/* 05 HOW THE PATHWAY RUNS */}
          <section className="s" id="how-the-pathway-runs">
            <header className="s-h">
              <span className="s-n">05</span>
              <h2>How the Pathway Runs</h2>
            </header>
            <p>
              Six stages, in order. How long each takes depends on the assessing authority, invitation rounds
              and Department processing, so we do not promise times.
            </p>
            <ol className="c-road">
              {timeline.map((t) => (
                <li key={t.title}>
                  <span>
                    <strong>{t.title}:</strong> {t.desc}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* 06 FROM STUDY TO PR */}
          <section className="s" id="from-study-to-pr">
            <header className="s-h">
              <span className="s-n">06</span>
              <h2>From Study to Permanent Residency</h2>
            </header>
            <p>
              Many people reach PR through study in Australia first. A 485 does not lead to PR on its own. It
              gives you time and work experience to build points.
            </p>
            <ol className="c-steps">
              {studyPath.map((s) => (
                <li key={s.title}>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 07 WHICH STATE OR TERRITORY */}
          <section className="s" id="which-state">
            <header className="s-h">
              <span className="s-n">07</span>
              <h2>Which State or Territory?</h2>
            </header>
            <p>
              For the 190 and 491, a state or territory nominates you. Each publishes its own occupation list
              and requirements, and they can differ from the national list.
            </p>
            <div className="c-rows">
              {states.map((s) => (
                <div key={s.name}>
                  <h3>
                    <Link href={s.href}>{s.name}</Link>
                  </h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
            <p className="c-note">
              State rules change. Check the state’s website, use the{' '}
              <Link href="/postcode-checker">Postcode Checker</Link> for regional areas, or{' '}
              <Link href="/book-an-appointment">ask an adviser</Link>.
            </p>
          </section>

          {/* 08 COSTS */}
          <section className="s" id="costs">
            <header className="s-h">
              <span className="s-n">08</span>
              <h2>What Skilled Migration Can Cost</h2>
            </header>
            <p>
              Costs come from several places. We list the types here and not the amounts, because government
              figures change. Each visa page tells you where to check the current charge.
            </p>
            <div className="c-rows">
              {costTypes.map((t) => (
                <div key={t.title}>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 09 INVITATIONS & FAMILY */}
          <section className="s" id="invitations">
            <header className="s-h">
              <span className="s-n">09</span>
              <h2>Not Invited Yet &amp; Including Family</h2>
            </header>
            <p>If you have lodged an Expression of Interest and haven&apos;t been invited yet, here is why:</p>
            <ul className="c-dots">
              {notInvited.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="c-pair">
              <div>
                <h3>Your partner and children</h3>
                <p>
                  Usually you can include them as secondary applicants. Your partner may also add points if
                  they meet the criteria. Everyone on the application must meet health and character
                  requirements.
                </p>
              </div>
              <div>
                <h3>Partner applying separately?</h3>
                <p>
                  If your partner will apply in their own right, read about{' '}
                  <Link href="/family-visa">partner and family visas</Link>.
                </p>
              </div>
            </div>
          </section>

          {/* 10 TOOLS & WHY BANSAL */}
          <section className="s" id="why-us">
            <header className="s-h">
              <span className="s-n">10</span>
              <h2>Guides, Tools &amp; Why Bansal Immigration</h2>
            </header>
            <p>Get a quick answer before you book, or work with our registered migration agents.</p>
            <ul className="c-check c-2">
              {whyUs.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <h3 className="s-sub">Guides and tools</h3>
            <ul className="c-rel">
              {tools.map((t) => (
                <li key={t.title}>
                  <Link href={t.href}>
                    {t.title}
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="s-sub">Your registered migration agents</h3>
            <div className="c-rows">
              {agents.map((a) => (
                <div key={a.name}>
                  <h3>
                    <Link href={a.href}>{a.name}</Link>
                  </h3>
                  <p>MARN {a.marn} — Appointments in Melbourne and Adelaide, or by phone or video.</p>
                </div>
              ))}
            </div>
          </section>

          {/* 11 FAQs */}
          <section className="s" id="faqs">
            <header className="s-h">
              <span className="s-n">11</span>
              <h2>Skilled Migration FAQs</h2>
            </header>
            <div className="c-faq">
              {c.faqs.map((f, idx) => (
                <details key={idx}>
                  <summary>{plainText(f.q)}</summary>
                  <div className="c-faq-body">
                    {f.a.split('\n').map((line, i) => (
                      <p key={i}>
                        <RichText text={line.startsWith('- ') ? line.slice(2) : line} />
                      </p>
                    ))}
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
                <Link href="/migrate-to-australia/skilled-independent-visa-subclass-189">
                  Skilled Independent (subclass 189)
                  <ArrowIcon />
                </Link>
              </li>
              <li>
                <Link href="/migrate-to-australia/skilled-nominated-visa-subclass-190">
                  Skilled Nominated (subclass 190)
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
            <h3>Not sure which visa fits?</h3>
            <p>
              Our registered migration agents can check your occupation, points score and state nomination
              options.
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
      <MigrateCallbackForm />
    </div>
  );
}
