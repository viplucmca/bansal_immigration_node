import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { btnPrimaryLight, btnGhostLight, homeContainer } from '@/components/ui/brand';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Thank You - Office Visit Form Submitted',
  description: 
    'Your office visit form has been submitted. Our consultation team has received your details and will have your file prepared for your visit.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: { canonical: 'https://www.bansalimmigration.com.au/office-visit-form/thank-you' },
};

export default function OfficeVisitThankYouPage() {
  return (
    <div className="home-preview contact-preview min-h-screen bg-[#f3f4f6]">
      <div className="cp-crumbs">
        <Breadcrumbs
          items={[
            { label: 'Contact', href: '/contact' },
            { label: 'Check-in Confirmation' },
          ]}
          className={homeContainer}
        />
      </div>
      <section className="py-16 lg:py-24 flex items-center justify-center">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-2xl border border-[#d9e3f0] shadow-[0_12px_28px_-12px_rgba(16,38,64,0.18)] p-8 md:p-12">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#e3edf9] border border-[#bfcce0] flex items-center justify-center text-[#0d2a4b] mb-6">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-extrabold text-[#0d2a4b] mb-4 tracking-tight">
            Thank You
          </h1>
          <p className="text-[#33445c] text-base leading-relaxed mb-8 max-w-prose mx-auto">
            Your office visit form has been submitted successfully. Our consultation team has received your details and will have your file prepared for your visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className={btnPrimaryLight}
            >
              Return to Home
            </Link>
            <Link
              href="/contact"
              className={btnGhostLight}
            >
              Contact Office
            </Link>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
