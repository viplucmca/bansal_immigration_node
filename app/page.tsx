import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarCheck,
  Calculator,
  Clock,
  FileCheck2,
  Landmark,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import OfficeStatus from "@/components/home/OfficeStatus";
import HomeFaqAccordion from "@/components/home/HomeFaqAccordion";
import ServicePathwayCard from "@/components/home/ServicePathwayCard";
import HomeLatestNews from "@/components/home/HomeLatestNews";
import HeroLeadForm from "@/components/home/HeroLeadForm";
import TeamAgentCard from "@/components/home/TeamAgentCard";
import HomeFinalCta from "@/components/home/HomeFinalCta";
import HeroProofStrip from "@/components/home/HeroProofStrip";
import PartnerLogosMarquee from "@/components/home/PartnerLogosMarquee";
import UrgentVisaPanel from "@/components/home/UrgentVisaPanel";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ClearFeesSection from "@/components/home/ClearFeesSection";
import ClickToLoadVideo from "@/components/home/ClickToLoadVideo";
import HearFromClientsSection from "@/components/home/HearFromClientsSection";
import HomeScrollReveal from "@/components/home/HomeScrollReveal";
import JsonLd from "@/components/seo/JsonLd";
import { homeContainer, SectionHeader } from "@/components/ui/brand";
import { HOME_PATHWAYS } from "@/lib/data/homePathways";
import { HOME_TEAM_AGENTS } from "@/lib/data/homeTeam";
import { getHomeFaqs } from "@/lib/home/faqs";
import { getPaginatedBlogs, getSuccessStories, type BlogRecord } from "@/lib/db";
import { buildHomeSchema } from "@/lib/seo/homeSchema";
import { OFFICES, SITE_ORIGIN } from "@/lib/site/offices";

/** FAQs, news and success stories come from MySQL — refresh on each request. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Registered Migration Agents Australia | Bansal Immigration",
  },
  description:
    "Book an appointment with OMARA-registered migration agents. Clear advice on skilled, student, partner and employer visas, in person, by phone or video",
  alternates: {
    canonical: `${SITE_ORIGIN}/`,
  },
  openGraph: {
    title: "Book a Registered Migration Agent",
    description:
      "Plain-English visa advice from OMARA-registered migration agents. Book in person, by phone or by video.",
    url: `${SITE_ORIGIN}/`,
    siteName: "Bansal Immigration",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/img/og/home-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Registered migration agents in Melbourne and Adelaide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Registered Migration Agent",
    description:
      "Plain-English visa advice from OMARA-registered migration agents. Book in person, by phone or by video.",
    images: ["/img/og/home-1200x630.jpg"],
  },
};

/* ---------------- content ---------------- */

const popularVisas = [
  { label: "Skilled Independent (189)", href: "/migrate-to-australia/skilled-independent-visa-subclass-189" },
  { label: "Skilled Nominated (190)", href: "/migrate-to-australia/skilled-nominated-visa-subclass-190" },
  { label: "Skilled Work Regional (491)", href: "/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491" },
  { label: "Skills in Demand (482)", href: "/employer-sponsored/sid-visa-482" },
  { label: "Employer Nomination (186)", href: "/employer-sponsored/ens-186-trt" },
  { label: "Partner visa (820)", href: "/family-visa/partner-provisional-visa-subclass-820" },
  { label: "Partner visa (309)", href: "/family-visa/partner-provisional-visa-subclass-309" },
  { label: "Student visa (500)", href: "/study-australia/student-visa-subclass-500" },
  { label: "Temporary Graduate (485)", href: "/migrate-to-australia/temporary-graduate-visa-subclass-485" },
  { label: "Visitor visa (600)", href: "/visitor-visa/visitor-visa-600" },
];

const processSteps: { heading: string; desc: string; icon: LucideIcon }[] = [
  {
    heading: "Step 1: Book Consultation",
    desc: "Book online in about two minutes, or request a call back. The fee for your appointment type is shown before you confirm.",
    icon: CalendarCheck,
  },
  {
    heading: "Step 2: Expert Advice",
    desc: "A registered migration agent goes through your situation, the visas that may fit, the evidence you would need and any risks. You decide what to do next, with no obligation to sign anything on the day.",
    icon: MessageCircle,
  },
  {
    heading: "Step 3: Commence Your PR Pathway",
    desc: "If you decide to go ahead, we agree the scope, our fees and what we need from you in a written service agreement, then start preparing your application.",
    icon: FileCheck2,
  },
];

