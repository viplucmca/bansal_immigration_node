import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Check,
  Clock,
  Compass,
  FileCheck,
  GraduationCap,
  Phone,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Student500FaqAccordion, type Student500FaqItem } from './Student500FaqAccordion';
import { Student500CallbackForm } from './Student500CallbackForm';
import './student-500-preview.css';

const CANONICAL_URL = 'https://www.bansalimmigration.com.au/study-australia/student-dependent-visa-500';

export const metadata: Metadata = {
  title: 'Student Dependent Visa 500: Who Can Bring Family (2026)',
  description:
    'Since 2 October 2026, most Student visa applicants cannot include a partner or children. See who still can, what it costs and your next steps.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Student Dependent Visa 500: Who Can Bring Family (2026)',
    description:
      'Since 2 October 2026, most Student visa applicants cannot include a partner or children. See who still can, what it costs and your next steps.',
    url: CANONICAL_URL,
    siteName: 'Bansal Immigration',
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Student Dependent Visa 500: Who Can Bring Family (2026)',
    description:
      'Since 2 October 2026, most Student visa applicants cannot include a partner or children. See who still can, what it costs and your next steps.',
  },
};

const FAQ_ITEMS: Student500FaqItem[] = [
  {
    question: 'Can international students bring family to Australia in 2026?',
    answer:
      'Only some can. Since 2 October 2026, a new application can include family only if the student is a PhD student, sponsored by DFAT or Defence, on a foreign government scholarship, or an eligible Pacific or ASEAN student.',
  },
  {
    question: 'Can my partner join me later on a Student visa?',
    answer:
      'No. Nobody can add family after the Student visa is granted, and there are no exemptions.',
  },
  {
    question: 'Does the change affect my existing family visa?',
    answer:
      'No. Visas already granted are not affected, and applications lodged before 2 October 2026 follow the old rules.',
  },
  {
    question: 'How much does it cost to include family?',
    answer:
      "AUD $500 for each child and AUD $1,530 for each extra adult, on top of the student's AUD $2,500. An extra AUD $1,500 per person can apply to many onshore applications from 28 November 2026.",
  },
  {
    question: 'Can my spouse work on a Student dependent visa?',
    answer:
      "Yes, once the student's course starts, up to 48 hours per fortnight. There is no cap if the student is in a master's by research or doctorate.",
  },
  {
    question: 'Do my children have to go to school?',
    answer: 'School-age children must be enrolled while in Australia. Fees vary by state and territory.',
  },
  {
    question: 'How much money do I need to show for a partner and child?',
    answer:
      'Living costs are AUD $10,394 for a partner and AUD $4,449 for each child. Add at least AUD $13,502 a year for each school-age child.',
  },
  {
    question: 'How long does the visa take?',
    answer:
      "There is no fixed time. Home Affairs publishes percentile times by study sector, and your family is decided with the student's application.",
  },
  {
    question: "Can a master's by research student bring family?",
    answer:
      "The exemption is for PhD students, and a research master's may not qualify. Get advice before you rely on it.",
  },
  {
    question: 'What if my child is born in Australia?',
    answer:
      'The child generally holds the same visa as you from birth. They may also be included in your next onshore application.',
  },
];

const SCHEMA_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bansalimmigration.com.au/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Student visas',
          item: 'https://www.bansalimmigration.com.au/study-australia',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Student Dependent Visa (Subclass 500)',
          item: CANONICAL_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

const ELIGIBILITY_CHECKS = [
  'The main student holds, or has applied for, a Student visa (subclass 500).',
  "You are in the student's family unit: spouse or de facto partner, or a dependent child under 18.",
  "You are included in the student's application. Adding family later is no longer possible for new Student visas.",
  'The student fits one of the exemptions above, or a transitional rule applies.',
  'You can prove the relationship, and for children, that they depend on the student.',
  'You hold OSHC for your entire stay.',
  'You meet the health and character requirements.',
  'The student can show financial capacity for every dependant.',
  'You meet any English language requirement that applies to you.',
  'The application is made online in ImmiAccount, with student and family in the same location.',
  'You will give biometrics or attend health checks if asked.',
];

