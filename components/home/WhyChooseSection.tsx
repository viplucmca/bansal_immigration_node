import Link from 'next/link';
import { FileText, Globe, Scale, ShieldCheck, type LucideIcon } from 'lucide-react';
import { btnPrimaryLight, container, focusRing, SectionHeader } from '@/components/ui/brand';

const CARDS: {
  title: string;
  text: string;
  href: string;
  link: string;
  external: boolean;
  icon: LucideIcon;
}[] = [
  {
    title: 'Registered migration agents',
    text: 'Every adviser is on the OMARA register with a MARN you can check before you book.',
    href: 'https://portal.mara.gov.au/search-the-register-of-migration-agents/',
    link: 'Check the register',
    external: true,
    icon: ShieldCheck,
  },
  {
    title: 'Advice in your language',
    text: 'Our team speaks English, Hindi and Punjabi, and some of us speak Gujarati.',
    href: '/team',
    link: 'Meet the team',
    external: false,
    icon: Globe,
  },
  {
    title: 'Honest about your chances',
    text: 'We tell you whether a pathway is realistic before you spend money on a course, assessment or application. We never promise a visa.',
    href: '/about',
    link: 'How we work',
    external: false,
    icon: Scale,
  },
  {
    title: 'Fees in writing',
    text: 'You see the consultation fee before you book. If you go ahead, we agree the work and fees in writing first.',
    href: '#clear-fees',
    link: 'See our fees',
    external: false,
    icon: FileText,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="border-t border-slate-200/70 bg-slate-100 py-16 lg:py-24">
      <div className={container}>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.12)] sm:p-8 lg:p-10">
          <SectionHeader
            title="Why clients choose Bansal Immigration"
            lede="Straight advice from registered migration agents, in plain English and in your language."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-6">
            {CARDS.map((c) => (
              <article
                key={c.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:p-8"
              >
                <c.icon className="h-7 w-7 shrink-0 text-brand-400 stroke-[1.5]" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold leading-snug text-slate-900 sm:text-lg">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                {c.external ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-5 inline-block text-sm font-bold text-brand-800 underline underline-offset-2 decoration-brand-600/70 hover:text-brand-950 rounded ${focusRing}`}
                  >
                    {c.link}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    href={c.href}
                    className={`mt-5 inline-block text-sm font-bold text-brand-800 underline underline-offset-2 decoration-brand-600/70 hover:text-brand-950 rounded ${focusRing}`}
                  >
                    {c.link}
                  </Link>
                )}
              </article>
            ))}
          </div>
          <div className="mt-10 flex justify-center sm:mt-12">
            <Link href="/book-an-appointment" className={`${btnPrimaryLight} rounded-full px-8`}>
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}