import Link from 'next/link';
import { MigrateV3Tracker } from '../MigrateV3Tracker';
import { MigrateCallbackForm } from '../MigrateCallbackForm';

const steps = [
  { t: 'Pick the visa you are aiming for', d: 'The 190 and 491 add points for nomination.' },
  {
    t: 'Answer each of the six questions',
    d: 'Use the rules on the day you expect to be invited, not today.',
  },
  { t: 'Check your result', d: 'The score updates as you change answers.' },
  {
    t: 'Compare the three visas',
    d: 'The breakdown shows your score for the 189, 190 and 491 together.',
  },
  { t: 'Save or note your score', d: 'Then book a consultation to check your evidence.' },
];

const areas = [
  ['Age', 'Your age when you are invited. 25 to 32 scores most', '0 to 30'],
  ['English', 'Competent, proficient or superior English', '0 to 20'],
  ['Education', 'Your highest recognised qualification', '0 to 20'],
  [
    'Work experience',
    'Skilled work in the past 10 years, in Australia and overseas, combined cap of 20',
    '0 to 20',
  ],
  [
    'Australian study and special qualifications',
    'Australian study, STEM research degree, community language, Professional Year, regional study',
    'Up to 10 on this tool',
  ],
  [
    'Partner',
    'Single, partner is a citizen or PR, or partner has English and a skills assessment',
    '0 to 10',
  ],
];

const meaning = [
  {
    t: 'Under 65',
    d: 'You cannot lodge an EOI yet. You may be able to lift your score, for example with a higher English result or a Professional Year.',
  },
  {
    t: '65 or above',
    d: 'You can lodge an EOI, but invitations are competitive. In many occupations, the people invited have higher scores.',
  },
  {
    t: 'Skills assessment',
    d: 'Your occupation must be on the right list and you need a positive skills assessment. Points claimed must be backed by evidence. Claiming points you cannot prove can lead to refusal or cancellation.',
  },
];

const next = [
  {
    t: 'How the points test works',
    d: 'Each part of the test, in plain English.',
    href: '/skilled-migration/how-points-are-calculated',
  },
  {
    t: 'English test points',
    d: 'How IELTS, PTE and TOEFL map to points.',
    href: '/migrate-to-australia/points-for-english-score',
  },
  {
    t: 'Regional points',
    d: 'When regional study or nomination adds points.',
    href: '/migrate-to-australia/how-to-claim-regional-points',
  },
  { t: 'Check your occupation', d: 'Use the Occupation Finder.', href: '/occupation-finder' },
];

const faqs = [
  {
    q: 'How many points do I need for Australian PR?',
    a: 'You need at least 65 points to lodge an EOI for the 189, 190 or 491 visa. Invited candidates often have more.',
  },
  {
    q: 'Is this calculator official?',
    a: 'No. It is a free tool based on the Home Affairs points test. Only the Department assesses your claims.',
  },
  { q: 'Which age counts?', a: 'Your age on the day you are invited to apply.' },
  {
    q: 'Can I claim points for work done before I was qualified?',
    a: 'Not always. Only skilled work in your nominated occupation, after you met the skill level, counts. A registered agent can check your work history.',
  },
  {
    q: 'How do 190 and 491 points differ?',
    a: 'State nomination adds 5 points for the 190. State or family sponsored 491 adds 15. You also need an invitation from the state.',
  },
  {
    q: 'How long are English test results valid?',
    a: 'Test results must be less than three years old when you are invited. Check the current rules for your test before you rely on an old result.',
  },
];

const related = [
  {
    t: 'Skilled migration',
    d: 'Skilled Independent (189), Skilled Nominated (190) and Skilled Work Regional (491).',
    href: '/migrate-to-australia',
  },
  {
    t: 'Occupation Finder',
    d: 'Check your occupation and its skills assessing authority.',
    href: '/occupation-finder',
  },
  {
    t: 'Regional Postcode Checker',
    d: 'See whether a postcode counts as regional.',
    href: '/postcode-checker',
  },
];

