import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Check,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import AboutFaqAccordion from '@/components/about/AboutFaqAccordion';
import AboutJsonLd from '@/components/about/AboutJsonLd';
import AboutOfficesSection from '@/components/about/AboutOfficesSection';
import ServicePathwayCard from '@/components/home/ServicePathwayCard';
import HearFromClientsSection from '@/components/home/HearFromClientsSection';
import HeroProofStrip from '@/components/home/HeroProofStrip';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import {
  ABOUT_GLANCE,
  ABOUT_PATHWAYS,
  ABOUT_PROCESS_STEPS,
  ABOUT_REGULATION_TICKS,
  ABOUT_VALUES,
  ABOUT_WHY_CHOOSE,
} from '@/lib/data/aboutPageContent';
import { buildAboutPageMetadata, ABOUT_PAGE_SEO } from '@/lib/seo/aboutPageSeo';
import { CONTACT } from '@/lib/nav';
import { omaraUrl } from '@/app/team/[slug]/profiles';

import '../about-preview.css';

export const metadata: Metadata = buildAboutPageMetadata();

const CODE_OF_CONDUCT =
  'https://www.legislation.gov.au/F2021L01856/2026-04-01/2026-04-01/text/original/pdf';

export default function AboutPage() {
  return (
    <div className="about-preview home-preview">
      <AboutJsonLd />

      <nav className="ap-crumbs" aria-label="Breadcrumb">
        <div className={homeContainer}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">About Us</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="hp-hero ap-hero-pg scroll-mt-20">
        <div className={`${homeContainer} relative z-10`}>
          <div className="hp-hero-grid">
            <div>
              <span className="hp-badge">
                <Building2 className="h-5 w-5 shrink-0 text-[var(--hp-navy)]" aria-hidden="true" />
                About Bansal Immigration
              </span>
              <h1>{ABOUT_PAGE_SEO.h1}</h1>
              <p className="hp-lead">
                Australian migration decisions affect your work, your studies and the people you want beside you. Bansal
                Immigration helps individuals, families and employers understand the rules, choose a realistic pathway and
                prepare their application properly. We tell you where you stand, including when the answer is not the one you
                hoped for.
              </p>
              <div className="hp-btnrow mt-8 flex flex-wrap gap-4">
                <Link href="/book-an-appointment" className="hp-btn-primary">
                  Book a Consultation
                  <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                </Link>
                <Link href="/team" className="hp-btn-light">
                  Meet our team
                  <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ap-heroimg">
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

      <HeroProofStrip />

      <section className="hp-sec scroll-mt-20">
        <div className={homeContainer}>
          <div className="ap-two">
            <div>
              <h2 className="ap-lh">Who We Are: Registered Migration Agents in Australia</h2>
              <p className="ap-body">
                Established in Melbourne in 2016, Bansal Immigration Consultants began with a simple idea: everyone
                deserves clear, honest and reliable advice about Australian immigration from qualified professionals whose
                credentials they can independently verify.
              </p>
              <blockquote className="ap-pq">
                <p>
                  Our vision was to build a migration practice where people could receive transparent advice, understand
                  their options and make informed decisions about their future. Migration is more than a visa application –
                  it is about people&apos;s aspirations, families and the opportunity to build a better life.
                </p>
                <footer>Arun Bansal, Registered Migration Agent (MARN: 2418466)</footer>
              </blockquote>
            </div>
            <aside className="hp-card ap-glance">
              <h3>At a glance</h3>
              <dl>
                {ABOUT_GLANCE.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-20" id="why-choose">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Why Bansal"
            title="Why Choose Bansal Immigration"
            lede="Six reasons clients tell us they chose to work with us."
          />
          <ul className="ap-why-grid list-none p-0 m-0 mt-12">
            {ABOUT_WHY_CHOOSE.map((item) => (
              <li key={item.title}>
                <article className="hp-card ap-why h-full">
                  <span className="hp-tile" aria-hidden="true">
                    <item.icon strokeWidth={2} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              </li>
            ))}
          </ul>
          <p className="ap-note">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--hp-blue)]" aria-hidden="true" />
            <span>
              Your documents stay private under the Privacy Act 1988, and we tell you about requests, deadlines and
              decisions as they happen.
            </span>
          </p>
        </div>
      </section>

      <section className="hp-sec scroll-mt-20" id="mission-and-vision">
        <div className={homeContainer}>
          <SectionHeader preview align="center" eyebrow="What we stand for" title="Our Mission and Vision" />
          <div className="ap-mission mt-12">
            <p className="ap-lab">Our mission</p>
            <p className="ap-big">
              To give clear, lawful and honest advice about Australian migration, so you can make decisions with a
              realistic view of your options.
            </p>
            <p className="ap-lab mt-6">Our vision</p>
            <p>
              To build a migration practice where people receive transparent advice, understand their options and make
              informed decisions about their future. We want to be a practice that clients and referrers trust, because we
              are honest about what is possible, clear about costs and careful with every file.
            </p>
            <p>
              We will not recommend a visa pathway that is unlikely to work just to earn a fee. We want migrants and
              businesses to get advice without misleading marketing, hidden fees or promises nobody can keep.
            </p>
          </div>
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-20" id="values">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="What guides us"
            title="Our Values"
            lede="The principles behind every piece of advice we give."
          />
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 list-none p-0 m-0 mt-12">
            {ABOUT_VALUES.map((val) => (
              <li key={val.title}>
                <article className="hp-card ap-val h-full">
                  <span className="hp-tile" aria-hidden="true">
                    <val.icon strokeWidth={2} />
                  </span>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-sec scroll-mt-20" id="regulation">
        <div className={homeContainer}>
          <div className="ap-two" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)' }}>
            <div>
              <h2 className="ap-lh">How Registered Migration Agents Are Regulated</h2>
              <p className="ap-body">
                In Australia, giving immigration assistance without being a registered migration agent (or a lawyer) is an
                offence. Registered agents must follow the Migration Agents Code of Conduct, keep professional indemnity
                insurance, complete annual continuing professional development and handle client money through a client trust
                account.
              </p>
              <ul className="ap-ticks">
                {ABOUT_REGULATION_TICKS.map((tick) => (
                  <li key={tick}>
                    <span className="ap-tk" aria-hidden="true">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>
                    <span>{tick}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="hp-card ap-chk-card">
              <div className="ap-omara-band">
                <Image
                  src="/img/registered_partner_logos/omara-logo-dark-band.jpg"
                  alt="OMARA: Office of the Migration Agents Registration Authority"
                  width={300}
                  height={98}
                  className="ap-omara"
                  sizes="(max-width: 600px) 90vw, 300px"
                  unoptimized
                />
              </div>
              <div className="ap-chk-body">
                <h3>Check Our Registration Yourself</h3>
                <div className="ap-chk-links">
                  <a href={omaraUrl} target="_blank" rel="noopener noreferrer" className="hp-tlink">
                    Search the OMARA register
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a href={CODE_OF_CONDUCT} target="_blank" rel="noopener noreferrer" className="hp-tlink">
                    Read the Code of Conduct
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a
                    href="/consumer_guide_english.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hp-tlink"
                  >
                    Read the Consumer Guide
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <Link href="/team" className="hp-tlink">
                    Meet our registered agents
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-20" id="services">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Visa services"
            title="Australian Visa Services We Can Help With"
            lede="Pick the area closest to your situation."
          />
          <ul className="mt-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 list-none p-0">
            {ABOUT_PATHWAYS.map((p) => (
              <li key={p.href} className="h-full">
                <ServicePathwayCard item={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-sec scroll-mt-20" id="process">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="How it works"
            title="How Our Visa Process Works, Step by Step"
            lede="Every client follows the same five steps. You will always know where your case stands."
          />
          <ul className="ap-steps5 list-none p-0 m-0 mt-12">
            {ABOUT_PROCESS_STEPS.map((st) => (
              <li key={st.step}>
                <article className="hp-card ap-stepx h-full">
                  <span className="ap-step-n">{st.step}</span>
                  <span className="hp-tile" aria-hidden="true">
                    <st.icon strokeWidth={2} />
                  </span>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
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

      <section className="hp-sec hp-sec-alt scroll-mt-20" id="testimonials">
        <HearFromClientsSection title="Client Reviews: What Our Clients Say" />
        <p className={`${homeContainer} hp-fineprint`}>
          Every case is different. Past results do not guarantee future outcomes.
        </p>
      </section>

      <AboutOfficesSection />

      <section className="hp-sec hp-sec-alt scroll-mt-20" id="faq">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="FAQs"
            title="Frequently Asked Questions About Our Migration Agents"
            lede="Straight answers about Bansal Immigration."
          />
          <div className="mt-12">
            <AboutFaqAccordion />
          </div>
        </div>
      </section>

      <section className="hp-final scroll-mt-20">
        <div className={homeContainer}>
          <h2>Talk to a Registered Migration Agent About Your Visa</h2>
          <p className="hp-lead">
            Tell us where you are and where you want to be. We will explain your options in plain English.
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
              data-analytics-location="about_final_cta"
            >
              Call {CONTACT.phone}
            </a>
          </div>
          <p className="fine">
            Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does not
            replace personal advice.
          </p>
        </div>
      </section>
    </div>
  );
}