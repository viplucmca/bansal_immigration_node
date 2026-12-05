import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import './sid-482-preview.css';
import { Sid482FaqAccordion } from './Sid482FaqAccordion';
import { Sid482CallbackForm } from './Sid482CallbackForm';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const PAGE_TITLE = 'Skills in Demand Visa 482: Eligibility, Cost | Bansal';
const PAGE_DESCRIPTION =
  'Apply for the Skills in Demand visa (subclass 482) in Australia. Check eligibility, salary thresholds, costs, processing times, and PR pathways.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/employer-sponsored/sid-visa-482',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/employer-sponsored/sid-visa-482',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.bansalimmigration.com.au/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Employer-sponsored',
          item: 'https://www.bansalimmigration.com.au/employer-sponsored',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Skills in Demand Visa (Subclass 482)',
          item: 'https://www.bansalimmigration.com.au/employer-sponsored/sid-visa-482',
        },
      ],
    },
    {
      '@type': 'Service',
      name: 'Skills in Demand Visa (Subclass 482) migration advice',
      serviceType: 'Employer-sponsored visa advice',
      provider: {
        '@type': 'Organization',
        name: 'Bansal Immigration Consultants',
        url: 'https://www.bansalimmigration.com.au',
      },
      areaServed: 'Australia',
      description: 'Advice and application support for the Skills in Demand visa (subclass 482).',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the Skills in Demand visa (482)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "It's a temporary visa that lets an approved Australian employer sponsor a skilled worker when they can't find a suitably skilled Australian for the role. You can stay for up to 4 years (5 for Hong Kong passport holders).",
          },
        },
        {
          '@type': 'Question',
          name: 'How much does the 482 visa cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'From AUD $4,015 for the main applicant from 1 July 2026. Additional applicants aged 18 or over pay the same, and children under 18 pay AUD 1,005 each. Employers also pay a Skilling Australians Fund levy.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the salary threshold for the 482 visa?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "For nominations lodged from 1 July 2026 to 30 June 2027, it's $79,423 for the Core Skills stream and $146,576 for the Specialist Skills stream. Your salary must also meet the market rate for the role.",
          },
        },
        {
          '@type': 'Question',
          name: 'Can I apply for a 482 visa without a sponsor?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. An approved sponsor must nominate you before you can apply.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I get PR from a 482 visa?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Possibly. Many Core Skills stream holders move to permanent residency through the subclass 186 TRT stream after two years of full-time work with their sponsor, if they meet age, English and other requirements.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I change employers on a 482 visa?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Generally yes, but your new employer must be an approved sponsor and lodge a new nomination for you. Speak to a migration agent before you resign or switch roles.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can my family come with me?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Eligible family members can apply with you or join you later as Subsequent Entrants.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does a 482 visa take?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "It depends on your stream, your occupation and where you are when you apply. Check the Department's processing time guide, or ask us for an estimate.",
          },
        },
      ],
    },
  ],
};

function CheckIcon() {
  return (
    <span className="tk">
      <span className="i" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
    </span>
  );
}

