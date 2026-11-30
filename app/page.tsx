import Link from "next/link";
import type { Metadata } from "next";
import {
  GraduationCap,
  Award,
  Calendar,
  ArrowRight,
  MapPin,
  Calculator,
  Search,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  FileCheck,
  ShieldCheck,
} from "lucide-react";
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
import JsonLd from "@/components/seo/JsonLd";
import {
  container,
  card,
  btnAmber,
  btnOutlineHome,
  focusRing,
  SectionHeader,
} from "@/components/ui/brand";
import { HOME_PATHWAYS } from "@/lib/data/homePathways";
import { HOME_TEAM_AGENTS } from "@/lib/data/homeTeam";
import { getHomeFaqs } from "@/lib/home/faqs";
import { getSuccessStories } from "@/lib/db";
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

const processSteps = [
  {
    heading: "Step 1: Book Consultation",
    desc: "Book online in about two minutes, or request a call back. The fee for your appointment type is shown before you confirm.",
    icon: Calendar,
  },
  {
    heading: "Step 2: Expert Advice",
    desc: "A registered migration agent goes through your situation, the visas that may fit, the evidence you would need and any risks. You decide what to do next, with no obligation to sign anything on the day.",
    icon: MessageSquare,
  },
  {
    heading: "Step 3: Commence Your PR Pathway",
    desc: "If you decide to go ahead, we agree the scope, our fees and what we need from you in a written service agreement, then start preparing your application.",
    icon: FileCheck,
  },
];

const usefulTools = [
  { title: "PR Points Calculator", desc: "Estimate your points for visas 189, 190 and 491.", href: "/migrate-to-australia/pr-point-calculator", icon: Calculator },
  { title: "Occupation Finder", desc: "Search occupations, ANZSCO codes and assessing authorities.", href: "/occupation-finder", icon: Search },
  { title: "Regional Postcode Checker", desc: "See if a postcode is regional for extra points.", href: "/postcode-checker", icon: MapPin },
  { title: "Student Visa Financial Calculator", desc: "Estimate the funds needed for a Subclass 500 visa.", href: "/study-australia/student-visa-financial-calculator", icon: GraduationCap },
  { title: "Victorian Points Test", desc: "Check your fit for Victorian state nomination.", href: "/migrate-to-australia/victorian-points-test", icon: Award },
];

function storiesToVideos(
  stories: Awaited<ReturnType<typeof getSuccessStories>>
) {
  return stories
    .filter((s) => s.has_youtube && s.youtube_url)
    .slice(0, 3)
    .map((s) => ({
      slug: s.slug,
      title: s.title,
      id: /embed\/([A-Za-z0-9_-]{11})/.exec(s.youtube_url || "")?.[1] ?? "",
      uploadDate: s.success_date || s.date || s.published_at || undefined,
    }))
    .filter((v) => v.id);
}

/* ---------------- page ---------------- */

