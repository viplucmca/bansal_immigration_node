import Link from 'next/link';
import { MigrateV3Tracker } from '../MigrateV3Tracker';
import { MigrateCallbackForm } from '../MigrateCallbackForm';

const steps = [
  { t: 'Pick the visa you are aiming for', d: 'The 190 and 491 add nomination points. From 1 July 2027 those points depend on the state or territory group.' },
  {
    t: 'Answer each question',
    d: 'Use the rules on the day you expect to be invited. The calculator scores the current test and the 2027 test together.',
  },
  { t: 'Check both results', d: 'The scorecard shows current points and points from 1 July 2027.' },
  {
    t: 'Compare the three visas',
    d: 'The breakdown shows 189, 190 and 491 under both tests.',
  },
  { t: 'Save or note your score', d: 'Then book a consultation to check your evidence.' },
];

const areas = [
  ['Age', 'Your age when you are invited. Current test: 25 to 32 scores most. From 2027: 21 to 29 scores most.', '15 to 30', '0 to 40'],
  ['English', 'Competent, proficient or superior English', '0, 10 or 20', '0, 20 or 40'],
  ['Education', 'Your highest recognised qualification. From 2027 a doctorate scores 50.', '10 to 20', '10 to 50'],
  [
    'Priority skills',
    'New from 1 July 2027. Highest of education or priority skills counts. Occupation list not yet published.',
    'Not used',
    '50',
  ],
  [
    'Work experience',
    'Current: years in Australia and overseas, combined cap of 20. From 2027: 24 months, scored by skill level.',
    '0 to 20',
    '0, 10 or 20',
  ],
  [
    'Australian study and special qualifications',
    'Australian study and community language stay. Professional Year and STEM research points end on 1 July 2027. Regional study then applies to 190 and 491 only.',
    '5 or 10 each',
    '5 each, where still available',
  ],
  [
    'Partner',
    'Current: single, partner is a citizen or PR, or partner has English and a skills assessment. From 2027: partner education and English, no skills assessment.',
    '0 to 10',
    '0 to 20',
  ],
];

const futureTable = [
  ['Age 18 to 20', '35'],
  ['Age 21 to 29', '40'],
  ['Age 30 to 33', '32'],
  ['Age 34 to 36', '24'],
  ['Age 37 to 39', '16'],
  ['Age 40 or 41', '8'],
  ['Age 42 or 43', '4'],
  ['Age 44', '0'],
  ['Proficient English', '20'],
  ['Superior English', '40'],
  ['24 months, Skill Level 1', '20'],
  ['24 months, Skill Level 2', '10'],
  ['Priority skills requirement', '50'],
  ['Doctorate', '50'],
  ['Bachelor degree or higher', '20'],
  ['Diploma, Australian trade, or recognised qualification', '10'],
  ['Australian study requirement', '5'],
  ['Credentialled community language', '5'],
  ['Regional study, 190 and 491 only', '5'],
  ['Single, or partner is a citizen or PR', '20'],
  ['Partner points, by qualification and English', '5 to 20'],
  ['190 or 491 nomination or family sponsorship', '5 to 25'],
];

const meaning = [
  {
    t: 'Under 65',
    d: 'You cannot lodge an EOI yet. You may be able to lift your score, for example with a higher English result. From 1 July 2027, Professional Year points will no longer be available.',
  },
  {
    t: '65 or above',
    d: 'You can lodge an EOI, but invitations are competitive. In many occupations, the people invited have higher scores. Home Affairs has not yet published a new pass mark for the 2027 test.',
  },
  {
    t: 'Skills assessment',
    d: 'Your occupation must be on the right list and you need a positive skills assessment. Points claimed must be backed by evidence. Claiming points you cannot prove can lead to refusal or cancellation.',
  },
];