const FAMILY_RIGHTS = [
  'Live in Australia with the student.',
  "Work up to 48 hours per fortnight. There is no cap if the student is in a master's by research or doctorate. Work starts only once the student's course starts.",
  'Study for up to three months.',
  'Travel in and out of Australia while the visa is valid.',
  'Enrol children in school. School-age children must attend, and fees vary by state and territory.',
  'Build local networks and work experience.',
  "Stay as long as the student's visa runs. The end date is generally aligned.",
  'Use OSHC for health cover.',
  'Upgrade skills through short courses, within the study limit.',
  'Look ahead. Some family members may qualify for other visas later. Each visa has its own tests.',
];

const COMMON_MISTAKES = [
  'Planning to bring family later. That option is closed.',
  'Including a partner or child who does not fit an exemption.',
  'Lodging while the student and family are in different places.',
  'Budgeting with old fees or old processing times.',
  'Letting OSHC lapse.',
  'Leaving a school-age child out of school.',
  'Booking travel before the visa is granted.',
];

const DOCUMENT_CHECKLIST = [
  'Passports for every applicant',
  'Marriage certificate or de facto evidence',
  'Birth certificates for children',
  'Proof that children depend on the student',
  'Family OSHC policy details',
  'Financial evidence with its history',
  'School enrolment evidence for school-age children',
  'Health and police checks if requested',
];

const APPLY_STEPS = [
  {
    title: 'Confirm you are eligible.',
    body: 'Check the exemption before the student enrols or pays anything. You cannot add family later.',
  },
  {
    title: 'Arrange OSHC.',
    body: 'Match it to your intended stay. Family members need family or couple cover.',
  },
  {
    title: 'Gather documents.',
    body: 'Passports, relationship proof, birth and marriage records.',
  },
  {
    title: 'Show financial capacity.',
    body: 'Cover living costs, tuition if relevant and travel for everyone.',
  },
  {
    title: 'Complete the online application.',
    body: 'The student lodges in ImmiAccount, with family inside it.',
  },
  {
    title: 'Pay the visa charge.',
    body: 'Check whether any concessions apply to you.',
  },
  {
    title: null,
    body: 'Take health exams if asked.',
  },
  {
    title: null,
    body: 'Give biometrics if asked.',
  },
  {
    title: 'Track your application.',
    body: 'Answer any request for information by the deadline.',
  },
  {
    title: 'Receive the grant.',
    body: 'Follow the work and study conditions from day one.',
  },
];

function TickItem({ text }: { text: string }) {
  return (
    <li>
      <span className="tk">
        <span className="i" aria-hidden="true">
          <Check strokeWidth={2.6} />
        </span>
      </span>
      <span>{text}</span>
    </li>
  );
}

