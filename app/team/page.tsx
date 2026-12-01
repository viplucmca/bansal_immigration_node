import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import TeamDirectory from '@/components/team/TeamDirectory';
import TeamFaqAccordion from '@/components/team/TeamFaqAccordion';
import TeamProofStrip from '@/components/team/TeamProofStrip';
import OfficeHoursBadge from '@/components/home/OfficeHoursBadge';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import {
  TEAM_LANGUAGE_CARDS,
  TEAM_MARNS,
  TEAM_PAGE_SEO,
  TEAM_PROCESS_STEPS,
  TEAM_REGULATION_TICKS,
} from '@/lib/data/teamPageContent';
import { OFFICES } from '@/lib/site/offices';
import { CONTACT } from '@/lib/nav';

import '../team-preview.css';

const OMARA = 'https://portal.mara.gov.au/search-the-register-of-migration-agents/';

export const metadata: Metadata = {
  title: TEAM_PAGE_SEO.title,
  description: TEAM_PAGE_SEO.description,
  alternates: {
    canonical: TEAM_PAGE_SEO.canonical,
  },
  openGraph: {
    title: TEAM_PAGE_SEO.ogTitle,
    description: TEAM_PAGE_SEO.ogDescription,
    images: ['/img/team/team-bansal-1200x630.jpg', '/img/team/team-bansal-960.jpg'],
    type: 'website',
    url: TEAM_PAGE_SEO.canonical,
  },
};

const teamStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: TEAM_PAGE_SEO.title,
  url: TEAM_PAGE_SEO.canonical,
  mainEntity: {
    '@type': 'LegalService',
    name: 'Bansal Immigration Consultants',
    url: 'https://www.bansalimmigration.com.au',
    telephone: '+61-3-9602-1330',
    email: 'info@bansalimmigration.com.au',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Level 8/278 Collins St',
      addressLocality: 'Melbourne',
      addressRegion: 'VIC',
      postalCode: '3000',
      addressCountry: 'AU',
    },
    employee: TEAM_MARNS.map((row) => ({
      '@type': 'Person',
      name: row.name,
      jobTitle: 'Registered Migration Agent',
      identifier: `MARN: ${row.marn}`,
    })),
  },
};

