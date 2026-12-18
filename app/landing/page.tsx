import type { Metadata } from 'next';
import GoogleAdsLandingPage from '@/components/landing/GoogleAdsLandingPage';

export const metadata: Metadata = {
  title: 'Australia Migration & Visa Experts You Can Trust',
  description:
    'MARA-registered migration agents with 10+ years expertise. Expert help for student visas, skilled migration, partner visas, and permanent residency in Australia. Free consultation available.',
  openGraph: {
    title: 'Australia Migration & Visa Experts You Can Trust | Bansal Immigration',
    description:
      'MARA-registered migration agents with 10+ years expertise. Expert help for student visas, skilled migration, partner visas, and permanent residency in Australia.',
    images: [{ url: '/img/homepage.jpg', width: 1920, height: 1080 }],
    type: 'website',
  },
  alternates: {
    canonical: '/landing',
  },
};

export default function LandingRoutePage() {
  return <GoogleAdsLandingPage />;
}