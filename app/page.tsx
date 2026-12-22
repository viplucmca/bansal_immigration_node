import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Calculator,
  Clock,
  FileCheck2,
  Landmark,
  ListChecks,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import HomeOfficesSection from "@/components/home/HomeOfficesSection";
import ServicePathwayCard from "@/components/home/ServicePathwayCard";
import HomeLatestNews from "@/components/home/HomeLatestNews";
import HomeHeroLeadForm from "@/components/home/HomeHeroLeadForm";
import HomeFaqSection from "@/components/home/HomeFaqSection";
import HomeJsonLd from "@/components/home/HomeJsonLd";
import TeamAgentCard from "@/components/home/TeamAgentCard";
import HomeFinalCta from "@/components/home/HomeFinalCta";
import HeroProofStrip from "@/components/home/HeroProofStrip";
import PartnerLogosMarquee from "@/components/home/PartnerLogosMarquee";
import UrgentVisaPanel from "@/components/home/UrgentVisaPanel";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ClearFeesSection from "@/components/home/ClearFeesSection";
import ClickToLoadVideo from "@/components/home/ClickToLoadVideo";
import HearFromClientsSection from "@/components/home/HearFromClientsSection";
import DeferUntilVisible from "@/components/common/DeferUntilVisible";
import { homeContainer, SectionHeader } from "@/components/ui/brand";
import { HOME_PATHWAYS } from "@/lib/data/homePathways";
import { HOME_TEAM_AGENTS } from "@/lib/data/homeTeam";
import { getPaginatedBlogs, getSuccessStories, type BlogRecord } from "@/lib/db";
import { BOOKING_PAUSED_NOTICE, isOnlineBookingPaused } from "@/lib/appointment/bookingPause";
import { buildHomePageMetadata, HOME_PAGE_SEO } from "@/lib/seo/homePageSeo";
/** ISR window (seconds). Keep in sync with lib/cache/publicPages.ts */
export const revalidate = 3600;

export const metadata: Metadata = buildHomePageMetadata();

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
    desc: "Request a call back, or book online in about two minutes. The fee for your appointment type is shown before you confirm.",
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

const CLIENT_STORY_BLURB = HOME_PAGE_SEO.videoObjectDefaultDescription;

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
  const [successStories, blogs] = await Promise.all([getSuccessStories(), safeGetHomeBlogs()]);
  const videoStories = storiesToVideos(successStories);
  const hasNews = blogs.length > 0;
  const bookingPaused = isOnlineBookingPaused();
  const steps = bookingPaused
    ? processSteps.map((step, idx) =>
        idx === 0
          ? {
              ...step,
              heading: "Step 1: Request a call back",
              desc: `${BOOKING_PAUSED_NOTICE} Request a call back on this page, or call us to arrange an appointment.`,
            }
          : step,
      )
    : processSteps;

  return (
    <div className="home-preview">
      <Suspense fallback={null}>
        <HomeJsonLd />
      </Suspense>
      {/* 1. HERO with call-back form */}
      <section id="top" className="hp-hero scroll-mt-20">
        <div className={`${homeContainer} relative z-10`}>
          <div className="hp-hero-grid">
            <div>
              <span className="hp-badge">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--hp-navy)]" aria-hidden="true" />
                OMARA-registered migration agents
              </span>
              <h1>{HOME_PAGE_SEO.h1}</h1>
              <p className="hp-lead">
                Get clear, honest advice on your skilled, student, partner or employer visa from OMARA-registered migration
                agents. From first question to final decision, we guide you through each step of your visa pathway.
              </p>
              <div className="hp-btnrow mt-8 hidden flex-wrap gap-4 lg:flex">
                <a href="#hero-lead" className="hp-btn-primary">
                  Request a call back
                  <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                </a>
                {!bookingPaused && (
                  <Link href="/book-an-appointment" className="hp-btn-light">
                    Book a Consultation
                  </Link>
                )}
              </div>
              <p className="hp-reassure">
                <Clock className="h-4 w-4 shrink-0 text-[var(--hp-gold)]" aria-hidden="true" />
                {bookingPaused
                  ? "Online appointments are paused until after 4 Jan 2027. Request a call back and we will contact you."
                  : "Takes about two minutes. You see the fee before you confirm."}
              </p>
            </div>

            <div id="hero-lead" className="hp-fcard">
              <HomeHeroLeadForm />
            </div>
          </div>
        </div>
      </section>

      <HeroProofStrip />

      <DeferUntilVisible minHeight="720px">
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
          <ul className="hp-svc-grid">
            {HOME_PATHWAYS.map((p) => (
              <li key={p.title} className="h-full">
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

      <ClearFeesSection />

      {/* 4. HOW IT WORKS */}
      <section className="hp-sec">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="How it works"
            title="Start Your Visa Journey in Three Simple Steps"
            lede="Three clear steps, so you always know what happens next."
          />
          <ol className="hp-steps hp-steps-grid">
            {steps.map((step, idx) => (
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
            <a href="#hero-lead" className="hp-btn-primary">
              Request a call back
              <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <WhyChooseSection />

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
          <ul className="hp-team-grid">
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

      <HomeOfficesSection altBg={!hasNews} />

      <Suspense fallback={null}>
        <HomeFaqSection altBg={hasNews} />
      </Suspense>

      <HomeFinalCta />
      </DeferUntilVisible>
    </div>
  );
}
