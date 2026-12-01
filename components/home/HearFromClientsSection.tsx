import { ArrowRight, Star } from 'lucide-react';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import GoogleReviewsCarousel from '@/components/home/GoogleReviewsCarousel';
import { CONFIRMED_GOOGLE_REVIEWS } from '@/lib/data/googleReviews';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/siteConfig';

export default function HearFromClientsSection() {
  return (
    <div className={homeContainer}>
      <SectionHeader preview align="center" eyebrow="Client reviews" title="Hear from Clients We Have Helped" />
      <p className="hp-rate">
        <span className="hp-stars" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} />
          ))}
        </span>
        <span>
          Rated {GOOGLE_RATING} out of 5 on Google
          {GOOGLE_REVIEW_COUNT ? ` from ${GOOGLE_REVIEW_COUNT} reviews.` : '.'}
        </span>
      </p>

      <GoogleReviewsCarousel reviews={CONFIRMED_GOOGLE_REVIEWS} variant="home" />

      {GOOGLE_PROFILE_URL && (
        <div className="hp-after">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hp-btn-primary"
          >
            Read all Google reviews
            <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </div>
  );
}
