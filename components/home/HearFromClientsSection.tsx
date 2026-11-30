import { Star } from 'lucide-react';
import { btnAmber, container, focusRing, SectionHeader } from '@/components/ui/brand';
import GoogleReviewsCarousel from '@/components/home/GoogleReviewsCarousel';
import { CONFIRMED_GOOGLE_REVIEWS } from '@/lib/data/googleReviews';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING } from '@/lib/siteConfig';

export default function HearFromClientsSection() {
  return (
    <div className={container}>
      <SectionHeader
        align="center"
        eyebrow="Client reviews"
        title="Hear from Clients We Have Helped"
      />
      <p className="mt-6 flex items-center justify-center gap-2 text-lg font-semibold text-[#0D2A4B]">
        <span className="flex text-[#F5A623]" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
        </span>
        <span>Rated {GOOGLE_RATING} out of 5 on Google</span>
      </p>

      <GoogleReviewsCarousel reviews={CONFIRMED_GOOGLE_REVIEWS} variant="home" />

      {GOOGLE_PROFILE_URL && (
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnAmber} ${focusRing}`}
          >
            Read all Google reviews
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </div>
  );
}