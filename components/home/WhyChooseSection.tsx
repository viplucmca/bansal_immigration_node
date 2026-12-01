import Link from 'next/link';
import { ArrowRight, Languages, ReceiptText, Scale, ShieldCheck, type LucideIcon } from 'lucide-react';
import { homeContainer, SectionHeader } from '@/components/ui/brand';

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
    icon: Languages,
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
    icon: ReceiptText,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="hp-sec">
      <div className={homeContainer}>
        <SectionHeader
          preview
          align="center"
          eyebrow="Why Bansal"
          title="Why clients choose Bansal Immigration"
          lede="Straight advice from registered migration agents, in plain English and in your language."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => (
            <article key={c.title} className="hp-card hp-why">
              <span className="hp-tile" aria-hidden="true">
                <c.icon />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.external ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hp-tlink"
                >
                  <span>{c.link}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link href={c.href} className="hp-tlink">
                  <span>{c.link}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </article>
          ))}
        </div>
        <div className="hp-after">
          <Link href="/book-an-appointment" className="hp-btn-primary">
            Book a Consultation
            <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
