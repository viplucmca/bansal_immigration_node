import { ArrowRight, Star } from 'lucide-react';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import HomeReviewsCarousel from '@/components/home/HomeReviewsCarousel';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/siteConfig';

type Props = {
  eyebrow?: string;
  title?: string;
};

export default function HearFromClientsSection({
  eyebrow = 'Client reviews',
  title = 'Hear from Clients We Have Helped',
}: Props) {
  return (
    <div className={homeContainer}>
      <SectionHeader preview align="center" eyebrow={eyebrow} title={title} />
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

      <HomeReviewsCarousel />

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
