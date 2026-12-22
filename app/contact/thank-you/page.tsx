import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { homeContainer, btnPrimaryLight, btnGhostLight, focusRing } from '@/components/ui/brand';
import '../../contact-preview.css';

export const metadata: Metadata = {
  title: 'Thank you',
  description: 'We received your enquiry. A registered migration agent will contact you.',
  robots: { index: false, follow: false },
};

export default function ContactThankYouPage() {
  return (
    <div className="home-preview contact-preview min-h-screen bg-[#f3f4f6]">
      <div className="cp-crumbs">
        <Breadcrumbs
          items={[{ label: 'Contact', href: '/contact' }, { label: 'Thank you' }]}
          className={homeContainer}
        />
      </div>
      <section className="py-16 lg:py-24">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl border border-[#d9e3f0] shadow-[0_12px_28px_-12px_rgba(16,38,64,0.18)] p-8 md:p-12">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#e3edf9] border border-[#bfcce0] flex items-center justify-center text-[#0d2a4b] mb-6">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-extrabold text-[#0d2a4b] tracking-tight">Thank you</h1>
            <p className="mt-4 text-[#33445c] leading-relaxed">
              We received your message. Our team will contact you during business hours, Monday to Friday, 9:30 am to
              6:00 pm AEST/ACST.
            </p>
            <p className="mt-4 text-sm text-[#5b6b80]">
              If you have a strict visa deadline, call{' '}
              <a href="tel:+61396021330" className={`font-bold text-[#1d5fa6] underline ${focusRing}`}>
                +61 3 9602 1330
              </a>{' '}
              now rather than waiting for email.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/book-an-appointment" className={btnPrimaryLight}>
                Book a consultation
              </Link>
              <Link href="/" className={btnGhostLight}>
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