export default function StudentDependentVisa500Page() {
  return (
    <div className="s500-preview">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_GRAPH) }}
      />

      {/* Breadcrumb */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/study-australia">Student visas</Link>
            </li>
            <li>
              <span aria-current="page">Student Dependent Visa (Subclass 500)</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero solo">
        <div className="wrap">
          <div>
            <span className="badge">
              <span className="i s20" aria-hidden="true">
                <GraduationCap strokeWidth={1.75} />
              </span>{' '}
              Student visa
            </span>
            <h1>Student Dependent Visa (Subclass 500): Who Can Still Bring Family to Australia</h1>
            <p className="lead">
              The old route is closed for most people. Until 1 October 2026, a student on a Subclass
              500 visa could bring a partner and children, or add them later. From 2 October 2026,
              most new applicants cannot include family at all. Nobody can add family after the visa
              is granted. A small group of students is still exempt, and some families already in
              Australia keep protection. Here is who qualifies, what it costs and what to do next.
            </p>
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a Consultation{' '}
                <span className="i s20 go" aria-hidden="true">
                  <ArrowRight strokeWidth={1.75} />
                </span>
              </Link>
              <a className="btn btn-light" href="#eligibility">
                Check eligibility{' '}
                <span className="i s20 go" aria-hidden="true">
                  <ArrowRight strokeWidth={1.75} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick answer + At a glance */}
      <section className="sec">
        <div className="wrap">
          <div className="two">
            <div>
              <h2 className="lh">Quick answer</h2>
              <div className="callout big">
                <p>
                  Student Dependent visa (subclass 500): the Student visa held by the partner or
                  dependent child of a main Student visa holder. Family members now join only
                  through the student&apos;s own application, and only if the student fits an
                  exemption.
                </p>
              </div>
            </div>
            <aside className="card glance qf">
              <h3>At a glance</h3>
              <dl>
                <div>
                  <dt>Duration</dt>
                  <dd>Temporary. Generally tied to the main student&apos;s visa.</dd>
                </div>
                <div>
                  <dt>Cost</dt>
                  <dd>
                    AUD $2,500 base charge for the main applicant, plus AUD $1,530 per extra adult
                    and AUD $500 per child.
                  </dd>
                </div>
                <div>
                  <dt>Processing time</dt>
                  <dd>
                    No single figure. See{' '}
                    <a className="tlink" href="#processing">
                      Processing times
                    </a>
                    .
                  </dd>
                </div>
                <div>
                  <dt>Pathway</dt>
                  <dd>Student visa (subclass 500)</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Overview</h2>
            <p className="body">
              The Student Dependent visa lets eligible family members live in Australia while the
              main student studies. Eligible family means a spouse or de facto partner and dependent
              children under 18.{' '}
              <a
                className="tlink"
                href="https://www.studyaustralia.gov.au/en/plan-your-move/bringing-your-family"
                target="_blank"
                rel="noopener noreferrer"
              >
                Study Australia
              </a>{' '}
              also counts the partner&apos;s dependent children.
            </p>
            <p className="body">
              Family members hold a Subclass 500 visa of their own. It runs alongside the
              student&apos;s visa and carries its own conditions on work, study and schooling.
            </p>
            <p className="body">
              The student lodges the application in ImmiAccount, with family inside the same
              application. Everyone must be in the same place on the day: all in Australia, or all
              outside it.
            </p>
            <p className="body">
              Every applicant needs Overseas Student Health Cover (OSHC). Everyone must meet health
              and character requirements. The student must also show they can pay for the whole
              family.
            </p>
            <p className="body">
              Work rights are generally up to 48 hours per fortnight, and only after the
              student&apos;s course starts. There is no cap if the student is doing a master&apos;s
              by research or a doctorate. Always confirm your own conditions on your grant letter or
              in VEVO.
            </p>
            <p className="body">
              For the student&apos;s own requirements, see the Home Affairs{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500"
                target="_blank"
                rel="noopener noreferrer"
              >
                Student visa (subclass 500) page
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* What changed on 2 October 2026 */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>What changed on 2 October 2026</h2>
          </div>
          <div className="narrow">
            <p className="body">
              The{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-student-visa-application-rules-500-590"
                target="_blank"
                rel="noopener noreferrer"
              >
                Home Affairs changes page
              </a>{' '}
              sets out the new rules. Here is the short version.
            </p>
          </div>
          <div className="dtable plain cols3" role="table">
            <div className="dh" role="row">
              <div role="columnheader">&nbsp;</div>
              <div role="columnheader">Before 2 Oct 2026</div>
              <div role="columnheader">From 2 Oct 2026</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Include family in the application
              </div>
              <div className="c1" role="cell" data-l="Before 2 Oct 2026">
                Most students could
              </div>
              <div className="c2" role="cell" data-l="From 2 Oct 2026">
                Only exempt groups
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Add family after the visa is granted
              </div>
              <div className="c1" role="cell" data-l="Before 2 Oct 2026">
                Allowed (subsequent entrant)
              </div>
              <div className="c2" role="cell" data-l="From 2 Oct 2026">
                Not allowed. No exemptions.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Where you can apply
              </div>
              <div className="c1" role="cell" data-l="Before 2 Oct 2026">
                Inside or outside Australia
              </div>
              <div className="c2" role="cell" data-l="From 2 Oct 2026">
                Many applicants must be outside Australia
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Family location at lodgement
              </div>
              <div className="c1" role="cell" data-l="Before 2 Oct 2026">
                Could differ
              </div>
              <div className="c2" role="cell" data-l="From 2 Oct 2026">
                Student and family must be in the same place
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Applications already lodged
              </div>
              <div className="c1" role="cell" data-l="Before 2 Oct 2026">
                n/a
              </div>
              <div className="c2" role="cell" data-l="From 2 Oct 2026">
                Assessed under the rules in place when lodged
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who can still include family */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Who can still include family</h2>
            <p className="lede">
              You can include a partner and dependent children only if you are one of these:
            </p>
          </div>
          <div className="dtable plain cols2" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Student type</div>
              <div role="columnheader">What to know</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Studying a PhD
              </div>
              <div className="c1" role="cell" data-l="What to know">
                Home Affairs describes this as a doctoral degree. Check with us before assuming a
                master&apos;s by research qualifies.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Sponsored by DFAT or Defence
              </div>
              <div className="c1" role="cell" data-l="What to know">
                Sponsored by the Department of Foreign Affairs and Trade or the Department of
                Defence.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Receiving a foreign government scholarship
              </div>
              <div className="c1" role="cell" data-l="What to know">
                Study Australia describes it as fully funded. A partial scholarship may not count.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                An eligible student from a Pacific or ASEAN country
              </div>
              <div className="c1" role="cell" data-l="What to know">
                The test is the student&apos;s passport, not the family&apos;s.
              </div>
            </div>
          </div>
          <div className="narrow after-t">
            <p className="body">
              The{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/Visa-subsite/files/changes-to-student-visa-applications-factsheet.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Home Affairs fact sheet
              </a>{' '}
              lists these four groups.
            </p>
          </div>
          <div className="grid g2 lists">
            <div className="callout">
              <h3>Pacific countries listed:</h3>
              <p>
                Federated States of Micronesia, Fiji, Kiribati, Nauru, Palau, Papua New Guinea,
                Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, Vanuatu. Timor-Leste is
                also treated as Pacific for this rule.
              </p>
            </div>
            <div className="callout">
              <h3>ASEAN countries listed:</h3>
              <p>
                Brunei Darussalam, Cambodia, Indonesia, Laos, Malaysia, Myanmar, Philippines,
                Singapore, Thailand, Timor-Leste, Vietnam.
              </p>
            </div>
          </div>
          <div className="narrow after-t">
            <p className="body">
              Confirm the current list on Home Affairs before you rely on it. The Government&apos;s{' '}
              <a
                className="tlink"
                href="https://www.legislation.gov.au/F2026L01347/asmade/2026-10-01/es/original/pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                explanatory statement
              </a>{' '}
              gives the legal basis.
            </p>
          </div>
        </div>
      </section>

      {/* Do you have what it takes? */}
      <section className="sec">
        <div className="wrap">
          <div id="eligibility" />
          <div className="shd">
            <h2>Do you have what it takes?</h2>
            <p className="lede">Tick every item. One miss can stop the application.</p>
          </div>
          <div className="card elig c2">
            <ul className="ticks">
              {ELIGIBILITY_CHECKS.map((item) => (
                <TickItem key={item} text={item} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What family members can do on this visa */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>What family members can do on this visa</h2>
          </div>
          <div className="card elig c2">
            <ul className="ticks">
              {FAMILY_RIGHTS.map((item) => (
                <TickItem key={item} text={item} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How to apply */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>How to apply</h2>
          </div>
          <ol className="road">
            {APPLY_STEPS.map((step, idx) => (
              <li key={step.body}>
                <span className="n">{idx + 1}</span>
                <span>
                  {step.title ? <strong>{step.title} </strong> : null}
                  {step.body}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Visa duration */}
      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Visa duration</h2>
            <p className="body">Initial duration: Temporary.</p>
            <p className="body">
              A family member&apos;s visa generally ends when the student&apos;s visa ends.{' '}
              <a
                className="tlink"
                href="https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500"
                target="_blank"
                rel="noopener noreferrer"
              >
                Study Australia
              </a>{' '}
              says the student&apos;s visa can run in line with enrolment for up to six years. Check
              your own end date in{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/check-conditions-online"
                target="_blank"
                rel="noopener noreferrer"
              >
                VEVO
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Visa pathways */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Visa pathways</h2>
          </div>
          <div className="grid g2">
            <article className="card why path">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <GraduationCap strokeWidth={1.75} />
                </span>
              </span>
              <h3>Student visa (subclass 500): included family member</h3>
              <p>
                For years, family members joined the student through a &ldquo;Subclass 500
                subsequent entrant&rdquo; application. That pathway is closed to new applications.
                Family now join only as included applicants in the student&apos;s own application.
              </p>
              <p>
                Once granted, family members can live in Australia and travel in and out freely.
                They can study short courses, generally up to three months. They can work up to 48
                hours per fortnight once the student&apos;s course has started.
              </p>
            </article>

            <article className="card why path">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Users strokeWidth={1.75} />
                </span>
              </span>
              <h3>Student visa (subclass 500): your own application</h3>
              <p>
                A partner can apply as a main applicant for their own course. If they are in
                Australia on a dependant visa, the new onshore rules apply to them too.
              </p>
            </article>

            <article className="card why path">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <ShieldCheck strokeWidth={1.75} />
                </span>
              </span>
              <h3>
                <Link className="tlink" href="/study-australia/student-guardian-visa-590">
                  Student Guardian visa (subclass 590)
                </Link>
              </h3>
              <p>
                For a parent or relative of a student under 18. It is a separate visa, not a
                dependent visa.
              </p>
            </article>

            <article className="card why path">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Award strokeWidth={1.75} />
                </span>
              </span>
              <h3>
                <Link
                  className="tlink"
                  href="/migrate-to-australia/temporary-graduate-visa-subclass-485"
                >
                  Temporary Graduate visa (subclass 485)
                </Link>
              </h3>
              <p>
                For graduates after study. Family rules tightened from 13 November 2026, and later
                add-ons are not allowed.
              </p>
            </article>

            <article className="card why path span2">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Compass strokeWidth={1.75} />
                </span>
              </span>
              <h3>Other visas in your own right</h3>
              <p>
                Family who cannot be included may still apply for their own visa if they qualify.
                Each visa has its own tests.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Processing times */}
      <section className="sec alt">
        <div className="wrap">
          <div id="processing" />
          <div className="shd">
            <h2>Processing times</h2>
          </div>
          <div className="narrow">
            <p className="body">
              Home Affairs does not publish a separate time for family members. Your family is
              decided inside the student&apos;s application, so the student&apos;s study sector sets
              the guide.
            </p>
          </div>
          <h3 className="sub3">
            Global processing times for Student visa applications (published 2 November 2026)
          </h3>
          <div className="dtable plain cols3" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Student&apos;s study sector</div>
              <div role="columnheader">50% decided within</div>
              <div role="columnheader">90% decided within</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Foreign Affairs or Defence
              </div>
              <div className="c1" role="cell" data-l="50% decided within">
                1 day
              </div>
              <div className="c2" role="cell" data-l="90% decided within">
                25 days
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Postgraduate Research (includes PhD)
              </div>
              <div className="c1" role="cell" data-l="50% decided within">
                25 days
              </div>
              <div className="c2" role="cell" data-l="90% decided within">
                66 days
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Higher Education
              </div>
              <div className="c1" role="cell" data-l="50% decided within">
                25 days
              </div>
              <div className="c2" role="cell" data-l="90% decided within">
                7 months
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Independent ELICOS
              </div>
              <div className="c1" role="cell" data-l="50% decided within">
                11 days
              </div>
              <div className="c2" role="cell" data-l="90% decided within">
                49 days
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Schools
              </div>
              <div className="c1" role="cell" data-l="50% decided within">
                24 days
              </div>
              <div className="c2" role="cell" data-l="90% decided within">
                7 months
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Vocational Education and Training
              </div>
              <div className="c1" role="cell" data-l="50% decided within">
                4 months
              </div>
              <div className="c2" role="cell" data-l="90% decided within">
                7 months
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Non-Award
              </div>
              <div className="c1" role="cell" data-l="50% decided within">
                Under 1 day
              </div>
              <div className="c2" role="cell" data-l="90% decided within">
                23 days
              </div>
            </div>
          </div>

          <div className="narrow after-t">
            <p className="body">
              The times run from lodgement to decision. They include time spent waiting on requests
              for information.
            </p>
            <h3 className="sub4">How to read the table</h3>
            <ul className="ticks">
              <TickItem text="The 50% column is the median. Half of recent applications were decided faster." />
              <TickItem text="The 90% column is the safer planning figure. Nine in ten were decided within it." />
              <TickItem text="Example: for a Higher Education student, half of recent applications took 25 days or less, but one in ten took longer than 7 months." />
            </ul>
            <p className="body">
              Two groups that can still include family map to the fastest sectors. DFAT and Defence
              students fall under Foreign Affairs or Defence. PhD students usually fall under
              Postgraduate Research.
            </p>
            <h3 className="sub4">What can slow your application</h3>
            <ul className="ticks">
              <TickItem text="Missing or inconsistent documents at lodgement" />
              <TickItem text="Health or character checks" />
              <TickItem text="Requests for further information" />
              <li>
                <span className="tk">
                  <span className="i" aria-hidden="true">
                    <Check strokeWidth={2.6} />
                  </span>
                </span>
                <span>
                  Your education provider&apos;s allocation. For offshore applications, Home Affairs
                  processes more slowly once a provider reaches 80 per cent of its allocation. See
                  the{' '}
                  <a
                    className="tlink"
                    href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/visa-processing-priorities/student-visa"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    student visa processing priorities
                  </a>
                  .
                </span>
              </li>
            </ul>
            <p className="body">
              Complex cases take longer than these figures. Times change every month, so check the
              current numbers on the Home Affairs{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times"
                target="_blank"
                rel="noopener noreferrer"
              >
                processing times page
              </a>
              . Plan around the 90% figure, not the 50% one. Do not book flights on the assumption
              your visa will be granted by a certain date.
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
          <div className="dtable plain cols3 wide3" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Item</div>
              <div role="columnheader">Amount</div>
              <div role="columnheader">Notes</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Base application charge
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $2,500
              </div>
              <div className="c2" role="cell" data-l="Notes">
                Main applicant. Standard charge from 1 July 2026. ELICOS and non-award students pay
                a lower charge.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Additional applicant (18+)
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $1,530
              </div>
              <div className="c2" role="cell" data-l="Notes">
                For each additional applicant aged 18 or over.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Additional applicant (under 18)
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $500
              </div>
              <div className="c2" role="cell" data-l="Notes">
                For each dependent under 18.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Onshore application charge
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $1,500 per applicant
              </div>
              <div className="c2" role="cell" data-l="Notes">
                From 28 November 2026, for many applications made in Australia. Some applicants are
                exempt, including ASEAN passport holders.
              </div>
            </div>
          </div>

          <div className="grid g2 lists">
            <div className="callout">
              <h3>Example (offshore):</h3>
              <p>a student, a partner and one child pay AUD $2,500 + AUD $1,530 + AUD $500 = AUD $4,530.</p>
            </div>
            <div className="callout">
              <h3>Example (onshore, no exemption):</h3>
              <p>
                the same family adds AUD $1,500 for each of the three people, so AUD $9,030.
              </p>
            </div>
          </div>

          <div className="narrow after-t">
            <p className="body">
              Budget separately for OSHC, tuition, health checks and school fees. Use the Home
              Affairs{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/visa-pricing-estimator?visa=500"
                target="_blank"
                rel="noopener noreferrer"
              >
                pricing estimator
              </a>{' '}
              for your exact total.
            </p>
          </div>

          <h3 className="sub3">Money you must show</h3>
          <div className="dtable plain cols2" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Person</div>
              <div role="columnheader">12-month living costs</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Student
              </div>
              <div className="c1" role="cell" data-l="12-month living costs">
                AUD $29,710
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Partner
              </div>
              <div className="c1" role="cell" data-l="12-month living costs">
                AUD $10,394
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Each child
              </div>
              <div className="c1" role="cell" data-l="12-month living costs">
                AUD $4,449
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Each school-age child (schooling)
              </div>
              <div className="c1" role="cell" data-l="12-month living costs">
                At least AUD $13,502 per year
              </div>
            </div>
          </div>

          <div className="narrow after-t">
            <div className="callout">
              <h3>Example:</h3>
              <p>
                a student, a partner and one school-age child need AUD $29,710 + AUD $10,394 + AUD
                $4,449 + AUD $13,502 = AUD $58,055. That is before tuition and travel.
              </p>
            </div>
            <p className="body">
              Money must be genuinely available to you. Large unexplained deposits cause refusals.
              Try our{' '}
              <Link className="tlink" href="/study-australia/student-visa-financial-calculator">
                Student Calculator
              </Link>{' '}
              to estimate your total, then confirm it in the Home Affairs{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/web-evidentiary-tool"
                target="_blank"
                rel="noopener noreferrer"
              >
                Document Checklist Tool
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Work, study and school conditions */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Work, study and school conditions</h2>
          </div>
          <div className="dtable plain cols2" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Area</div>
              <div role="columnheader">Rule</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Work
              </div>
              <div className="c1" role="cell" data-l="Rule">
                Cannot start until the student&apos;s course starts. Then up to 48 hours per
                fortnight. No cap if the student is in a master&apos;s by research or doctorate.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Study
              </div>
              <div className="c1" role="cell" data-l="Rule">
                Short courses only, generally up to three months.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                School-age children
              </div>
              <div className="c1" role="cell" data-l="Rule">
                Must be enrolled in school while in Australia.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Health cover
              </div>
              <div className="c1" role="cell" data-l="Rule">
                Keep OSHC for the whole stay.
              </div>
            </div>
          </div>
          <div className="narrow after-t">
            <p className="body">
              A fortnight is 14 days. Breaching a condition can lead to cancellation. Your visa
              grant letter and{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/check-conditions-online"
                target="_blank"
                rel="noopener noreferrer"
              >
                VEVO
              </a>{' '}
              show the conditions that apply to you.
            </p>
          </div>
        </div>
      </section>

      {/* Families already in Australia */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Families already in Australia</h2>
          </div>
          <div className="grid g2">
            <div className="callout">
              <h3>Lodged before 2 October 2026?</h3>
              <p>Your application is assessed under the old rules. You do not need to do anything.</p>
            </div>
            <div className="callout">
              <h3>Family already on your Student visa?</h3>
              <p>
                If you apply again in Australia, you may be able to include them in your next Student
                visa application.
              </p>
            </div>
            <div className="callout">
              <h3>Applying again in Australia?</h3>
              <p>
                You generally need an exemption. Examples include needing up to 12 more months with
                the same provider, moving to a higher AQF level, a PhD, or a provider default.
              </p>
            </div>
            <div className="callout">
              <h3>Child born in Australia?</h3>
              <p>
                The child generally holds the same visa as the parent from birth. They may also be
                included in the parent&apos;s next onshore application. Confirm your position before
                lodging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* If you do not qualify */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>If you do not qualify</h2>
          </div>
          <div className="grid g2">
            <div className="callout">
              <h3>A separate visa.</h3>
              <p>
                The Government&apos;s explanatory statement says family are not stopped from applying
                for their own visa, if they meet its requirements.
              </p>
            </div>
            <div className="callout">
              <h3>Student Guardian visa.</h3>
              <p>
                If the student is under 18, a parent or relative may apply for a{' '}
                <a
                  className="tlink"
                  href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-590"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Student Guardian visa (subclass 590)
                </a>
                .
              </p>
            </div>
            <div className="callout">
              <h3>After graduation.</h3>
              <p>
                Temporary Graduate (485) family rules also tightened from 13 November 2026. See the{' '}
                <a
                  className="tlink"
                  href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-temporary-graduate-visa-subclass-485-family-member-rules"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Home Affairs 485 family rules
                </a>
                .
              </p>
            </div>
            <div className="callout">
              <h3>Rethink the plan.</h3>
              <p>
                The course level and funding source decide whether family can come. Choose before
                you enrol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Common mistakes */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Common mistakes</h2>
          </div>
          <div className="card elig c2">
            <ul className="ticks xs">
              {COMMON_MISTAKES.map((item) => (
                <li key={item}>
                  <span className="tk">
                    <span className="i" aria-hidden="true">
                      <X strokeWidth={2.5} />
                    </span>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Documents checklist */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Documents checklist</h2>
          </div>
          <div className="card elig c2">
            <ul className="ticks">
              {DOCUMENT_CHECKLIST.map((item) => (
                <TickItem key={item} text={item} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>FAQs</h2>
          </div>
          <Student500FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Final CTA + Callback Form */}
      <section className="sec dark final cta2">
        <div className="wrap">
          <h2>Talk to us</h2>
          <p className="lead">Get expert help with your family&apos;s Student visa</p>
          <div className="cta2-grid">
            <div className="cta2-info">
              <ul>
                <li>
                  <strong>Call us:</strong> +61 3 9602 1330
                </li>
                <li>
                  <strong>Email us:</strong> info@bansalimmigration.com.au
                </li>
                <li>
                  <strong>Melbourne office:</strong> Level 8/278 Collins St, Melbourne VIC 3000
                </li>
                <li>
                  <strong>Adelaide office:</strong> Unit 5, 55 Gawler Pl, Adelaide SA 5000
                </li>
              </ul>
              <p className="lead2">Get a free consultation before you enrol or lodge.</p>
              <div className="btnrow">
                <Link className="btn btn-gold" href="/book-an-appointment">
                  Book a Consultation{' '}
                  <span className="i s20 go" aria-hidden="true">
                    <ArrowRight strokeWidth={1.75} />
                  </span>
                </Link>
                <a className="btn btn-light" href="tel:+61396021330">
                  <span className="i s20" aria-hidden="true">
                    <Phone strokeWidth={1.75} />
                  </span>{' '}
                  Call +61 3 9602 1330
                </a>
              </div>
            </div>
            <Student500CallbackForm />
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Why choose us for Student dependent visas</h2>
          </div>
          <div className="grid g4">
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Award strokeWidth={1.75} />
                </span>
              </span>
              <p>10+ years of experience with student and family visa planning</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <ShieldCheck strokeWidth={1.75} />
                </span>
              </span>
              <p>Registered migration agents who check the exemption rules before you lodge</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Check strokeWidth={1.75} />
                </span>
              </span>
              <p>95% visa approval rate</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <BadgeCheck strokeWidth={1.75} />
                </span>
              </span>
              <p>10,000+ clients successfully migrated</p>
            </article>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Related services</h2>
          </div>
          <div className="grid g3">
            <Link className="card why path rel" href="/study-australia/admission-in-australia">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <GraduationCap strokeWidth={1.75} />
                </span>
              </span>
              <h3>Admission in Australia:</h3>
              <p>secure your offer and see how enrolment affects your family&apos;s visa options.</p>
            </Link>
            <Link className="card why path rel" href="/study-australia/new-coe">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <FileCheck strokeWidth={1.75} />
                </span>
              </span>
              <h3>New CoE:</h3>
              <p>a new Confirmation of Enrolment can change your visa requirements.</p>
            </Link>
            <Link className="card why path rel" href="/study-australia/course-change-in-australia">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Compass strokeWidth={1.75} />
                </span>
              </span>
              <h3>Course Change in Australia:</h3>
              <p>moving to a higher-level course may keep an onshore exemption open.</p>
            </Link>
            <Link
              className="card why path rel"
              href="/study-australia/what-is-recognized-prior-learning-rpl-australia"
            >
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Award strokeWidth={1.75} />
                </span>
              </span>
              <h3>What is Recognised Prior Learning (RPL), Australia?</h3>
              <p>Credits can shorten your course, which changes how long your family&apos;s visa runs.</p>
            </Link>
            <Link className="card why path rel" href="/study-australia/professional-year-program">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Briefcase strokeWidth={1.75} />
                </span>
              </span>
              <h3>Professional Year Program:</h3>
              <p>plan how a Professional Year fits your visa and your family&apos;s stay.</p>
            </Link>
            <Link
              className="card why path rel"
              href="/study-australia/request-to-defer-your-studies"
            >
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <Clock strokeWidth={1.75} />
                </span>
              </span>
              <h3>Request to Defer Your Studies:</h3>
              <p>deferral can change your visa position, so check before you apply.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Office & ABN details strip */}
      <section className="sec foot-details">
        <div className="wrap">
          <p>
            <strong>Bansal Immigration:</strong> MARN-registered Migration Agents. Call +61 3 9602
            1330.
          </p>
          <p>
            <strong>Adelaide:</strong> 08 8317 1340, adelaide@bansalimmigration.com.au
          </p>
          <p>
            <strong>Philippines:</strong> Unit 12, 2nd Floor, Brgy Quebiawan, HPT Building, Cer-Hil
            Service Road, San Fernando, 2000 Pampanga. +63 917 124 1207,
            philippines@bansalimmigration.com.au
          </p>
          <p className="abn">ABN: 70 958 120 428 | The Trustee for EASYVISA TRUST</p>
        </div>
      </section>
    </div>
  );
}
