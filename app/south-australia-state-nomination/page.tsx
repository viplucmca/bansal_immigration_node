import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import '../migrate-to-australia/migrate-v3.css';
import JsonLd from '@/components/seo/JsonLd';
import { buildToolPageSchema } from '@/lib/seo/toolPageSchema';
import { MigrateV3Tracker } from '../migrate-to-australia/MigrateV3Tracker';
import { MigrateCallbackForm } from '../migrate-to-australia/MigrateCallbackForm';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'South Australia Nomination (190, 491)',
  description:
    'Guide to South Australian state nomination for the 190 and 491 visas: streams, requirements and steps. Advice from migration agents in Adelaide.',
  keywords: [
    'South Australia state nomination',
    'Migration SA nomination',
    'South Australia 190 visa',
    'South Australia 491 visa',
    'SA graduate nomination stream',
    'South Australia skilled employment stream',
    'Adelaide migration agent',
  ],
  alternates: {
    canonical: 'https://www.bansalimmigration.com.au/south-australia-state-nomination',
  },
};

const SUITS = [
  'You study or work in South Australia now.',
  'You have a positive skills assessment in an occupation South Australia nominates.',
  'You are willing to live and work in South Australia after nomination.',
  'You can lodge an EOI in SkillSelect.',
  'Your points are enough to be competitive.',
];

const SA_STREAMS = [
  {
    title: 'South Australian Graduates',
    desc: 'For international graduates of a South Australian higher education or VET provider.',
    requirements: [
      'Completed an eligible qualification in SA at a CRICOS-registered provider (minimum 46 CRICOS weeks).',
      'Lived in SA for at least one year during study.',
      'Working in the nominated or a closely related occupation in SA.',
      'Concessions may be available for high-performing graduates.',
    ],
    suitableFor: 'Students currently or recently studying in Adelaide or regional SA.',
  },
  {
    title: 'Skilled Employment in South Australia',
    desc: 'For temporary visa holders (such as 482, 485 or 408) who live and work in SA.',
    requirements: [
      'At least six months of skilled work in SA (three months for regional SA).',
      'At least 30 hours a week (or 60 hours a fortnight).',
      'A valid skills assessment in an eligible occupation.',
      'Evidence of ongoing employment in SA.',
    ],
    suitableFor: 'Onshore visa holders with full-time professional experience in SA.',
  },
  {
    title: 'Outer Regional South Australia',
    desc: 'For skilled workers living and working outside Greater Adelaide.',
    requirements: [
      'Living and working in designated outer regional SA for at least six months.',
      'At least 30 hours a week in a skilled occupation at ANZSCO skill levels 1 to 4.',
      'Concessions on English, skills assessment or work duration may apply.',
      'The employer must have operated in regional SA for at least 12 months.',
    ],
    suitableFor: 'Workers in areas such as the Barossa, Limestone Coast, Eyre Peninsula and Riverland.',
  },
  {
    title: 'Offshore Skilled Stream',
    desc: 'For overseas applicants who register interest in moving to South Australia.',
    requirements: [
      'Substantial overseas experience in an occupation on the SA skilled list.',
      'Proficient or superior English.',
      'An Expression of Interest in SkillSelect that selects South Australia.',
      'An invitation from Migration SA.',
    ],
    suitableFor: 'Overseas candidates with several years of verified experience in priority sectors.',
  },
];

const PRIORITY_SECTORS = [
  'Healthcare and social services',
  'Defence, space and advanced manufacturing',
  'Digital technology and cyber security',
  'Construction, trades and infrastructure',
  'Agribusiness and renewable energy',
  'Education and early childhood',
];

const STEPS = [
  {
    t: 'Skills and English',
    d: 'Get a positive skills assessment from your assessing authority (such as ACS, VETASSESS, Engineers Australia or ANMAC) and sit an English test.',
  },
  { t: 'Lodge an EOI', d: 'Lodge an Expression of Interest in SkillSelect and select South Australia.' },
  {
    t: 'Apply to Migration SA',
    d: 'Submit a Registration of Interest or nomination application on the Migration SA portal with evidence.',
  },
  {
    t: 'Lodge your visa',
    d: 'If nominated, lodge your 190 or 491 visa application with the Department by the deadline stated in your nomination.',
  },
];

const COSTS = [
  { k: 'Migration SA fee', v: 'Check the Migration SA website for the current state nomination fee.' },
  { k: 'Skills assessment fee', v: 'Depends on the authority.' },
  { k: 'English test', v: 'Depends on the provider.' },
  { k: 'Visa application charge (190 and 491)', v: 'Check the Department of Home Affairs website for the current fee.' },
  { k: 'Nomination timing', v: 'Check Migration SA for current processing times and invitation rounds.' },
];

