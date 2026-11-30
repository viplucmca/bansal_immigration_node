import { BadgeCheck, Star } from 'lucide-react';
import { btnPrimaryLight, container, focusRing } from '@/components/ui/brand';
import { getHomeFeaturedGoogleReviews, type GoogleReview } from '@/lib/data/googleReviews';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING } from '@/lib/siteConfig';

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)] sm:p-7">
      <p className="inline-flex w-fit rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-brand-800">Google review</p>
      <div
        className="mt-3 flex items-center gap-1"
        role="img"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden="true" />
        ))}
        <span className="ml-2 text-xs text-slate-500">{review.relativeTime}</span>
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[0.9375rem]">
        {review.quote}
      </blockquote>
      <footer className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-sm font-bold text-slate-900">{review.name}</p>
        <p className="mt-0.5 text-xs text-slate-500">{review.role}</p>
        <p className="mt-0.5 text-xs text-slate-500">{review.serviceLabel}</p>
      </footer>
    </article>
  );
}

export default function HearFromClientsSection() {
  const reviews = getHomeFeaturedGoogleReviews();

  return (
    <div className={container}>
      <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl lg:text-4xl">
        Hear from Clients We Have Helped
      </h2>
      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-900">
        <BadgeCheck className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
        <span>Rated {GOOGLE_RATING} out of 5 on Google</span>
      </p>

      <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-6 lg:gap-8">
        {reviews.map((review) => (
          <li key={review.id} className="h-full">
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>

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