const usefulTools: { title: string; desc: string; href: string; icon: LucideIcon }[] = [
  {
    title: "PR Points Calculator",
    desc: "Estimate your points for visas 189, 190 and 491.",
    href: "/migrate-to-australia/pr-point-calculator",
    icon: Calculator,
  },
  {
    title: "Occupation Finder",
    desc: "Search occupations, ANZSCO codes and assessing authorities.",
    href: "/occupation-finder",
    icon: Search,
  },
  {
    title: "Regional Postcode Checker",
    desc: "See if a postcode is regional for extra points.",
    href: "/postcode-checker",
    icon: MapPin,
  },
  {
    title: "Student Visa Financial Calculator",
    desc: "Estimate the funds needed for a Subclass 500 visa.",
    href: "/study-australia/student-visa-financial-calculator",
    icon: Landmark,
  },
  {
    title: "Victorian Points Test",
    desc: "Check your fit for Victorian state nomination.",
    href: "/migrate-to-australia/victorian-points-test",
    icon: ListChecks,
  },
];

const CLIENT_STORY_BLURB =
  "A short look at the situation and how the process worked. Results differ for every case.";

function storiesToVideos(stories: Awaited<ReturnType<typeof getSuccessStories>>) {
  return stories
    .filter((s) => s.has_youtube && s.youtube_url)
    .slice(0, 3)
    .map((s) => ({
      slug: s.slug,
      title: s.title,
      id: /embed\/([A-Za-z0-9_-]{11})/.exec(s.youtube_url || "")?.[1] ?? "",
      uploadDate: s.success_date || s.date || s.published_at || undefined,
      blurb: (typeof s.excerpt === "string" && s.excerpt.trim()) || CLIENT_STORY_BLURB,
    }))
    .filter((v) => v.id);
}

async function safeGetHomeBlogs(): Promise<BlogRecord[]> {
  try {
    const result = await getPaginatedBlogs({ page: 1, limit: 3 });
    return result.blogs;
  } catch {
    return [];
  }
}

/* ---------------- page ---------------- */