const MISTAKES = [
  'Choosing an occupation that SA is not nominating this year.',
  'Claiming work that does not meet the hours or time rules.',
  'Letting a skills assessment, English test or visa lapse.',
  'Assuming a nomination guarantees the visa.',
  'Leaving South Australia soon after nomination. You are expected to live and work in the state, so check your obligations.',
];

const FAQS = [
  {
    q: 'What is the difference between the 190 and 491 with SA?',
    a: 'The 190 is a permanent visa. The 491 is provisional for five years, with a pathway to permanent residence if conditions are met. Both need a nomination.',
  },
  {
    q: 'Do I need a job in South Australia?',
    a: 'Some streams need it and some do not. The Skilled Employment and Outer Regional streams need SA work. Offshore applicants do not.',
  },
  {
    q: 'Can I apply to SA and Victoria at once?',
    a: 'You can lodge an EOI for more than one state. Each state has its own rules, so check them before you apply.',
  },
  {
    q: 'How many points do I need?',
    a: (
      <>
        You need at least 65 federal points. Competitiveness varies. Try the{' '}
        <Link href="/migrate-to-australia/pr-point-calculator">PR Points Calculator</Link>.
      </>
    ),
  },
  { q: 'Does nomination guarantee my visa?', a: 'No. The Department of Home Affairs decides.' },
  {
    q: 'How long does it take?',
    a: 'It varies by stream and the number of applicants. Check Migration SA for current processing times.',
  },
  {
    q: 'Is Adelaide regional?',
    a: (
      <>
        See our <Link href="/postcode-checker">Postcode Checker</Link>.
      </>
    ),
  },
];

const RELATED = [
  { href: '/migrate-to-australia', t: 'Skilled migration' },
  { href: '/migrate-to-australia/skilled-nominated-visa-subclass-190', t: 'Skilled Nominated (190)' },
  { href: '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491', t: 'Skilled Work Regional (491)' },
  { href: '/migrate-to-australia/pr-point-calculator', t: 'PR Points Calculator' },
  { href: '/migrate-to-australia/victoria-state-nomination', t: 'Victoria nomination' },
  { href: '/migrate-to-australia/nsw-state-nomination', t: 'New South Wales nomination' },
  { href: '/migrate-to-australia/queensland-state-nomination', t: 'Queensland nomination' },
  { href: '/migrate-to-australia/western-australia-state-nomination', t: 'Western Australia nomination' },
  { href: '/migrate-to-australia/tasmania-state-nomination', t: 'Tasmania nomination' },
  { href: '/migrate-to-australia/act-state-nomination', t: 'ACT nomination' },
  { href: '/migrate-to-australia/northern-territory-state-nomination', t: 'Northern Territory nomination' },
  { href: '/postcode-checker', t: 'Postcode Checker' },
  { href: '/occupation-finder', t: 'Occupation Finder' },
  { href: '/employer-sponsored/dama-south-australia', t: 'DAMA South Australia' },
  { href: '/team/vipul-goyal', t: 'Vipul Goyal, South Australian nominations' },
];

