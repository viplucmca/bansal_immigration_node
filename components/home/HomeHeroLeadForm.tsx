'use client';

import dynamic from 'next/dynamic';

const HeroLeadForm = dynamic(() => import('@/components/home/HeroLeadForm'), {
  ssr: false,
  loading: () => (
    <div className="hp-fcard min-h-[380px] animate-pulse rounded-2xl bg-white/60" aria-busy="true" aria-label="Loading form" />
  ),
});

export default function HomeHeroLeadForm() {
  return <HeroLeadForm preview showAppointmentFooter />;
}