'use client';

import dynamic from 'next/dynamic';
import { CONFIRMED_GOOGLE_REVIEWS } from '@/lib/data/googleReviews';

const GoogleReviewsCarousel = dynamic(
  () => import('@/components/home/GoogleReviewsCarousel'),
  {
    ssr: false,
    loading: () => (
      <div
        className="hp-reviews-skel min-h-[280px] rounded-2xl border border-[var(--hp-line)] bg-[var(--hp-off)]/60"
        aria-hidden="true"
      />
    ),
  }
);

export default function HomeReviewsCarousel() {
  return <GoogleReviewsCarousel reviews={CONFIRMED_GOOGLE_REVIEWS} variant="home" />;
}