const TOC_ITEMS = [
  { href: '#who-this-suits', num: '01', label: 'Is South Australia right for you?' },
  { href: '#streams', num: '02', label: 'Nomination streams' },
  { href: '#priority-sectors', num: '03', label: 'Priority sectors' },
  { href: '#process', num: '04', label: 'How nomination works' },
  { href: '#costs', num: '05', label: 'Costs and timing' },
  { href: '#mistakes', num: '06', label: 'Common mistakes' },
  { href: '#faqs', num: '07', label: 'FAQs' },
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

export default function SouthAustraliaStateNominationPage() {
  return (
    <div className={`migrate-v3 ${inter.className}`}>
      <JsonLd
        data={buildToolPageSchema({
          path: '/south-australia-state-nomination',
          name: 'South Australia State Nomination (190 and 491)',
          description: String(metadata.description),
          parent: { name: 'Skilled Migration', path: '/migrate-to-australia' },
          crumb: 'South Australia State Nomination',
        })}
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
              <span aria-current="page">South Australia State Nomination</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="v-hero">
        <div className="v-wrap">
          <p className="v-eyebrow">State nomination · Migration SA skilled migration program</p>
          <h1>South Australia State Nomination for the 190 and 491 Visas</h1>
          <p className="v-lead">
            South Australia can nominate skilled people for the Skilled Nominated visa (subclass 190,
            permanent) and the Skilled Work Regional visa (subclass 491, provisional). This guide explains
            the four nomination streams, what each asks for and the steps from skills assessment to visa.
            Our Adelaide-based agents can check which stream fits you.
          </p>
          <div className="v-btns">
            <Link className="btn btn-gold" href="/book-an-appointment">
              Book a Consultation
            </Link>
            <a className="v-link" href="#streams">
              Explore nomination streams <ArrowIcon />
            </a>
          </div>
          <dl className="v-facts" aria-label="Quick facts">
            <div>
              <dt>190 visa</dt>
              <dd>
                <b>Permanent</b>
                <small>State nomination adds 5 points</small>
              </dd>
            </div>
            <div>
              <dt>491 visa</dt>
              <dd>
                <b>Provisional (5 yrs)</b>
                <small>Regional nomination adds 15 points</small>
              </dd>
            </div>
            <div>
              <dt>Streams</dt>
              <dd>
                <b>Four pathways</b>
                <small>Graduates, skilled, outer regional, offshore</small>
              </dd>
            </div>
            <div>
              <dt>Who nominates</dt>
              <dd>
                <b>Migration SA</b>
                <small>Home Affairs decides the visa</small>
              </dd>
            </div>
          </dl>
          <p className="v-meta">
            South Australia is treated as regional for many purposes. Use the{' '}
            <Link href="/postcode-checker">Postcode Checker</Link> to see how a specific postcode is
            classified.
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
          {/* 01 WHO THIS SUITS */}
          <section className="s" id="who-this-suits">
            <header className="s-h">
              <span className="s-n">01</span>
              <h2>Is South Australia Right for You?</h2>
            </header>
            <p>You may suit South Australian nomination if:</p>
            <ul className="c-check">
              {SUITS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>

          {/* 02 STREAMS */}
          <section className="s" id="streams">
            <header className="s-h">
              <span className="s-n">02</span>
              <h2>South Australian Nomination Streams</h2>
            </header>
            <p>
              Requirements change often. Confirm the current details on the Migration SA website before you
              apply.
            </p>
            {SA_STREAMS.map((stream) => (
              <div key={stream.title}>
                <h3 className="s-sub">{stream.title}</h3>
                <p>{stream.desc}</p>
                <ul className="c-check">
                  {stream.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
                <p className="c-info">
                  <strong>Best for:</strong> {stream.suitableFor}
                </p>
              </div>
            ))}
          </section>

          {/* 03 PRIORITY SECTORS */}
          <section className="s" id="priority-sectors">
            <header className="s-h">
              <span className="s-n">03</span>
              <h2>Industries South Australia Targets</h2>
            </header>
            <p>
              South Australia has focused on these sectors. A positive skills assessment in one of them may
              help your case. The list can change, so check Migration SA.
            </p>
            <ul className="c-check c-2">
              {PRIORITY_SECTORS.map((sector) => (
                <li key={sector}>{sector}</li>
              ))}
            </ul>
          </section>

          {/* 04 PROCESS */}
          <section className="s" id="process">
            <header className="s-h">
              <span className="s-n">04</span>
              <h2>How Nomination Works</h2>
            </header>
            <ol className="c-steps">
              {STEPS.map((s) => (
                <li key={s.t}>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 05 COSTS */}
          <section className="s" id="costs">
            <header className="s-h">
              <span className="s-n">05</span>
              <h2>Costs and Timing</h2>
            </header>
            <div className="c-rows">
              {COSTS.map((c) => (
                <div key={c.k}>
                  <h3>{c.k}</h3>
                  <p>{c.v}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 06 MISTAKES */}
          <section className="s" id="mistakes">
            <header className="s-h">
              <span className="s-n">06</span>
              <h2>Common Mistakes to Avoid</h2>
            </header>
            <ul className="c-check c-2 c-x">
              {MISTAKES.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>

          {/* 07 FAQs */}
          <section className="s" id="faqs">
            <header className="s-h">
              <span className="s-n">07</span>
              <h2>South Australia Nomination Questions</h2>
            </header>
            <div className="c-faq">
              {FAQS.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <div className="c-faq-body">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
            <p className="c-note">
              This guide is general. Migration SA sets its own rules, which change. Visa decisions are made
              by the Department of Home Affairs.
            </p>
          </section>

          {/* Related */}
          <section className="s s-rel">
            <h3 className="s-sub">Related visa guides and tools</h3>
            <ul className="c-rel">
              {RELATED.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>
                    {r.t}
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Right Sticky Sidebar */}
        <aside className="v-side" aria-label="Book a consultation">
          <div className="v-card">
            <p className="v-card-k">Speak to an expert</p>
            <h3>Check your South Australia nomination options</h3>
            <p>
              Speak with our registered migration agents about your occupation, points and SA study or work
              history.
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
        subject="Callback Request: South Australia State Nomination (190 and 491)"
        message="Callback requested from South Australia State Nomination page."
        formSource="sa_state_nomination_callback"
      />
    </div>
  );
}
