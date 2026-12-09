import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { ENS_186_PAGE_SEO, buildEns186PageMetadata } from '@/lib/seo/ens186PageSeo';
import { ORG_ID, SITE_ORIGIN, WEBSITE_ID } from '@/lib/site/offices';
import Ens186FaqClient, { type Ens186FaqItem } from './Ens186FaqClient';
import './ens186-preview.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = buildEns186PageMetadata();

const FAQ_ITEMS: Ens186FaqItem[] = [
  {
    id: 'sf0',
    question: 'What is the 186 visa in Australia?',
    answer:
      'The 186 visa, or Employer Nomination Scheme visa, is a permanent residence visa for skilled workers nominated by an Australian employer. It has three streams: Temporary Residence Transition, Direct Entry and Labour Agreement.',
  },
  {
    id: 'sf1',
    question: 'Is the 186 visa a PR visa?',
    answer: 'Yes. It is a permanent visa from the day it is granted, so you become a permanent resident.',
  },
  {
    id: 'sf2',
    question: 'Who can apply for the 186 visa?',
    answer:
      'You need an approved employer to nominate you, plus the requirements of your stream. For TRT that means 2 years of eligible sponsored work in the last 3. For Direct Entry it means a CSOL occupation, a positive skills assessment and 3 years of relevant experience.',
  },
  {
    id: 'sf3',
    question: 'Can I get a 186 visa without working on a 482 first?',
    answer:
      'Yes, through the Direct Entry stream. You still need a nominating employer, a skills assessment and 3 years of relevant experience.',
  },
  {
    id: 'sf4',
    question: 'How long do I need to work on a 482 before applying for the 186 TRT?',
    answer:
      'You need 2 years of eligible sponsored work in the 3 years before you apply. Your nomination must also be approved in the 6 months before you lodge.',
  },
  {
    id: 'sf5',
    question: 'What is the difference between 186 TRT and Direct Entry?',
    answer:
      'TRT is for people already working in Australia on a 457 or 482 visa. Direct Entry is for skilled workers without that sponsored work history, and it needs a skills assessment.',
  },
  {
    id: 'sf6',
    question: 'What is the minimum salary for the 186 visa in 2026 to 2027?',
    answer:
      'At least AUD $79,423 and at least the market salary rate for your role, whichever is higher. This applies to nominations lodged from 1 July 2026.',
  },
  {
    id: 'sf7',
    question: 'What is the age limit for the 186 visa, and can I apply if I am over 45?',
    answer:
      'You must be under 45 when you lodge the visa application. If you are 45 or older you may still qualify under an exemption, such as the TRT high income exemption or the regional medical practitioner exemption.',
  },
  {
    id: 'sf8',
    question: 'What English level do I need for the 186 visa?',
    answer:
      'Competent English, which means IELTS 6 in each band or an equivalent accepted test score. Holders of a valid UK, USA, Canadian, New Zealand or Irish passport are exempt.',
  },
  {
    id: 'sf9',
    question: 'Do I need a skills assessment for the 186 visa?',
    answer:
      'Direct Entry applicants need one, and it must be no more than 3 years old unless an exemption applies. TRT applicants generally do not.',
  },
  {
    id: 'sf10',
    question: 'How much does the 186 visa cost in 2026?',
    answer:
      'The main applicant visa charge is AUD $6,140. Each additional adult costs AUD $3,070 and each child under 18 costs AUD $1,535, and your employer pays the nomination fee and SAF levy on top.',
  },
  {
    id: 'sf11',
    question: 'Who pays for the 186 visa, me or my employer?',
    answer:
      'Your employer must pay the SAF levy and cannot recover it from you. The visa application charge can be paid by you or your employer.',
  },
  {
    id: 'sf12',
    question: 'How long does the 186 visa take to process?',
    answer:
      'There is no fixed time, and Home Affairs publishes updated figures every month. Check the live processing times tool before you plan around a date.',
  },
  {
    id: 'sf13',
    question: 'Can I apply for the 186 visa from outside Australia?',
    answer: 'Yes. You can lodge from inside or outside Australia.',
  },
  {
    id: 'sf14',
    question: 'Do I lodge the nomination and the visa at the same time?',
    answer:
      'You can. Otherwise, your visa application must be lodged within 6 months of the nomination being approved.',
  },
  {
    id: 'sf15',
    question: 'Can I include my partner and children in my 186 application?',
    answer: 'Yes. Eligible partners and dependent children can be included, and the visa charge applies for each person.',
  },
  {
    id: 'sf16',
    question: 'Can I change employer after my 186 visa is granted?',
    answer:
      'Home Affairs says it expects you to work for your nominating employer for at least 2 years. Get advice before you resign.',
  },
  {
    id: 'sf17',
    question: 'Can I apply for a 186 if I hold a 491 or 494 visa?',
    answer: 'Generally you must have held that visa for at least 3 years before you apply, unless special circumstances apply.',
  },
  {
    id: 'sf18',
    question: 'Why was my 186 nomination refused?',
    answer:
      'Common reasons include a role that is not genuine or full-time, pay below the market rate, a business that cannot show it is operating, or adverse information about the employer. If the nomination is refused, the visa cannot be granted.',
  },
  {
    id: 'sf19',
    question: 'Can I travel after my 186 visa is granted?',
    answer:
      'Yes. You get a 5-year travel facility, and after that you need a Resident Return visa to re-enter as a permanent resident unless you are a citizen.',
  },
  {
    id: 'sf20',
    question: 'Can I get Medicare on a 186 visa?',
    answer: 'Yes. Permanent residents can enrol in Medicare.',
  },
  {
    id: 'sf21',
    question: 'Can I become an Australian citizen after the 186 visa?',
    answer:
      'Yes. Once you meet the residence requirements for citizenship, you can apply. Check the Home Affairs citizenship pages for the current rules.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${ENS_186_PAGE_SEO.canonical}#webpage`,
      url: ENS_186_PAGE_SEO.canonical,
      name: ENS_186_PAGE_SEO.h1,
      description: ENS_186_PAGE_SEO.description,
      inLanguage: 'en-AU',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}${ENS_186_PAGE_SEO.openGraphImage}`,
        width: ENS_186_PAGE_SEO.openGraphImageWidth,
        height: ENS_186_PAGE_SEO.openGraphImageHeight,
      },
      breadcrumb: { '@id': `${ENS_186_PAGE_SEO.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${ENS_186_PAGE_SEO.canonical}#breadcrumb`,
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
          name: 'Employer Nomination Scheme (ENS) Subclass 186 Visa',
          item: 'https://www.bansalimmigration.com.au/employer-sponsored/employer-nomination-scheme-visa-subclass-186',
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

function ArrowRightIcon() {
  return (
    <span className="i s20 go" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

function TickIcon() {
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

function CrossIcon() {
  return (
    <span className="tk">
      <span className="i" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </span>
    </span>
  );
}

export default function EmployerNominationScheme186Page() {
  return (
    <div className={`ens186-preview ${inter.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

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
              <span aria-current="page">Employer Nomination Scheme (ENS) Subclass 186 Visa</span>
            </li>
          </ol>
        </div>
      </nav>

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
            <h1>Employer Nomination Scheme (ENS) Subclass 186 Visa</h1>
            <p className="lead">
              The Employer Nomination Scheme (subclass 186) is a permanent residence visa for skilled
              workers nominated by an approved Australian employer.
            </p>
            <p className="lead">
              Some applicants already work in Australia on a temporary skilled visa. Others apply
              from overseas. Your stream depends on your work history, occupation and employer.
            </p>
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a Consultation <ArrowRightIcon />
              </Link>
              <a className="btn btn-light" href="#eligibility">
                Check eligibility <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="narrow">
            <div className="callout big">
              <p>
                <strong>Quick answer:</strong> The 186 visa lets you live and work in Australia
                permanently. Your employer lodges a nomination, then you lodge the visa application.
                There are three streams: Temporary Residence Transition (TRT), Direct Entry and
                Labour Agreement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>At a glance</h2>
          </div>
          <div className="dtable plain cols2 nohead" role="table">
            <div className="dh" role="row">
              <div role="columnheader"></div>
              <div role="columnheader"></div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Visa type
              </div>
              <div className="c1" role="cell">
                Permanent, employer-sponsored
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Duration
              </div>
              <div className="c1" role="cell">
                Permanent
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Main applicant visa charge
              </div>
              <div className="c1" role="cell">
                AUD $6,140 (from 1 July 2026)
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Processing time
              </div>
              <div className="c1" role="cell">
                No fixed time. See{' '}
                <a className="tlink" href="#processing">
                  processing times
                </a>
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Pathway
              </div>
              <div className="c1" role="cell">
                Australian citizenship
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Minimum salary
              </div>
              <div className="c1" role="cell">
                AUD $79,423, or the market rate if higher
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Age
              </div>
              <div className="c1" role="cell">
                Under 45 at application, unless exempt
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                English
              </div>
              <div className="c1" role="cell">
                Competent English, unless you hold an exempt passport
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Overview</h2>
            <p className="body">
              The 186 visa has two steps. Your employer lodges a nomination for the position, then
              you lodge your visa application. You can apply from inside or outside Australia.
            </p>
          </div>
          <div className="grid g3 streams3">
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
                <strong>Transition stream.</strong> For people already working in Australia on a 457
                or 482 visa who want to move to permanent residence with an approved sponsor.
              </p>
            </article>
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
              <p>
                <strong>Direct Entry stream.</strong> For skilled workers who have not worked in
                Australia on a 457, 482 or similar visa, or who are sponsored directly for their
                skills and qualifications. No sponsored work history in Australia is needed.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="m9 15 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Agreement stream.</strong> For workers whose employer has a labour
                agreement with the Australian Government.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>The three streams</h2>
          </div>
          <div className="dtable plain cols4" role="table">
            <div className="dh" role="row">
              <div role="columnheader"></div>
              <div role="columnheader">Temporary Residence Transition</div>
              <div role="columnheader">Direct Entry</div>
              <div role="columnheader">Agreement</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Best for
              </div>
              <div className="c1" role="cell" data-l="Temporary Residence Transition">
                457 or 482 holders already working in Australia
              </div>
              <div className="c2" role="cell" data-l="Direct Entry">
                Overseas applicants or people with little sponsored work in Australia
              </div>
              <div className="c3" role="cell" data-l="Agreement">
                Workers under an employer&apos;s labour agreement
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Occupation
              </div>
              <div className="c1" role="cell" data-l="Temporary Residence Transition">
                The occupation you worked in on your temporary visa
              </div>
              <div className="c2" role="cell" data-l="Direct Entry">
                An occupation on the Core Skills Occupation List (CSOL)
              </div>
              <div className="c3" role="cell" data-l="Agreement">
                Covered by the agreement
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Work history
              </div>
              <div className="c1" role="cell" data-l="Temporary Residence Transition">
                2 years of eligible sponsored work in the last 3
              </div>
              <div className="c2" role="cell" data-l="Direct Entry">
                3 years of relevant skilled experience
              </div>
              <div className="c3" role="cell" data-l="Agreement">
                Set by the agreement
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Skills assessment
              </div>
              <div className="c1" role="cell" data-l="Temporary Residence Transition">
                Generally not needed
              </div>
              <div className="c2" role="cell" data-l="Direct Entry">
                Required, unless exempt
              </div>
              <div className="c3" role="cell" data-l="Agreement">
                Depends on the agreement
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Age
              </div>
              <div className="c1" role="cell" data-l="Temporary Residence Transition">
                Under 45, unless exempt
              </div>
              <div className="c2" role="cell" data-l="Direct Entry">
                Under 45, unless exempt
              </div>
              <div className="c3" role="cell" data-l="Agreement">
                Set by the agreement
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div id="eligibility"></div>
          <div className="shd">
            <h2>Do you have what it takes?</h2>
          </div>
          <div className="grid g3">
            <article className="card why path eligx">
              <h3>Every applicant</h3>
              <ul className="ticks">
                <li>
                  <TickIcon />
                  <span>An approved Australian employer nominates you.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>The position is genuine and full-time.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>Pay meets the income threshold and the market salary rate.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>Your employer meets its sponsorship obligations.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>You meet health and character standards.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>You are under 45, or an age exemption applies.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>You show Competent English, or hold an exempt passport.</span>
                </li>
              </ul>
            </article>
            <article className="card why path eligx">
              <h3>Transition stream also needs</h3>
              <ul className="ticks">
                <li>
                  <TickIcon />
                  <span>A 457, 482 or eligible bridging visa.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>Two years of full-time sponsored work in the last three years.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>A role consistent with the occupation you were sponsored for.</span>
                </li>
              </ul>
            </article>
            <article className="card why path eligx">
              <h3>Direct Entry also needs</h3>
              <ul className="ticks">
                <li>
                  <TickIcon />
                  <span>An occupation on the relevant skilled list.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>A positive skills assessment.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>At least 3 years of relevant work experience.</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Eligibility in detail</h2>
          </div>
          <div className="grid g2">
            <article className="card why path eligx">
              <h3>The employer must</h3>
              <ul className="ticks">
                <li>
                  <TickIcon />
                  <span>Run an active, lawful business in Australia.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>Have a genuine need for the role.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>Be able to employ you for at least two years.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>
                    Follow immigration and workplace laws, with no adverse information about the
                    business.
                  </span>
                </li>
              </ul>
            </article>
            <article className="card why path eligx">
              <h3>The position must</h3>
              <ul className="ticks">
                <li>
                  <TickIcon />
                  <span>Be full-time and ongoing.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>Pay at least the income threshold and the market rate.</span>
                </li>
                <li>
                  <TickIcon />
                  <span>Carry conditions no worse than an Australian would receive.</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Temporary Residence Transition requirements</h2>
            <p className="body">You must:</p>
            <ul className="ticks">
              <li>
                <TickIcon />
                <span>Hold a 457 or 482 visa, or an eligible bridging visa.</span>
              </li>
              <li>
                <TickIcon />
                <span>
                  Have worked in eligible sponsored employment for 2 years in the 3 years before you
                  apply.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>Have an employer nomination approved in the 6 months before you apply.</span>
              </li>
              <li>
                <TickIcon />
                <span>Show Competent English, or hold an exempt passport.</span>
              </li>
              <li>
                <TickIcon />
                <span>Be under 45, or exempt.</span>
              </li>
              <li>
                <TickIcon />
                <span>
                  Hold any licence or registration your occupation needs in the state where you will
                  work.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>Meet health and character requirements.</span>
              </li>
            </ul>
            <p className="body">
              Home Affairs says it expects you to work for your nominating employer for at least 2
              years. If you changed employers in the last three years, sponsored work can count from
              the date the new nomination was lodged, provided you started with that employer before
              approval. Read the official{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/employer-nomination-scheme-186/temporary-residence-transition-stream"
                target="_blank"
                rel="noopener noreferrer"
              >
                Transition stream requirements
              </a>
              .
            </p>
            <p className="body">
              You can reach permanent residence through this stream without being formally qualified
              in the occupation. A new skills assessment is generally not needed.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Direct Entry requirements</h2>
            <p className="body">You must:</p>
            <ul className="ticks">
              <li>
                <TickIcon />
                <span>
                  Have an occupation on the{' '}
                  <a
                    className="tlink"
                    href="https://immi.homeaffairs.gov.au/visas/working-in-australia/skill-occupation-list"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Core Skills Occupation List
                  </a>
                  .
                </span>
              </li>
              <li>
                <TickIcon />
                <span>Have a nomination approved in the 6 months before you apply.</span>
              </li>
              <li>
                <TickIcon />
                <span>
                  Have at least 3 years of relevant skilled work experience in the occupation.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>
                  Hold a positive skills assessment that is no more than 3 years old, unless exempt.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>Show Competent English, unless exempt.</span>
              </li>
              <li>
                <TickIcon />
                <span>Be under 45, or exempt.</span>
              </li>
              <li>
                <TickIcon />
                <span>
                  Hold any licence or registration your occupation needs where the job is located.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>Meet health and character requirements.</span>
              </li>
            </ul>
            <p className="body">
              You do not need two years on a 482 first. Some CSOL occupations carry extra conditions,
              such as salary or business type.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Agreement stream</h2>
            <p className="body">
              If your employer has a labour agreement, the agreement sets your occupation, work
              history and any concessions. Ask your employer whether one exists before you choose
              another stream.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Salary requirements for 2026 to 2027</h2>
            <p className="lede">Your pay must meet two tests. The higher one applies.</p>
          </div>
          <div className="dtable plain cols3" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Threshold</div>
              <div role="columnheader">Amount</div>
              <div role="columnheader">Use</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Core Skills Income Threshold (CSIT)
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $79,423
              </div>
              <div className="c2" role="cell" data-l="Use">
                Minimum for nominations lodged from 1 July 2026. The previous figure was AUD
                $76,515.
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Annual market salary rate (AMSR)
              </div>
              <div className="c1" role="cell" data-l="Amount">
                Varies by role and location
              </div>
              <div className="c2" role="cell" data-l="Use">
                What an Australian would earn for equivalent full-time work at the same workplace
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Fair Work high income threshold
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $190,100 (1 July 2026 to 30 June 2027)
              </div>
              <div className="c2" role="cell" data-l="Use">
                Used for the TRT high income age exemption
              </div>
            </div>
          </div>
          <div className="narrow after-t">
            <p className="body">
              Older sites use the name &ldquo;TSMIT&rdquo;. It is the earlier name for the same
              figure and still appears for regional visas.
            </p>
            <p className="body">
              Salary counts base pay and guaranteed allowances. Non-monetary benefits, bonuses that
              are not guaranteed and overtime that is not guaranteed do not count. Superannuation is
              paid on top.
            </p>
            <div className="callout">
              <h3>Example:</h3>
              <p>
                the CSIT is AUD $79,423, but local staff in the same role earn AUD $88,000. An offer
                of AUD $85,000 passes the CSIT and fails the market test.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Age limit and exemptions</h2>
          </div>
          <div className="narrow">
            <p className="body">
              You must be under 45 when you lodge the visa application. Age is checked at
              application, so turning 45 while it is processed does not rule you out.
            </p>
          </div>
          <div className="dtable plain cols2" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Exemption</div>
              <div role="columnheader">Key condition</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                High income earner (TRT)
              </div>
              <div className="c1" role="cell" data-l="Key condition">
                2 years of eligible sponsored work in the 3 years before applying, with earnings in
                each year at least the Fair Work high income threshold
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Regional medical practitioner (TRT)
              </div>
              <div className="c1" role="cell" data-l="Key condition">
                Worked as a medical practitioner in a designated regional area for at least 2 years
                in the 3 years before applying
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Senior academic
              </div>
              <div className="c1" role="cell" data-l="Key condition">
                Nominated by an Australian university as a senior academic
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Scientist, researcher or technical specialist
              </div>
              <div className="c1" role="cell" data-l="Key condition">
                Nominated by a government scientific agency at skill level 1 or 2
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                New Zealand family or special category holder
              </div>
              <div className="c1" role="cell" data-l="Key condition">
                Held a subclass 444 or 461 visa and worked for the nominating employer for at least 2
                of the last 3 years
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Labour agreement concession
              </div>
              <div className="c1" role="cell" data-l="Key condition">
                The agreement allows workers aged 45 or over
              </div>
            </div>
          </div>
          <div className="narrow after-t">
            <p className="body">
              Each exemption has detailed conditions. Check them on the Home Affairs page before
              relying on one.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">English requirements</h2>
            <p className="body">You show Competent English with one of these:</p>
            <ul className="ticks">
              <li>
                <TickIcon />
                <span>
                  IELTS 6 in each of speaking, reading, listening and writing, taken within 3 years
                  before you apply.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>An equivalent score on another test Home Affairs accepts.</span>
              </li>
              <li>
                <TickIcon />
                <span>A valid passport from the UK, USA, Canada, New Zealand or Ireland.</span>
              </li>
            </ul>
            <p className="body">
              There is no other English exemption for the TRT or Direct Entry streams. Earlier
              exemptions for high earnings and for five years of English-language study have been
              removed.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Skills assessment</h2>
            <p className="body">
              Direct Entry applicants need a positive assessment from the authority named for their
              occupation, obtained before lodging. A skills assessment made for a 485 visa is not
              accepted. TRT applicants generally do not need one.
            </p>
            <p className="body">
              We can identify the right authority, prepare the documents and lodge the assessment. A
              separate professional fee applies, plus the assessing authority&apos;s fee.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Why choose this pathway?</h2>
          </div>
          <div className="flexc">
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <path d="M4 22v-7" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Permanent residence in Australia.</strong> You hold a permanent visa from
                the day of grant, with no renewal and no end date.
              </p>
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
              <p>
                <strong>Live and work anywhere in Australia.</strong> You are not tied to a state or
                region, and you can change jobs or cities as your life changes.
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
                <strong>Include eligible family members.</strong> Your partner and dependent children
                can be part of the same application, so the family is granted together.
              </p>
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
              <p>
                <strong>Medicare access.</strong> As a permanent resident you can enrol in
                Australia&apos;s public health system.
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
              <p>
                <strong>A route to citizenship.</strong> After you meet the residence rules, you can
                apply to become an Australian citizen.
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
              <p>
                <strong>Five years of travel.</strong> Your visa lets you leave and re-enter
                Australia freely for five years after grant.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>No 457 or 482 needed first (Direct Entry).</strong> If you qualify, you can
                apply straight away without years of sponsored work in Australia.
              </p>
            </article>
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
              <p>
                <strong>Apply from overseas (Direct Entry).</strong> You do not need to be in
                Australia to lodge, which suits employers recruiting offshore.
              </p>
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
              <p>
                <strong>Stay with your sponsor while you wait (TRT).</strong> You keep working for
                your employer in Australia while the application is processed.
              </p>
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
              <p>
                <strong>Stability.</strong> A permanent visa removes the stress of expiry dates and
                repeat temporary applications.
              </p>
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
                <strong>Sponsor family later.</strong> Once settled, you may be able to sponsor
                eligible family members for permanent residence.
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
                <strong>Secure your family&apos;s future.</strong> Permanent status gives your
                partner and children long-term residency, schooling and work rights.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>How to apply</h2>
          </div>
          <div className="grid g2">
            <article className="card why path eligx">
              <span className="stp">Step A</span>
              <h3>Your employer lodges the nomination</h3>
              <ol className="road one">
                <li>
                  <span className="n">1</span>
                  <span>Confirm the occupation and stream.</span>
                </li>
                <li>
                  <span className="n">2</span>
                  <span>Set a salary that meets the CSIT and the market rate.</span>
                </li>
                <li>
                  <span className="n">3</span>
                  <span>
                    Gather business evidence: lawful operation, genuine need and the ability to pay
                    for 2 years.
                  </span>
                </li>
                <li>
                  <span className="n">4</span>
                  <span>Lodge the nomination and pay the nomination fee and SAF levy.</span>
                </li>
              </ol>
            </article>
            <article className="card why path eligx">
              <span className="stp">Step B</span>
              <h3>You lodge the visa</h3>
              <ol className="road one">
                <li>
                  <span className="n">5</span>
                  <span>Lodge with the nomination, or within 6 months of its approval.</span>
                </li>
                <li>
                  <span className="n">6</span>
                  <span>Add your partner and dependent children.</span>
                </li>
                <li>
                  <span className="n">7</span>
                  <span>Complete health checks and biometrics when asked.</span>
                </li>
                <li>
                  <span className="n">8</span>
                  <span>Reply to any request for more information by the due date.</span>
                </li>
                <li>
                  <span className="n">9</span>
                  <span>
                    Wait for a decision. If the nomination is refused, the visa cannot be granted.
                  </span>
                </li>
              </ol>
            </article>
          </div>

          <h3 className="sub3">Roadmap if you are on a 482 (TRT)</h3>
          <ol className="road one">
            <li>
              <span className="n">1</span>
              <span>Work full-time for your sponsor.</span>
            </li>
            <li>
              <span className="n">2</span>
              <span>Confirm your employer is still an approved sponsor.</span>
            </li>
            <li>
              <span className="n">3</span>
              <span>Your employer lodges the TRT nomination.</span>
            </li>
            <li>
              <span className="n">4</span>
              <span>Prepare employment and experience documents.</span>
            </li>
            <li>
              <span className="n">5</span>
              <span>Meet English, health and character requirements.</span>
            </li>
            <li>
              <span className="n">6</span>
              <span>Lodge the visa through ImmiAccount.</span>
            </li>
            <li>
              <span className="n">7</span>
              <span>Pay the visa and nomination fees.</span>
            </li>
            <li>
              <span className="n">8</span>
              <span>Respond to Department requests.</span>
            </li>
            <li>
              <span className="n">9</span>
              <span>Keep working while you wait.</span>
            </li>
            <li>
              <span className="n">10</span>
              <span>Receive your permanent visa.</span>
            </li>
          </ol>

          <h3 className="sub3">Roadmap if you are applying Direct Entry</h3>
          <ol className="road one">
            <li>
              <span className="n">1</span>
              <span>Confirm your occupation is on the skilled list.</span>
            </li>
            <li>
              <span className="n">2</span>
              <span>Secure a nomination from an approved sponsor.</span>
            </li>
            <li>
              <span className="n">3</span>
              <span>Obtain a valid skills assessment.</span>
            </li>
            <li>
              <span className="n">4</span>
              <span>Prepare proof of work experience and English.</span>
            </li>
            <li>
              <span className="n">5</span>
              <span>Complete health and character checks.</span>
            </li>
            <li>
              <span className="n">6</span>
              <span>Create or log in to ImmiAccount.</span>
            </li>
            <li>
              <span className="n">7</span>
              <span>Lodge the nomination (employer) and visa application.</span>
            </li>
            <li>
              <span className="n">8</span>
              <span>Pay the visa application charge.</span>
            </li>
            <li>
              <span className="n">9</span>
              <span>Track progress and respond to requests.</span>
            </li>
            <li>
              <span className="n">10</span>
              <span>Receive approval and settle permanently.</span>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Documents you will usually need</h2>
          </div>
          <div className="flexc">
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Employer:</strong> ABN and ASIC records, financial statements, evidence of
                trading, organisation chart, licences.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="m9 15 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Position:</strong> employment contract, position description matching the
                occupation&apos;s duties, market salary evidence.
              </p>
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
              <p>
                <strong>Identity:</strong> passports, birth certificates, name change evidence,
                photos.
              </p>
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
              <p>
                <strong>Skills and work:</strong> skills assessment (Direct Entry), qualifications,
                reference letters, payslips, tax and super records.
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
                <strong>English and licensing:</strong> passport or test result, any state
                registration.
              </p>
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
                <strong>Family:</strong> marriage or de facto evidence, children&apos;s birth
                certificates, custody papers.
              </p>
            </article>
            <article className="card why txt">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
              </span>
              <p>
                <strong>Health and character:</strong> health exams and police certificates for
                countries where you lived 12 months or more.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Visa duration</h2>
            <p className="body">
              The 186 is permanent from grant. The 5-year travel facility lets you leave and return
              freely. After it ends you need a Resident Return visa to re-enter as a permanent
              resident, unless you are a citizen.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="narrow">
            <h2 className="lh">Pathway to Australian citizenship</h2>
            <p className="body">
              Permanent residents can apply for citizenship once they meet the residence
              requirements. You sit a citizenship test, provide identity and character documents and
              attend a ceremony. Australia allows dual citizenship, but some countries do not, so
              check your home country&apos;s rules. Current residence rules, fees and timeframes
              are on the Home Affairs citizenship pages.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div id="processing"></div>
          <div className="narrow">
            <h2 className="lh">Processing times</h2>
            <p className="body">
              Home Affairs does not publish one fixed time for this visa. It publishes monthly
              figures for each stream, showing how long recently finalised applications took. These
              figures have moved a lot during 2026. Check the live{' '}
              <a
                className="tlink"
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times"
                target="_blank"
                rel="noopener noreferrer"
              >
                Home Affairs global visa processing times
              </a>{' '}
              before you plan a start date. Your own timing depends on your stream, occupation,
              completeness of documents and checks.
            </p>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Costs</h2>
          </div>
          <div className="dtable plain cols3" role="table">
            <div className="dh" role="row">
              <div role="columnheader">Cost</div>
              <div role="columnheader">Amount</div>
              <div role="columnheader">Who pays</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Nomination fee
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $540
              </div>
              <div className="c2" role="cell" data-l="Who pays">
                Employer
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                SAF levy, turnover under AUD $10 million
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $3,000
              </div>
              <div className="c2" role="cell" data-l="Who pays">
                Employer only
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                SAF levy, turnover AUD $10 million or more
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $5,000
              </div>
              <div className="c2" role="cell" data-l="Who pays">
                Employer only
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Visa charge, main applicant
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $6,140
              </div>
              <div className="c2" role="cell" data-l="Who pays">
                Applicant or employer
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Each additional applicant 18 or over
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $3,070
              </div>
              <div className="c2" role="cell" data-l="Who pays">
                Applicant or employer
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Each additional applicant under 18
              </div>
              <div className="c1" role="cell" data-l="Amount">
                AUD $1,535
              </div>
              <div className="c2" role="cell" data-l="Who pays">
                Applicant or employer
              </div>
            </div>
          </div>
          <div className="narrow after-t">
            <p className="body">
              A second visa charge instalment can apply to adult family members who do not have
              functional English. Confirm the amount on the Home Affairs fee schedule.
            </p>
            <div className="callout">
              <h3>Example:</h3>
              <p>
                a business with turnover under AUD $10 million nominates a worker with a partner and
                one child. The employer pays AUD $3,540 (nomination fee plus levy). The
                family&apos;s visa charge is AUD $10,745. Skills assessments, English tests, health
                checks, police checks, translations and professional fees are extra.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>What employers must do</h2>
          </div>
          <div className="card elig">
            <ul className="ticks">
              <li>
                <TickIcon />
                <span>Pay the SAF levy themselves and never recover it from the worker.</span>
              </li>
              <li>
                <TickIcon />
                <span>Never ask for or accept payment for a nomination.</span>
              </li>
              <li>
                <TickIcon />
                <span>Offer a genuine, full-time role of at least 2 years.</span>
              </li>
              <li>
                <TickIcon />
                <span>Pay the salary that was nominated.</span>
              </li>
              <li>
                <TickIcon />
                <span>Follow immigration and workplace laws.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>186 vs 187, 494 and 190</h2>
          </div>
          <div className="dtable plain cols5 txt5" role="table">
            <div className="dh" role="row">
              <div role="columnheader"></div>
              <div role="columnheader">186</div>
              <div role="columnheader">187</div>
              <div role="columnheader">494</div>
              <div role="columnheader">190</div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Visa type
              </div>
              <div className="c1" role="cell" data-l="186">
                Permanent
              </div>
              <div className="c2" role="cell" data-l="187">
                Permanent
              </div>
              <div className="c3" role="cell" data-l="494">
                Provisional
              </div>
              <div className="c4" role="cell" data-l="190">
                Permanent
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Status
              </div>
              <div className="c1" role="cell" data-l="186">
                Open
              </div>
              <div className="c2" role="cell" data-l="187">
                Closed to most new applicants
              </div>
              <div className="c3" role="cell" data-l="494">
                Open
              </div>
              <div className="c4" role="cell" data-l="190">
                Open
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Nominated by
              </div>
              <div className="c1" role="cell" data-l="186">
                Employer
              </div>
              <div className="c2" role="cell" data-l="187">
                Regional employer
              </div>
              <div className="c3" role="cell" data-l="494">
                Regional employer
              </div>
              <div className="c4" role="cell" data-l="190">
                State or territory
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Where you work
              </div>
              <div className="c1" role="cell" data-l="186">
                Anywhere in Australia
              </div>
              <div className="c2" role="cell" data-l="187">
                Regional Australia
              </div>
              <div className="c3" role="cell" data-l="494">
                Designated regional area
              </div>
              <div className="c4" role="cell" data-l="190">
                Anywhere, with a state commitment
              </div>
            </div>
            <div className="dr" role="row">
              <div className="c0" role="rowheader">
                Points test
              </div>
              <div className="c1" role="cell" data-l="186">
                No
              </div>
              <div className="c2" role="cell" data-l="187">
                No
              </div>
              <div className="c3" role="cell" data-l="494">
                No
              </div>
              <div className="c4" role="cell" data-l="190">
                Yes
              </div>
            </div>
          </div>
          <div className="narrow after-t">
            <p className="body">
              If you hold a 494 or 491 visa, you generally need to have held it for 3 years before
              applying for a 186. Check for exceptions first.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>Recent changes</h2>
          </div>
          <div className="card elig">
            <ul className="ticks">
              <li>
                <TickIcon />
                <span>
                  1 July 2026: the visa application charge rose to AUD $6,140 and the CSIT rose to
                  AUD $79,423.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>
                  December 2024: Direct Entry moved to the Core Skills Occupation List.
                </span>
              </li>
              <li>
                <TickIcon />
                <span>
                  November 2023: the TRT work requirement became 2 years in the last 3, open to 482
                  holders generally.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <h2>Common mistakes</h2>
          </div>
          <div className="card elig c2">
            <ul className="ticks xs">
              <li>
                <CrossIcon />
                <span>
                  <strong>Lodging the visa too late.</strong> Your visa application must follow
                  nomination approval within 6 months. Miss it and your employer has to nominate
                  again and pay the fees again.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Choosing the wrong occupation.</strong> The occupation must match the duties
                  you actually perform, not your job title. A mismatch can lead to refusal of the
                  nomination.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Offering a salary below the market rate.</strong> Meeting the CSIT is not
                  enough. The pay must also match what Australians earn for the same role, or the
                  nomination can fail.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Counting the wrong work towards TRT.</strong> Only eligible sponsored work
                  in the nominated occupation counts toward the 2 years. Check your dates before the
                  nomination is lodged.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Letting your skills assessment or English test lapse.</strong> Both must
                  still be valid when you apply. Book renewals early.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Waiting until you are 45.</strong> You must be under 45 on the day you
                  lodge, unless exempt. Plan your nomination well ahead of that date.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Applying too early from a 494 or 491.</strong> These visa holders
                  generally need to have held that visa for 3 years first. Applying early risks
                  refusal and lost fees.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Missing a licence or registration.</strong> If your occupation needs one in
                  the state where you will work, you must hold it. Trades, health and teaching roles
                  are most affected.
                </span>
              </li>
              <li>
                <CrossIcon />
                <span>
                  <strong>Passing the SAF levy to the worker.</strong> The employer must pay it and
                  cannot recover it from you. Charging for a nomination is unlawful and can affect
                  both the business and your visa.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <h2>FAQs</h2>
          </div>
          <Ens186FaqClient items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="sec dark final cta2">
        <div className="wrap">
          <h2>Talk to us</h2>
          <p className="lead">
            Our registered migration agents check your eligibility, prepare the employer nomination
            and lodge your visa application.
          </p>
          <div className="cta2-info solo2">
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a consultation <ArrowRightIcon />
              </Link>
            </div>
            <ul>
              <li>
                <strong>Melbourne:</strong> Level 8/278 Collins St, +61 3 9602 1330
              </li>
              <li>
                <strong>Adelaide:</strong> Unit 5, 55 Gawler Pl, 08 8317 1340
              </li>
              <li>
                <strong>Philippines:</strong> +63 917 124 1207
              </li>
              <li>
                <strong>Email:</strong> info@bansalimmigration.com.au
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
