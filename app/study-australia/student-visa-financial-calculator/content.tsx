import Link from 'next/link';
import { MigrateV3Tracker } from '@/app/migrate-to-australia/MigrateV3Tracker';
import { MigrateCallbackForm } from '@/app/migrate-to-australia/MigrateCallbackForm';

const steps = [
  { t: 'Choose your course length', d: 'Only the first 12 months need to be counted.' },
  { t: 'Enter your tuition fee', d: 'Use the amount on your offer letter or CoE. Deduct what you have already paid.' },
  { t: 'Add family members', d: 'Include a partner and children who will come with you.' },
  { t: 'Add school fees and travel', d: 'Use the school-age and airfare fields.' },
  { t: 'Read the total', d: 'Use it as your target amount to show.' },
];

const parts = [
  { t: 'Tuition', d: 'Course fees for the first 12 months, minus anything already paid.' },
  { t: 'Living costs', d: 'Student, partner and children, using the Department benchmark amounts.' },
  { t: 'School costs', d: 'Fees for school-age children who come with you.' },
  { t: 'Travel', d: 'Return airfares for the student and family.' },
];

const next = [
  { t: 'Check CRICOS', d: 'Make sure your course and provider are registered on CRICOS.' },
  {
    t: 'Gather your funds evidence',
    d: 'Check how long the money has been in the account.',
  },
  {
    t: 'Read our study guide',
    d: 'Learn about courses, costs and visas in our study in Australia guide.',
    href: '/study-australia',
  },
  {
    t: 'Book a consultation',
    d: 'Plan your visa and your documents with our team.',
    href: '/book-an-appointment',
  },
];

const faqs = [
  {
    q: 'How much money do I need for an Australian student visa?',
    a: 'It depends on your course length, tuition, family and travel. The calculator adds these up. For one student, the living cost benchmark in this tool is AUD $29,710 a year.',
  },
  { q: 'Do I need to show all my tuition fees?', a: 'No. Only the first 12 months of tuition, minus what you have paid.' },
  {
    q: 'Can my parents’ income count?',
    a: 'Yes, in some cases, by showing annual income with a tax assessment instead of savings. Check the Department of Home Affairs website for the current rules.',
  },
  {
    q: 'Is OSHC included?',
    a: 'No. Overseas Student Health Cover is arranged and paid separately, and is needed for the whole visa.',
  },
  {
    q: 'Are these figures official?',
    a: 'They are based on the Department’s published figures, and Home Affairs may change them. Check the official page before you apply.',
  },
  {
    q: 'Does showing enough funds mean my visa will be granted?',
    a: 'No. You must also meet the other criteria, including the Genuine Student requirement.',
  },
];

const related = [
  { t: 'Study in Australia', d: 'Courses, providers and the student visa process.', href: '/study-australia' },
  { t: 'Skilled migration', d: 'Pathways to work and permanent residence after study.', href: '/migrate-to-australia' },
  { t: 'Postcode Checker', d: 'See whether a postcode counts as regional.', href: '/postcode-checker' },
  { t: 'Book an appointment', d: 'Talk to a registered migration agent.', href: '/book-an-appointment' },
];

const tocItems = [
  { href: '#how-to-use', num: '01', label: 'How to use it' },
  { href: '#how-total-works', num: '02', label: 'How the total is worked out' },
  { href: '#evidence', num: '03', label: 'What counts as evidence' },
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

export function StudentContent() {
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
              <h2>How to use the calculator</h2>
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

          <section className="s" id="how-total-works">
            <header className="s-h">
              <span className="s-n">02</span>
              <h2>How the total is worked out</h2>
            </header>
            <p>
              The estimate adds up four parts for the first 12 months of your course. If your course is shorter
              than 12 months, living costs and tuition are scaled to the course length.
            </p>
            <div className="c-rows">
              {parts.map((p) => (
                <div key={p.t}>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              ))}
            </div>
            <p className="c-note">
              Overseas Student Health Cover (OSHC) is arranged and paid separately, and is not part of this
              total.
            </p>
          </section>

          <section className="s" id="evidence">
            <header className="s-h">
              <span className="s-n">03</span>
              <h2>What counts as evidence</h2>
            </header>
            <div className="c-rows">
              <div>
                <h3>Ways to show funds</h3>
                <ul>
                  <li>Money in an approved financial institution.</li>
                  <li>Government loans, scholarships or education loans.</li>
                  <li>
                    Annual income of a parent or spouse over the 12 months before you apply, with an official
                    tax assessment.
                  </li>
                </ul>
              </div>
              <div>
                <h3>Tips</h3>
                <ul>
                  <li>Keep an extra 10 to 15 percent buffer for exchange rates.</li>
                  <li>Check that the funds are clearly traceable to you or your sponsor.</li>
                  <li>
                    Meeting the funds test is one part of your application. Check the current Department of
                    Home Affairs requirements, including the Genuine Student requirement.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="s" id="what-next">
            <header className="s-h">
              <span className="s-n">04</span>
              <h2>What to do after you have your estimate</h2>
            </header>
            <div className="c-rows">
              {next.map((n) => (
                <div key={n.t}>
                  <h3>{n.href ? <Link href={n.href}>{n.t}</Link> : n.t}</h3>
                  <p>{n.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="s" id="faqs">
            <header className="s-h">
              <span className="s-n">05</span>
              <h2>Student visa funds questions</h2>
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
            <h3 className="s-sub">Related pages</h3>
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
            <h3>Need help with your student visa?</h3>
            <p>
              Our team can guide you on course selection, your Confirmation of Enrolment, the Genuine Student
              statement and financial documents.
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
        subject="Callback Request: Student Visa Financial Calculator"
        message="Callback requested from Student Visa Financial Calculator (/study-australia/student-visa-financial-calculator) page."
        formSource="student-visa-financial-calculator"
      />
    </>
  );
}