export default function TeamPage() {
  return (
    <div className="team-preview home-preview">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamStructuredData) }} />

      <nav className="tp-crumbs" aria-label="Breadcrumb">
        <div className={homeContainer}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Our Team</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="hp-hero tp-hero-pg scroll-mt-20">
        <div className={`${homeContainer} relative z-10`}>
          <div className="hp-hero-grid">
            <div>
              <span className="hp-badge">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--hp-navy)]" aria-hidden="true" />
                OMARA-registered migration agents
              </span>
              <h1>{TEAM_PAGE_SEO.h1}</h1>
              <p className="hp-lead">{TEAM_PAGE_SEO.heroLead}</p>
              <div className="hp-btnrow mt-8 flex flex-wrap gap-4">
                <Link href="/book-an-appointment" className="hp-btn-primary">
                  Book a Consultation
                  <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                </Link>
                <a href="#directory" className="hp-btn-light">
                  See our agents
                  <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="tp-heroimg">
              <Image
                src="/img/team/team-bansal-960.jpg"
                alt="The Bansal Immigration team of registered migration agents"
                width={960}
                height={720}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <TeamProofStrip />

      <section className="hp-sec scroll-mt-24" id="directory">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Our agents"
            title="Registered Migration Agents at Bansal Immigration"
            lede="See who helps with which visas, which languages they speak and where they work. Check every registration on the official register."
          />
          <TeamDirectory />
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-24" id="languages">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Languages"
            title="Migration Agents Who Speak Your Language"
            lede="Get visa advice in the language you are most comfortable with. Choose an agent who speaks English, Hindi, Punjabi or Gujarati."
          />
          <ul className="tp-lang-grid mt-12">
            {TEAM_LANGUAGE_CARDS.map((card) => (
              <li key={card.language} className="h-full">
                <article className="hp-card tp-lc h-full">
                  <span className="hp-tile" aria-hidden="true">
                    <card.icon strokeWidth={2} />
                  </span>
                  <h3>{card.language}</h3>
                  <p>{card.agents}</p>
                </article>
              </li>
            ))}
          </ul>
          <div className="hp-after">
            <Link href="/book-an-appointment" className="hp-btn-primary">
              Book a Consultation
              <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="hp-sec scroll-mt-24" id="registered">
        <div className={homeContainer}>
          <div className="tp-two">
            <div>
              <h2 className="tp-lh">Why it matters that your adviser is registered</h2>
              <p className="tp-body">
                In Australia, giving immigration assistance without being a registered migration agent (or a lawyer) is
                an offence. Registered agents must follow the Migration Agents Code of Conduct, keep professional
                indemnity insurance, complete annual continuing professional development and handle client money through
                a client trust account.
              </p>
              <ul className="tp-ticks">
                {TEAM_REGULATION_TICKS.map((tick) => (
                  <li key={tick}>
                    <span className="tp-tk" aria-hidden="true">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>
                    <span>{tick}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="hp-card tp-chk-card">
              <h3>Check us yourself</h3>
              <ol>
                <li>Copy the MARN shown on the agent&apos;s card.</li>
                <li>Open the OMARA register.</li>
                <li>Search the MARN and confirm the status reads Registered.</li>
              </ol>
              <ul className="tp-marns">
                {TEAM_MARNS.map((row) => (
                  <li key={row.name}>
                    {row.name}
                    <span>MARN {row.marn}</span>
                  </li>
                ))}
              </ul>
              <a href={OMARA} target="_blank" rel="noopener noreferrer" className="hp-btn-primary mt-6 inline-flex">
                Search the OMARA register
                <ExternalLink className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-24" id="offices">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Our offices"
            title="Where You Can Meet Our Agents"
            lede="Meet your agent the way that suits you. Visit an office near you, or book a phone or video appointment from anywhere."
          />
          <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-6 md:grid-cols-2 mt-12">
            {OFFICES.map((o) => (
              <article key={o.id} className="hp-card hp-off">
                <div className="hp-off-body">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3>{o.id === 'melbourne' ? 'Melbourne office' : 'Adelaide office'}</h3>
                    <OfficeHoursBadge timeZone={o.timeZone} />
                  </div>
                  <ul>
                    <li>
                      <MapPin aria-hidden="true" />
                      <span>{o.address}</span>
                    </li>
                    <li>
                      <Phone aria-hidden="true" />
                      <a
                        href={`tel:${o.tel}`}
                        className="hp-ot"
                        data-analytics-event="phone_click"
                        data-analytics-location="team_offices"
                      >
                        {o.phone}
                      </a>
                    </li>
                    <li>
                      <Mail aria-hidden="true" />
                      <a
                        href={`mailto:${o.email}`}
                        className="hp-ot break-all"
                        data-analytics-event="email_click"
                        data-analytics-location="team_offices"
                      >
                        {o.email}
                      </a>
                    </li>
                    <li>
                      <Clock aria-hidden="true" />
                      <span>Monday to Friday, 9:30 am to 6:00 pm</span>
                    </li>
                  </ul>
                  <a
                    href={o.hasMap}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hp-btn-outline mt-2 self-start"
                    data-analytics-event="directions_click"
                    data-analytics-location={o.directionsEvent}
                  >
                    Get directions
                    <span className="sr-only"> to the {o.name} (opens in a new tab)</span>
                    <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-auto h-56 border-t border-[var(--hp-line)] bg-[var(--hp-off)]">
                  <iframe
                    title={`Map of the ${o.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&output=embed`}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hp-sec scroll-mt-24" id="how-we-work">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="How it works"
            title="How We Work with You, Step by Step"
            lede="Every client follows the same five steps. You will always know where your case stands."
          />
          <ul className="tp-steps5 mt-12">
            {TEAM_PROCESS_STEPS.map((st) => (
              <li key={st.step}>
                <article className="hp-card tp-stepx h-full">
                  <span className="tp-step-n">{st.step}</span>
                  <span className="hp-tile" aria-hidden="true">
                    <st.icon strokeWidth={2} />
                  </span>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-24" id="faq">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="FAQs"
            title="Frequently asked questions"
            lede="Straight answers about our team."
          />
          <div className="mt-12">
            <TeamFaqAccordion />
          </div>
        </div>
      </section>

      <section className="hp-final scroll-mt-24">
        <div className={homeContainer}>
          <h2>Book a consultation with a registered agent</h2>
          <p className="hp-lead">
            Choose your agent or let us match you. Appointments are in person, by phone or by video.
          </p>
          <div className="hp-btnrow hp-final-actions flex flex-wrap items-center justify-center gap-4">
            <Link href="/book-an-appointment" className="hp-btn-primary">
              Book a Consultation
              <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
            </Link>
            <a
              href={CONTACT.phoneHref}
              className="hp-btn-light"
              data-analytics-event="phone_click"
              data-analytics-location="team_final_cta"
            >
              Call {CONTACT.phone}
            </a>
          </div>
          <p className="fine">
            Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does
            not replace personal advice.
          </p>
        </div>
      </section>
    </div>
  );
}