const tocItems = [
  { href: '#how-to-use', num: '01', label: 'How to use it' },
  { href: '#how-it-works', num: '02', label: 'How the test works' },
  { href: '#score-meaning', num: '03', label: 'What your score means' },
  { href: '#what-next', num: '04', label: 'What to do next' },
  { href: '#faqs', num: '05', label: 'FAQs' },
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

export function PrContent() {
  return (
    <>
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
          {/* 01 HOW TO USE */}
          <section className="s" id="how-to-use">
            <header className="s-h">
              <span className="s-n">01</span>
              <h2>How to Use the Calculator</h2>
            </header>
            <ol className="c-steps">
              {steps.map((s) => (
                <li key={s.t}>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 02 HOW IT WORKS */}
          <section className="s" id="how-it-works">
            <header className="s-h">
              <span className="s-n">02</span>
              <h2>How the Points Test Works</h2>
            </header>
            <p>
              This is the page for your PR points. You need at least 65 points to lodge an Expression of
              Interest (EOI) in SkillSelect for the Skilled Independent (189), Skilled Nominated (190) or
              Skilled Work Regional (491) visa. Meeting 65 does not mean you will be invited. The guides below
              explain one part of the test each.
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>What counts</th>
                    <th>Points range</th>
                  </tr>
                </thead>
                <tbody>
                  {areas.map(([a, w, p]) => (
                    <tr key={a}>
                      <td>
                        <b>{a}</b>
                      </td>
                      <td data-l="What counts">{w}</td>
                      <td data-l="Points range">
                        <b>{p}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="c-info">
              <strong>Visa-specific extra points:</strong> the 190 adds 5 for state nomination. The 491 adds
              15 for state or family nomination.
            </p>
          </section>

          {/* 03 SCORE MEANING */}
          <section className="s" id="score-meaning">
            <header className="s-h">
              <span className="s-n">03</span>
              <h2>What Your Score Means</h2>
            </header>
            <div className="c-rows">
              {meaning.map((m) => (
                <div key={m.t}>
                  <h3>{m.t}</h3>
                  <p>{m.d}</p>
                </div>
              ))}
            </div>
            <p className="c-note">
              This tool is general. A registered migration agent confirms your points. A score does not
              guarantee an invitation or a visa. Visa decisions are made by the Department of Home Affairs.
            </p>
          </section>

          {/* 04 WHAT NEXT */}
          <section className="s" id="what-next">
            <header className="s-h">
              <span className="s-n">04</span>
              <h2>What to Do After You Have Your Score</h2>
            </header>
            <div className="c-rows">
              {next.map((n) => (
                <div key={n.href}>
                  <h3>
                    <Link href={n.href}>{n.t}</Link>
                  </h3>
                  <p>{n.d}</p>
                </div>
              ))}
            </div>
            <p>
              Ready to confirm your points and plan?{' '}
              <Link href="/book-an-appointment">Book a consultation</Link>.
            </p>
          </section>

          {/* 05 FAQs */}
          <section className="s" id="faqs">
            <header className="s-h">
              <span className="s-n">05</span>
              <h2>Points Test Questions</h2>
            </header>
            <div className="c-faq">
              {faqs.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <div className="c-faq-body">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Related visas and tools */}
          <section className="s s-rel">
            <h3 className="s-sub">Related visas and tools</h3>
            <ul className="c-rel">
              {related.map((r) => (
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
            <h3>Want a registered agent to check your points?</h3>
            <p>We review your evidence, explain the risks and tell you what is realistic.</p>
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
        subject="Callback Request: PR Points Calculator"
        message="Callback requested from PR Points Calculator (/migrate-to-australia/pr-point-calculator) page."
        formSource="pr_calculator_callback"
      />
    </>
  );
}