export default async function HomePage() {
  const [faqs, successStories, blogs] = await Promise.all([
    getHomeFaqs(),
    getSuccessStories(),
    safeGetHomeBlogs(),
  ]);
  const videoStories = storiesToVideos(successStories);
  const schemaVideos = videoStories.map((v) => ({
    title: v.title,
    youtubeId: v.id,
    uploadDate: v.uploadDate ?? undefined,
  }));
  const jsonLd = buildHomeSchema(faqs, schemaVideos);
  const hasNews = blogs.length > 0;

  return (
    <div className="home-preview">
      <JsonLd data={jsonLd} />
      <HomeScrollReveal />

      {/* 1. HERO with call-back form */}
      <section id="top" className="hp-hero scroll-mt-20">
        <div className={`${homeContainer} relative z-10`}>
          <div className="hp-hero-grid">
            <div>
              <span className="hp-badge">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--hp-navy)]" aria-hidden="true" />
                OMARA-registered migration agents
              </span>
              <h1>Registered Migration Agents for Your Australian Visa</h1>
              <p className="hp-lead">
                Get clear, honest advice on your skilled, student, partner or employer visa from OMARA-registered migration
                agents. From first question to final decision, we guide you through each step of your visa pathway.
              </p>
              <div className="hp-btnrow mt-8 flex flex-wrap gap-4">
                <Link href="/book-an-appointment" className="hp-btn-primary">
                  Book a Consultation
                  <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
              <p className="hp-reassure">
                <Clock className="h-4 w-4 shrink-0 text-[var(--hp-gold)]" aria-hidden="true" />
                Takes about two minutes. You see the fee before you confirm.
              </p>
            </div>

            <div id="hero-lead" className="hp-fcard">
              <HeroLeadForm preview showAppointmentFooter />
            </div>
          </div>
        </div>
      </section>

      <HeroProofStrip />
      <PartnerLogosMarquee />

      {/* 3. WHAT DO YOU NEED HELP WITH */}
      <section id="pathways" className="hp-sec hp-sec-alt scroll-mt-20">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Visa services"
            title="Your Path to Australia Starts Here"
            lede="Choose the area closest to your situation. Each page explains who can apply, the steps involved and how we can help."
          />
          <ul className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_PATHWAYS.map((p) => (
              <li key={p.title} className="min-h-0 h-full">
                <ServicePathwayCard item={p} />
              </li>
            ))}
          </ul>

          <div className="hp-pop">
            <h3>Most searched visas</h3>
            <ul className="hp-chips">
              {popularVisas.map((v) => (
                <li key={v.href}>
                  <Link href={v.href} className="hp-chip">
                    {v.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <UrgentVisaPanel />

      {/* 4. HOW IT WORKS */}
      <section className="hp-sec hp-sec-alt">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="How it works"
            title="Start Your Visa Journey in Three Simple Steps"
            lede="Three clear steps, so you always know what happens next."
          />
          <ol className="hp-steps grid grid-cols-1 gap-6 lg:grid-cols-3">
            {processSteps.map((step, idx) => (
              <li key={step.heading} className="hp-card hp-step h-full">
                <span className="sr-only">Step {idx + 1}</span>
                <span className="hp-step-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="hp-tile" aria-hidden="true">
                  <step.icon />
                </span>
                <h3>{step.heading}</h3>
                <p className="flex-1">{step.desc}</p>
              </li>
            ))}
          </ol>
          <div className="hp-after">
            <Link href="/book-an-appointment" className="hp-btn-primary">
              Book a Consultation
              <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <ClearFeesSection />

      {/* 5. GOOGLE REVIEWS and VIDEO STORIES */}
      <section className="hp-sec">
        <HearFromClientsSection />
        {videoStories.length > 0 && (
          <div className={homeContainer}>
            <h3 className="hp-sub3">Watch client stories</h3>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {videoStories.map((v) => (
                <li key={v.slug} className="h-full">
                  <article className="hp-card hp-vid">
                    <ClickToLoadVideo youtubeId={v.id} title={v.title} />
                    <div className="hp-vb">
                      <Link href={`/success-stories/${v.slug}`}>{v.title}</Link>
                      <p className="d">{v.blurb}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
            <div className="hp-after">
              <Link href="/success-stories" className="hp-btn-outline">
                View all client stories
                <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
            <p className="hp-fineprint">
              Every case is different. Past results do not guarantee future outcomes.
            </p>
          </div>
        )}
      </section>

      {/* 6. TOOLS */}
      <section className="hp-sec hp-sec-alt">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Free tools"
            title="Free tools to check where you stand"
            lede="Get a quick answer before you book. Tools give an estimate only. A registered agent can confirm your result."
          />
          <div className="hp-tools">
            {usefulTools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="group hp-card hp-tool"
                data-analytics-event="tool_open"
                data-analytics-tool={tool.title}
              >
                <span className="hp-tile" aria-hidden="true">
                  <tool.icon />
                </span>
                <h3>{tool.title}</h3>
                <span className="hp-go2" aria-hidden="true">
                  <ArrowRight className="h-5 w-5" />
                </span>
                <span className="sr-only">Open the {tool.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeLatestNews blogs={blogs} />

      {/* 7. TEAM */}
      <section className={`hp-sec ${hasNews ? "hp-sec-alt" : ""}`}>
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Our team"
            title="Meet our registered migration agents"
            lede="Our agents work under the Migration Agents Code of Conduct. Read each profile and check their registration on the OMARA register."
          />
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_TEAM_AGENTS.map((agent) => (
              <li key={agent.profileHref} className="h-full">
                <TeamAgentCard agent={agent} />
              </li>
            ))}
          </ul>
          <div className="hp-after">
            <Link href="/team" className="hp-btn-outline">
              Meet the whole team
              <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. OFFICES */}
      <section id="offices" className={`hp-sec ${hasNews ? "" : "hp-sec-alt"} scroll-mt-20`}>
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="Our offices"
            title="Visit our Melbourne and Adelaide offices"
            lede="Meet us in person, or by phone or video. Monday to Friday, 9:30 am to 6:00 pm. Please book before you visit so an adviser can confirm availability."
          />
          <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-6 md:grid-cols-2">
            {OFFICES.map((o) => (
              <article key={o.name} className="hp-card hp-off">
                <div className="hp-off-body">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3>{o.name}</h3>
                    <OfficeStatus timeZone={o.timeZone} />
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
                        data-analytics-location="offices"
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
                        data-analytics-location="offices"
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
                    src={`https://www.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&output=embed`}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </article>
            ))}
          </div>
          <p className="hp-fineprint">
            Please book before you visit so an adviser can confirm availability. In-person, phone and video appointments are
            available.
          </p>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className={`hp-sec ${hasNews ? "hp-sec-alt" : ""}`}>
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="FAQs"
            title="Frequently asked questions"
            lede={
              <>
                Straight answers to the questions we hear most. Still have a question?{" "}
                <Link href="/contact" className="hp-tlink inline">
                  Send us an enquiry
                </Link>
                .
              </>
            }
          />
          <HomeFaqAccordion faqs={faqs} />
        </div>
      </section>

      <HomeFinalCta />
    </div>
  );
}