const next = [
  {
    t: 'How the points test works',
    d: 'Each part of the current test and the 2027 test, in plain English.',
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
    a: 'You need at least 65 points to lodge an EOI for the 189, 190 or 491 visa. Invited candidates often have more. Home Affairs has not yet published a new pass mark for the test that starts on 1 July 2027.',
  },
  {
    q: 'When does the new points test start?',
    a: 'The new table applies to subclass 189, 190 and 491 applications lodged on or after 1 July 2027. Applications lodged by 30 June 2027 stay on the current test. SkillSelect opens for new or updated EOIs on 2 April 2027.',
  },
  {
    q: 'Is this calculator official?',
    a: 'No. It is a free tool based on the Home Affairs points tests. Only the Department assesses your claims.',
  },
  { q: 'Which age counts?', a: 'Your age on the day you are invited to apply.' },
  {
    q: 'Can I claim points for work done before I was qualified?',
    a: 'Not always. Only skilled work in your nominated occupation, after you met the skill level, counts. A registered agent can check your work history.',
  },
  {
    q: 'How do 190 and 491 points differ?',
    a: 'Today, state nomination adds 5 points for the 190, and state or family sponsored 491 adds 15. From 1 July 2027, both visas add 5 to 25 points depending on the state or territory group. Those groups are not published yet.',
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
  { href: '#new-points-test', num: '03', label: 'New points test' },
  { href: '#score-meaning', num: '04', label: 'What your score means' },
  { href: '#what-next', num: '05', label: 'What to do next' },
  { href: '#faqs', num: '06', label: 'FAQs' },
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

          <section className="s" id="how-it-works">
            <header className="s-h">
              <span className="s-n">02</span>
              <h2>How the Points Test Works</h2>
            </header>
            <p>
              This is the page for your PR points. You need at least 65 points to lodge an Expression of
              Interest (EOI) in SkillSelect for the Skilled Independent (189), Skilled Nominated (190) or
              Skilled Work Regional (491) visa. Meeting 65 does not mean you will be invited. A new points
              test starts on 1 July 2027. The table below shows both tests.
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>What counts</th>
                    <th>Current points</th>
                    <th>From 1 July 2027</th>
                  </tr>
                </thead>
                <tbody>
                  {areas.map(([a, w, now, later]) => (
                    <tr key={a}>
                      <td>
                        <b>{a}</b>
                      </td>
                      <td data-l="What counts">{w}</td>
                      <td data-l="Current points">
                        <b>{now}</b>
                      </td>
                      <td data-l="From 1 July 2027">
                        <b>{later}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="c-info">
              <strong>Visa-specific extra points:</strong> today the 190 adds 5 for state nomination and the
              491 adds 15 for state or family nomination. From 1 July 2027 both visas add 5 to 25 points,
              depending on the state or territory group.
            </p>
          </section>

          <section className="s" id="new-points-test">
            <header className="s-h">
              <span className="s-n">03</span>
              <h2>New Points Test from 1 July 2027</h2>
            </header>
            <p>
              Home Affairs has published a new points table for subclass 189, 190 and 491 applications lodged
              on or after 1 July 2027. Current points still apply to applications lodged by 30 June 2027.
              SkillSelect opens for new or updated EOIs on 2 April 2027.
            </p>
            <div className="c-table">
              <table>
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th>Points from 1 July 2027</th>
                  </tr>
                </thead>
                <tbody>
                  {futureTable.map(([factor, points]) => (
                    <tr key={factor}>
                      <td>{factor}</td>
                      <td data-l="Points from 1 July 2027">
                        <b>{points}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="c-note">
              Professional Year (5) and specialist STEM education (10) are removed from 1 July 2027. Education
              and priority skills are scored as one group, so only the highest item counts. The priority
              occupation list and the state or territory groups are not published yet.
            </p>
          </section>

          <section className="s" id="score-meaning">
            <header className="s-h">
              <span className="s-n">04</span>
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

          <section className="s" id="what-next">
            <header className="s-h">
              <span className="s-n">05</span>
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

          <section className="s" id="faqs">
            <header className="s-h">
              <span className="s-n">06</span>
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