export default async function HomePage() {
  const [faqs, successStories] = await Promise.all([getHomeFaqs(), getSuccessStories()]);
  const videoStories = storiesToVideos(successStories);
  const schemaVideos = videoStories.map((v) => ({
    title: v.title,
    youtubeId: v.id,
    uploadDate: v.uploadDate ?? undefined,
  }));
  const jsonLd = buildHomeSchema(faqs, schemaVideos);

  return (
    <div className="bg-white text-slate-700">
      <JsonLd data={jsonLd} />

      {/* 1. HERO with call-back form */}
      <section
        id="top"
        className="relative scroll-mt-20 overflow-hidden bg-[radial-gradient(900px_420px_at_85%_10%,rgba(29,95,166,.5),transparent_60%),linear-gradient(135deg,#0D2A4B,#12365F)] pb-28 pt-16 text-[#BCCBE0] lg:pb-32 lg:pt-24"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#F5A623] to-transparent opacity-70" aria-hidden="true" />
        <div className={`${container} relative z-10`}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-3 py-2 text-sm font-semibold text-[#0D2A4B]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                OMARA-registered migration agents
              </p>
              <h1 className="mt-6 max-w-[20ch] text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl sm:leading-[56px]">
                Registered Migration Agents for Your Australian Visa
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8">
                Get clear, honest advice on your skilled, student, partner or employer visa from OMARA-registered migration
                agents. From first question to final decision, we guide you through each step of your visa pathway.
              </p>
              <Link href="/book-an-appointment" className={`${btnAmber} mt-8`}>
                Book a Consultation
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <p className="mt-4 flex items-center gap-2 text-sm leading-5">
                <Clock className="h-4 w-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
                Takes about two minutes. You see the fee before you confirm.
              </p>
            </div>

            <HeroLeadForm showAppointmentFooter />
          </div>
        </div>
      </section>

      <>
        <HeroProofStrip />
        <PartnerLogosMarquee />
      </>

      {/* 3. WHAT DO YOU NEED HELP WITH */}
      <section id="pathways" className="scroll-mt-20 bg-[#F3F4F6] py-16 lg:py-24">
        <div className={container}>
          <SectionHeader
            align="center"
            eyebrow="Visa services"
            title="Your Path to Australia Starts Here"
            lede="Choose the area closest to your situation. Each page explains who can apply, the steps involved and how we can help."
          />
          <ul className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 items-stretch">
            {HOME_PATHWAYS.map((p) => (
              <li key={p.title} className="min-h-0 h-full">
                <ServicePathwayCard item={p} />
              </li>
            ))}
          </ul>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-[#0D2A4B]">Most searched visas</h3>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {popularVisas.map((v) => (
                <li key={v.href}>
                  <Link
                    href={v.href}
                    className={`inline-flex min-h-11 items-center rounded-full border border-[#BFCCE0] bg-white px-4 text-sm font-medium text-[#0D2A4B] transition hover:-translate-y-0.5 hover:border-[#1D5FA6] hover:bg-[#1D5FA6] hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
                  >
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
      <section className="bg-[#F3F4F6] py-16 lg:py-24">
        <div className={container}>
          <SectionHeader
            align="center"
            eyebrow="How it works"
            title="Start Your Visa Journey in Three Simple Steps"
            lede="Three clear steps, so you always know what happens next."
          />
          <ol className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div
              className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden border-t-2 border-dashed border-[#BFCCE0] md:block"
              aria-hidden="true"
            />
            {processSteps.map((step, idx) => (
              <li
                key={step.heading}
                className={`${card} relative flex h-full flex-col items-center rounded-2xl border-[#D9E3F0] px-6 py-8 text-center`}
              >
                <span className="absolute right-4 top-4 text-sm font-bold tracking-wide text-[#F5A623]">{idx + 1}</span>
                <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-4 border-white bg-[#E3EDF9] text-[#1D5FA6] shadow-[0_0_0_1px_rgba(29,95,166,.22)]">
                  <step.icon className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-[#0D2A4B]">{step.heading}</h3>
                <p className="mt-3 text-base leading-6 text-[#5B6B80]">{step.desc}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex justify-center">
            <Link href="/book-an-appointment" className={btnAmber}>
              Book a Consultation
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <ClearFeesSection />

      {/* 5. GOOGLE REVIEWS and VIDEO STORIES */}
      <section className="bg-white py-16 lg:py-24">
        <HearFromClientsSection />
        {videoStories.length > 0 && (
          <div className={`${container} mt-20`}>
            <h3 className="text-center text-2xl font-bold text-[#0D2A4B]">Watch client stories</h3>
            <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {videoStories.map((v) => (
                <li key={v.slug} className={`${card} overflow-hidden border-[#D9E3F0]`}>
                  <ClickToLoadVideo youtubeId={v.id} title={v.title} />
                  <div className="p-6">
                    <Link
                      href={`/success-stories/${v.slug}`}
                      className={`block text-xl font-semibold leading-7 text-[#0D2A4B] hover:text-[#1D5FA6] ${focusRing}`}
                    >
                      {v.title}
                    </Link>
                    <p className="mt-2 text-base leading-6 text-[#5B6B80]">
                      A short look at the situation and how the process worked. Results differ for every case.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex justify-center">
              <Link href="/success-stories" className={btnOutlineHome}>
                View all client stories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-6 text-center text-sm leading-5 text-[#5B6B80]">
              Every case is different. Past results do not guarantee future outcomes.
            </p>
          </div>
        )}
      </section>

      {/* 6. TOOLS */}
      <section className="bg-[#F3F4F6] py-16 lg:py-24">
        <div className={container}>
          <SectionHeader
            align="center"
            eyebrow="Free tools"
            title="Free tools to check where you stand"
            lede="Get a quick answer before you book. Tools give an estimate only. A registered agent can confirm your result."
          />
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {usefulTools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className={`group ${card} flex w-full flex-col items-center p-8 text-center sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] ${focusRing}`}
                data-analytics-event="tool_open"
                data-analytics-tool={tool.title}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1D5FA6]/20 bg-[#E3EDF9] text-[#1D5FA6]">
                  <tool.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-7 text-[#0D2A4B]">{tool.title}</h3>
                <p className="mt-2 text-base leading-6 text-[#5B6B80]">{tool.desc}</p>
                <span className="mt-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#E3EDF9] text-[#1D5FA6] transition group-hover:translate-x-1 group-hover:bg-[#1D5FA6] group-hover:text-white motion-reduce:transition-none">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">Open the {tool.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeLatestNews />

      {/* 7. TEAM */}
      <section className="bg-[#F3F4F6] py-16 lg:py-24">
        <div className={container}>
          <SectionHeader
            align="center"
            eyebrow="Our team"
            title="Meet our registered migration agents"
            lede="Our agents work under the Migration Agents Code of Conduct. Read each profile and check their registration on the OMARA register."
          />
          <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {HOME_TEAM_AGENTS.map((agent) => (
              <li key={agent.profileHref} className="h-full">
                <TeamAgentCard agent={agent} />
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <Link href="/team" className={btnOutlineHome}>
              Meet the whole team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. OFFICES */}
      <section id="offices" className="scroll-mt-20 bg-white py-16 lg:py-24">
        <div className={container}>
          <SectionHeader
            align="center"
            eyebrow="Our offices"
            title="Visit our Melbourne and Adelaide offices"
            lede="Meet us in person, or by phone or video. Monday to Friday, 9:30 am to 6:00 pm. Please book before you visit so an adviser can confirm availability."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {OFFICES.map((o) => (
              <article key={o.name} className={`${card} flex flex-col gap-4 border-[#D9E3F0] p-8`}>
                <h3 className="text-2xl font-bold text-[#0D2A4B]">{o.name}</h3>
                <ul className="grid gap-3 text-base leading-6 text-[#33445C]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5FA6]" aria-hidden="true" />
                    <span>{o.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5FA6]" aria-hidden="true" />
                    <a
                      href={`tel:${o.tel}`}
                      className={`rounded hover:text-[#1D5FA6] ${focusRing}`}
                      data-analytics-event="phone_click"
                      data-analytics-location="offices"
                    >
                      {o.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1D5FA6]" aria-hidden="true" />
                    <a
                      href={`mailto:${o.email}`}
                      className={`break-all rounded hover:text-[#1D5FA6] ${focusRing}`}
                      data-analytics-event="email_click"
                      data-analytics-location="offices"
                    >
                      {o.email}
                    </a>
                  </li>
                </ul>
                <a
                  href={o.hasMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btnOutlineHome} mt-2 self-start`}
                  data-analytics-event="directions_click"
                  data-analytics-location={o.directionsEvent}
                >
                  Get directions
                  <span className="sr-only"> to the {o.name} (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-[#F3F4F6] py-16 lg:py-24">
        <div className={container}>
          <SectionHeader
            align="center"
            eyebrow="FAQs"
            title="Frequently asked questions"
            lede={
              <>
                Straight answers to the questions we hear most. Still have a question?{" "}
                <Link href="/contact" className={`font-semibold text-[#1D5FA6] underline underline-offset-4 ${focusRing}`}>
                  Send us an enquiry
                </Link>
                .
              </>
            }
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <HomeFaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <HomeFinalCta />
    </div>
  );
}
