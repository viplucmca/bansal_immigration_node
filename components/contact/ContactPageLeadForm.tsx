'use client';

import dynamic from 'next/dynamic';

const HeroLeadForm = dynamic(() => import('@/components/home/HeroLeadForm'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[380px] animate-pulse rounded-2xl bg-slate-100/80" aria-busy="true" aria-label="Loading form" />
  ),
});

export default function ContactPageLeadForm() {
  return <HeroLeadForm preview location="contact" submitLabel="Submit" showAppointmentFooter hideHeader />;
}