function ArrowRight({ className = 'i s20 go' }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

export default function SidVisa482Page() {
  return (
    <div className={`sid482-preview ${inter.className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/employer-sponsored">Employer-sponsored</Link>
            </li>
            <li>
              <span aria-current="page">Skills in Demand Visa (Subclass 482)</span>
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
                <svg viewBox="0 0 24 24">
                  <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  <rect width="20" height="14" x="2" y="6" rx="2" />
                </svg>
              </span>{' '}
              Employer-sponsored visa
            </span>
            <h1>Skills in Demand Visa (Subclass 482)</h1>
            <p className="lead">
              The Skills in Demand visa (subclass 482) lets an approved Australian employer sponsor
              you to work in Australia for up to 4 years (5 years for Hong Kong passport holders).
              It&apos;s for employers who can&apos;t find a suitably skilled Australian for the
              role. For many workers, it&apos;s also the first step towards permanent residency.
            </p>
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a Consultation <ArrowRight />
              </Link>
              <a className="btn btn-light" href="#eligibility">
                Check eligibility <ArrowRight />
              </a>
            </div>
            <p className="reassure">
              <span className="i s16" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>{' '}
              Not sure if you qualify? Book a consultation with our migration agents.
            </p>
          </div>
        </div>
      </section>

      {/* What Is the Skills in Demand (482) Visa? + Quick Facts */}
      <section className="sec">
        <div className="wrap">
          <div className="two">
            <div>
              <h2 className="lh">What Is the Skills in Demand (482) Visa?</h2>
              <p className="body">
                If an Australian business needs a skilled person and can&apos;t find one locally,
                the Skills in Demand (SID) visa lets them bring that person in from overseas, or
                keep someone already in Australia. It replaced the old Temporary Skill Shortage (TSS)
                visa on 7 December 2024.
              </p>
              <p className="body">Here is how it works in simple terms:</p>
              <ol className="mini">
                <li>
                  <span className="n">1</span>
                  <span>Your employer becomes an approved sponsor.</span>
                </li>
                <li>
                  <span className="n">2</span>
                  <span>They nominate you for a specific role.</span>
                </li>
                <li>
                  <span className="n">3</span>
                  <span>You apply for the visa.</span>
                </li>
              </ol>
              <p className="body">
                <strong>You can&apos;t apply on your own. The employer comes first.</strong>
              </p>
              <p className="body">
                Once you&apos;re in, you can work full-time in your nominated role and bring
                eligible family members with you.
              </p>
            </div>

            <aside className="card glance qf">
              <h3>Quick facts</h3>
              <dl>
                <div>
                  <dt>Visa type</dt>
                  <dd>Temporary, employer-sponsored</dd>
                </div>
                <div>
                  <dt>Stay</dt>
                  <dd>Up to 4 years (5 for Hong Kong passport holders)</dd>
                </div>
                <div>
                  <dt>Cost</dt>
                  <dd>From AUD $4,015</dd>
                </div>
                <div>
                  <dt>Processing time</dt>
                  <dd>
                    Varies by stream and application. Check the Department&apos;s{' '}
                    <a
                      className="tlink"
                      href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      processing time guide
                    </a>
                    .
                  </dd>
                </div>
                <div>
                  <dt>PR pathway</dt>
                  <dd>
                    <Link className="tlink" href="/employer-sponsored/ens-186-trt">
                      Employer Nomination Scheme (subclass 186)
                    </Link>
                  </dd>
                </div>
              </dl>
              <div className="qf-cta">
                <p>Not sure if you qualify?</p>
                <Link className="btn btn-primary" href="/book-an-appointment">
                  Book a Consultation <ArrowRight />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* The Four 482 Visa Streams */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>The Four 482 Visa Streams</h2>
            <p className="lede">
              The 482 has several streams, so the right one depends on your job, salary and
              employer.
            </p>
          </div>
          <div className="grid g2">
            <article className="card why">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </span>
              </span>
              <h3>Core Skills stream</h3>
              <p>
                Your occupation must be on the Core Skills Occupation List (CSOL). Most applicants
                use this one. The salary threshold is $79,423 for nominations lodged from 1 July
                2026 to 30 June 2027.
              </p>
            </article>
            <article className="card why">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </span>
              </span>
              <h3>Specialist Skills stream</h3>
              <p>
                For higher-paid roles in ANZSCO Major Groups 1, 2, 4, 5 or 6. The salary threshold
                is $146,576. Technicians and trades workers, machinery operators and drivers, and
                labourers can&apos;t use this stream.
              </p>
            </article>
            <article className="card why">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="m9 15 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <h3>Labour Agreement stream</h3>
              <p>
                For workers nominated by employers who have a labour agreement with the Australian
                Government.
              </p>
            </article>
            <article className="card why">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
              </span>
              <h3>Subsequent Entrant</h3>
              <p>
                For family members of 457 or 482 visa holders who want to join them in Australia.
              </p>
            </article>
          </div>
          <p className="note">
            <span className="i s20" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span>
              Salary thresholds are indexed every 1 July. The one that applies is the one in force
              on the day your employer lodges the nomination.
            </span>
          </p>
        </div>
      </section>

      {/* Am I Eligible for the 482 Visa? */}
      <section className="sec">
        <div className="wrap">
          <div id="eligibility" />
          <div className="shd">
            <h2>Am I Eligible for the 482 Visa?</h2>
            <p className="lede">
              You&apos;re likely on the right track if you can tick these boxes:
            </p>
          </div>
          <div className="two eq">
            <div className="card elig">
              <ul className="ticks">
                <li>
                  <CheckIcon />
                  <span>An approved sponsor has nominated you for an eligible role</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Your occupation fits the stream you&apos;re applying under</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    You have the skills, qualifications and at least one year of relevant work
                    experience in the last five years
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>You meet the English language requirements</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    Your salary is at or above the market rate and the stream&apos;s threshold
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>You meet health and character requirements</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>You hold adequate health insurance in Australia</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>
                    You&apos;re willing to comply with Australian laws and your visa conditions
                  </span>
                </li>
              </ul>
            </div>
            <div className="stack">
              <div className="callout">
                <h3>Applying as a family member?</h3>
                <p>
                  You&apos;ll need to be an eligible family member of a 457 or 482 visa holder.
                </p>
              </div>
              <div className="callout">
                <h3>Don&apos;t have a sponsor yet?</h3>
                <p>
                  The 482 usually isn&apos;t the place to start. Your employer must be an approved
                  sponsor (or apply to become one) and lodge a nomination before you can apply. If
                  you&apos;re still looking for a sponsor, our team can talk through your options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of the Skills in Demand Visa */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Benefits of the Skills in Demand Visa</h2>
            <p className="lede">Why do so many skilled workers choose this visa?</p>
          </div>
          <div className="flexc">
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                </span>
              </span>
              <p>Live and work in Australia for up to 4 years, or 5 if you hold a Hong Kong passport</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Bring your family.</strong> Eligible partners and children can come with
                you.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                  </svg>
                </span>
              </span>
              <p>Travel in and out of Australia while your visa is valid</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>
                </span>
              </span>
              <p>Build Australian work experience in your skilled occupation</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <p>Access the healthcare system through private cover or insurance arrangements</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z" />
                  </svg>
                </span>
              </span>
              <p>Choose where to live, whether that&apos;s a major city or a regional area</p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </span>
              </span>
              <p>A possible pathway to permanent residency through the subclass 186 visa</p>
            </article>
          </div>
        </div>
      </section>

      {/* How to Apply for the 482 Visa */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>How to Apply for the 482 Visa</h2>
            <p className="lede">
              The process has three parts, and your employer is involved in two of them.
            </p>
          </div>
          <div className="grid g3 steps">
            <article className="card stepx">
              <span className="n">01</span>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
              </span>
              <h3>Sponsorship</h3>
              <p>
                Your employer becomes an approved Standard Business Sponsor. Approval lasts five
                years.
              </p>
            </article>
            <article className="card stepx">
              <span className="n">02</span>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <path d="m9 14 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <h3>Nomination</h3>
              <p>
                Your employer nominates your role. The Department checks the occupation, the salary
                against the threshold and the market rate, and whether the position is genuine.
              </p>
            </article>
            <article className="card stepx">
              <span className="n">03</span>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="m9 15 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <h3>Visa application</h3>
              <p>
                You apply with your identity, qualification and work experience documents, plus
                English test results, health checks and police certificates where required.
              </p>
            </article>
          </div>

          <h3 className="sub3">Your Step-by-Step Roadmap</h3>
          <ol className="road">
            <li>
              <span className="n">1</span>
              <span>Confirm your occupation and which stream fits.</span>
            </li>
            <li>
              <span className="n">2</span>
              <span>Secure sponsorship from an approved employer.</span>
            </li>
            <li>
              <span className="n">3</span>
              <span>Make sure your employer lodges a valid nomination.</span>
            </li>
            <li>
              <span className="n">4</span>
              <span>Gather your identity, qualification and work experience documents.</span>
            </li>
            <li>
              <span className="n">5</span>
              <span>Take an English test if required.</span>
            </li>
            <li>
              <span className="n">6</span>
              <span>Complete health and character checks.</span>
            </li>
            <li>
              <span className="n">7</span>
              <span>Create or log in to your ImmiAccount.</span>
            </li>
            <li>
              <span className="n">8</span>
              <span>Submit your application and pay the visa fee.</span>
            </li>
            <li>
              <span className="n">9</span>
              <span>Respond to any requests for more information.</span>
            </li>
            <li>
              <span className="n">10</span>
              <span>Once granted, start your role under your visa conditions.</span>
            </li>
          </ol>

          <p className="note">
            <span className="i s20" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span>
              Small mistakes in an application can mean delays or refusals, so it&apos;s worth
              getting a migration agent to review it before it goes in. We check your occupation,
              salary and stream before anything is lodged.
            </span>
          </p>
        </div>
      </section>

      {/* How Long Can You Stay on a 482 Visa? */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>How Long Can You Stay on a 482 Visa?</h2>
            <p className="lede">How long you can stay depends on the stream you apply under.</p>
          </div>
          <div className="grid g4">
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Up to 4 years</strong> for most applicants
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Up to 5 years</strong> for Hong Kong passport holders
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Labour Agreement stream:</strong> up to 4 years, depending on the terms of
                the agreement
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Subsequent Entrants:</strong> for as long as the primary visa remains valid
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Can You Get Permanent Residency from a 482 Visa? */}
      <section className="sec">
        <div className="wrap">
          <div className="two">
            <div>
              <h2 className="lh">Can You Get Permanent Residency from a 482 Visa?</h2>
              <p className="body">
                Yes, for many people. If you&apos;re on the Core Skills stream, you may be able to
                move to permanent residency through the{' '}
                <Link className="tlink" href="/employer-sponsored/ens-186-trt">
                  Employer Nomination Scheme (subclass 186)
                </Link>
                , Temporary Residence Transition (TRT) stream.
              </p>
              <p className="body">
                <strong>In general, you&apos;ll need to:</strong>
              </p>
              <ul className="ticks">
                <li>
                  <CheckIcon />
                  <span>Have worked full-time for your sponsoring employer for two years</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Be under 45 (or meet an age exemption)</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Have at least Competent English</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Meet health and character requirements</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Be nominated by your employer for an eligible occupation</span>
                </li>
              </ul>
              <p className="body">
                The 186 visa gives you permanent residency, with full work and study rights, access
                to Medicare, and a pathway to citizenship.
              </p>
            </div>
            <div className="stack">
              <div className="callout">
                <h3>Planning to stay long term?</h3>
                <p>
                  Talk to us early. The choices you make on your 482, such as your role, employer
                  and salary, can affect your PR options later.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 482 Visa Processing Times */}
      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">482 Visa Processing Times</h2>
            <p className="body">
              Processing times change often, and they depend on your stream, your occupation, and
              where you are when you apply.
            </p>
            <div className="card elig">
              <p className="body">
                The Department currently prioritises 482 applications under Ministerial Direction
                121. It is processing:
              </p>
              <ul className="ticks">
                <li>
                  <CheckIcon />
                  <span>
                    Applications in the Construction, Healthcare, Teaching, Agriculture,
                    Aquaculture, Fishing and Resources sectors, or in Australia&apos;s law
                    enforcement and defence interests
                  </span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Applications in the Specialist Skills stream</span>
                </li>
                <li>
                  <CheckIcon />
                  <span>Applications from people who were in Australia when they lodged</span>
                </li>
              </ul>
            </div>
            <p className="body">
              Applications from people outside Australia, and applications that are not prioritised,
              may take longer.
            </p>
            <p className="body">
              For the latest estimates, use the Department of Home Affairs{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times"
                target="_blank"
                rel="noopener noreferrer"
              >
                visa processing time guide
              </a>
              . It&apos;s a guide only and may not reflect your own application. We can give you a
              realistic timeline once we know your situation.
            </p>
          </div>
        </div>
      </section>

      {/* How Much Does the 482 Visa Cost? */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>How Much Does the 482 Visa Cost?</h2>
          </div>
          <div className="dtable" role="table" aria-label="482 visa costs">
            <div className="dh" role="row">
              <div role="columnheader">Item</div>
              <div role="columnheader">Cost (from 1 July 2026)</div>
              <div role="columnheader">Who usually pays</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Visa application charge: main applicant (Core Skills, Specialist Skills, Labour
                Agreement)
              </div>
              <div className="c1" role="cell" data-l="Cost (from 1 July 2026)">
                From AUD $4,015
              </div>
              <div className="c2" role="cell" data-l="Who usually pays">
                Usually the worker
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Subsequent Entrant visa
              </div>
              <div className="c1" role="cell" data-l="Cost (from 1 July 2026)">
                From AUD $4,015
              </div>
              <div className="c2" role="cell" data-l="Who usually pays">
                Usually the worker
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Additional applicant aged 18 or over
              </div>
              <div className="c1" role="cell" data-l="Cost (from 1 July 2026)">
                AUD $4,015 each
              </div>
              <div className="c2" role="cell" data-l="Who usually pays">
                Usually the worker
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Additional applicant under 18
              </div>
              <div className="c1" role="cell" data-l="Cost (from 1 July 2026)">
                AUD $1,005 each
              </div>
              <div className="c2" role="cell" data-l="Who usually pays">
                Usually the worker
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Skilling Australians Fund (SAF) levy: business turnover under $10 million
              </div>
              <div className="c1" role="cell" data-l="Cost (from 1 July 2026)">
                AUD $1,200 per year of visa
              </div>
              <div className="c2" role="cell" data-l="Who usually pays">
                The employer
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                SAF levy: business turnover of $10 million or more
              </div>
              <div className="c1" role="cell" data-l="Cost (from 1 July 2026)">
                AUD $1,800 per year of visa
              </div>
              <div className="c2" role="cell" data-l="Who usually pays">
                The employer
              </div>
            </div>
          </div>

          <div className="card elig good">
            <h3>Good to know:</h3>
            <ul className="ticks">
              <li>
                <CheckIcon />
                <span>The SAF levy is paid by the employer and can&apos;t be passed on to you.</span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  From 1 July 2026, a lower visa cost applies to eligible Pacific Island and
                  Timor-Leste citizens.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  English tests, health checks, police certificates and biometrics cost extra.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>Sponsorship and nomination fees are paid by the employer.</span>
              </li>
              <li>
                <CheckIcon />
                <span>The Department&apos;s Visa Pricing Estimator will show your exact cost.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Work With Bansal Immigration on Your 482 Visa? */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Why Work With Bansal Immigration on Your 482 Visa?</h2>
            <p className="lede">
              A 482 application involves two parties, a tight set of rules, and a lot of paperwork.
              We guide both sides.
            </p>
          </div>
          <div className="grid g4">
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <p>
                Registered migration agents who check your occupation, salary and stream before
                anything is lodged
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
              </span>
              <p>
                Support for workers and employers, so the sponsorship, nomination and visa run
                smoothly together
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  </svg>
                </span>
              </span>
              <p>
                Clear advice, no jargon. We tell you what&apos;s realistic, and what to do if
                something isn&apos;t.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 22h18" />
                    <path d="M6 18v-7" />
                    <path d="M10 18v-7" />
                    <path d="M14 18v-7" />
                    <path d="M18 18v-7" />
                    <path d="M12 2 20 7H4z" />
                  </svg>
                </span>
              </span>
              <p>Offices in Melbourne and Adelaide, with online consultations available</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Skills in Demand Visa (482) FAQs</h2>
          </div>
          <Sid482FaqAccordion />
        </div>
      </section>

      {/* Related visa guides */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Related visa guides</h2>
          </div>
          <div className="tools">
            <Link className="card tool" href="/employer-sponsored/ens-186-trt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>
                </span>
              </span>
              <h3>Employer Nomination Scheme (subclass 186)</h3>
              <span className="go2" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
            <Link className="card tool" href="/employer-sponsored">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </span>
              </span>
              <h3>Employer-sponsored visas</h3>
              <span className="go2" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
            <Link className="card tool" href="/book-an-appointment">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 2v4" />
                    <path d="M16 2v4" />
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M3 10h18" />
                    <path d="m9 16 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <h3>Book a consultation</h3>
              <span className="go2" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA + Request a call back form */}
      <section className="sec dark final">
        <div className="wrap">
          <h2>Book your consultation today, or request a call back using the form below.</h2>
          <div className="btnrow">
            <Link className="btn btn-gold" href="/book-an-appointment">
              Book a Consultation <ArrowRight />
            </Link>
            <a className="btn btn-light" href="tel:+61396021330">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>{' '}
              Call +61 3 9602 1330
            </a>
          </div>
          <Sid482CallbackForm />
        </div>
      </section>
    </div>
  );
}
