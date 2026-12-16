import {
  CONFIRMED_GOOGLE_REVIEWS,
  sortReviewsByLatest,
  TESTIMONIALS_LATEST_LIMIT,
} from '@/lib/data/googleReviews';
import type { GoogleReview } from '@/lib/data/googleReviews';
import { fetchGooglePlaceReviews, mergeGoogleReviews } from '@/lib/google/fetchPlaceReviews';

export type TestimonialsReviewBundle = {
  reviews: GoogleReview[];
  /** Total reviews on Google (Places API when configured, else siteConfig fallback). */
  totalOnGoogle: number | null;
};

/** Curated verified excerpts plus optional live Places API reviews (deduped by reviewer name). */
export async function getTestimonialsPageReviews(
  fallbackTotalOnGoogle: number | null,
): Promise<TestimonialsReviewBundle> {
  const { reviews: liveReviews, stats } = await fetchGooglePlaceReviews();
  const merged = mergeGoogleReviews(CONFIRMED_GOOGLE_REVIEWS, liveReviews);
  const reviews = sortReviewsByLatest(merged).slice(0, TESTIMONIALS_LATEST_LIMIT);
  const totalOnGoogle = stats.userRatingsTotal ?? fallbackTotalOnGoogle;
  return { reviews, totalOnGoogle };
}