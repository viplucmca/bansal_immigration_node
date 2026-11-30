import Link from 'next/link';
import { FileText, Globe, Scale, ShieldCheck, type LucideIcon } from 'lucide-react';
import { btnAmber, container, focusRing, SectionHeader } from '@/components/ui/brand';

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

const linkCls = `mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#1D5FA6] hover:text-[#164C85] rounded ${focusRing}`;

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className={container}>
        <SectionHeader
          align="center"
          eyebrow="Why Bansal"
          title="Why clients choose Bansal Immigration"
          lede="Straight advice from registered migration agents, in plain English and in your language."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => (
            <article
              key={c.title}
              className="flex h-full flex-col items-center rounded-2xl border border-[#D9E3F0] bg-white px-6 py-8 text-center shadow-[0_1px_2px_rgba(16,38,64,.06)]"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1D5FA6]/20 bg-[#E3EDF9] text-[#1D5FA6]">
                <c.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold leading-7 text-[#0D2A4B]">{c.title}</h3>
              <p className="mt-3 flex-1 text-base leading-6 text-[#5B6B80]">{c.text}</p>
              {c.external ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {c.link}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link href={c.href} className={linkCls}>
                  {c.link}
                </Link>
              )}
            </article>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link href="/book-an-appointment" className={btnAmber}>
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
