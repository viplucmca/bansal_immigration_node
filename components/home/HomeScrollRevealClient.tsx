'use client';

import dynamic from 'next/dynamic';

const HomeScrollReveal = dynamic(() => import('@/components/home/HomeScrollReveal'), { ssr: false });

export default function HomeScrollRevealClient() {
  return <HomeScrollReveal />;
}