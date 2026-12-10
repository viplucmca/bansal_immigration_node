import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { homeContainer } from '@/components/ui/brand';
import { QUICK_CONTACT } from '@/lib/contact/quickContact';
import { CONTACT } from '@/lib/nav';
import { SITE_ORIGIN } from '@/lib/site/offices';

export const metadata: Metadata = {
  title: { absolute: 'WhatsApp | Bansal Immigration' },
  description:
    'Message Bansal Immigration on WhatsApp. For urgent visa matters you can also call our Melbourne office.',
  alternates: { canonical: `${SITE_ORIGIN}/whatsapp` },
  robots: { index: true, follow: true },
};

export default function WhatsAppPage() {
  return (
    <div className="home-preview contact-preview">
      <nav className="cp-crumbs" aria-label="Breadcrumb">
        <div className={homeContainer}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">WhatsApp</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="hp-hero cp-hero-solo scroll-mt-20">
        <div className={`${homeContainer} relative z-10`}>
          <div className="cp-hero-inner">
            <h1>Message us on WhatsApp</h1>
            <p className="hp-lead">
              Send a short message about your enquiry. We reply during business hours — Monday to Friday, 9:30 am to
              6:00 pm (Australian time).
            </p>
            <div className="hp-btnrow mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={QUICK_CONTACT.whatsappHref}
                className="hp-btn-primary inline-flex items-center gap-2"
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="whatsapp_click"
                data-analytics-location="whatsapp_page"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Open WhatsApp
              </a>
              <a href={CONTACT.phoneHref} className="hp-btn-light inline-flex items-center gap-2">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {CONTACT.phone}
              </a>
            </div>
            <p className="mt-6 text-sm text-[var(--hp-on-dark)] opacity-90">
              Prefer a form?{' '}
              <Link href="/contact" className="underline underline-offset-2 font-semibold">
                Contact page
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="hp-sec scroll-mt-20">
        <div className={`${homeContainer} max-w-2xl mx-auto`}>
          <div className="hp-fcard">
            <h2 className="text-xl font-bold text-[var(--hp-navy)]">Before you message</h2>
            <ul className="mt-4 space-y-3 text-[var(--hp-muted)] list-disc pl-5">
              <li>Do not send passport scans or identity documents in chat.</li>
              <li>This channel is for general enquiries — not personal migration advice.</li>
              <li>For visa refusals or deadlines, call us so we can prioritise your matter.</li>
            </ul>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hp-blue)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}