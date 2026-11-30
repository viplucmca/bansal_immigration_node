import { BadgeCheck } from 'lucide-react';
import { btnPrimaryLight, container, focusRing } from '@/components/ui/brand';
import GoogleReviewsCarousel from '@/components/home/GoogleReviewsCarousel';
import { CONFIRMED_GOOGLE_REVIEWS } from '@/lib/data/googleReviews';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING } from '@/lib/siteConfig';

export default function HearFromClientsSection() {
  return (
    <div className={container}>
      <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl lg:text-4xl">
        Hear from Clients We Have Helped
      </h2>
      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-900">
        <BadgeCheck className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
        <span>Rated {GOOGLE_RATING} out of 5 on Google</span>
      </p>

      <GoogleReviewsCarousel reviews={CONFIRMED_GOOGLE_REVIEWS} variant="home" />

      {GOOGLE_PROFILE_URL && (
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnPrimaryLight} rounded-full px-8 ${focusRing}`}
          >
            Read all Google reviews
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </div>
  );
}