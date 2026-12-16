import type { GoogleReview, GoogleReviewCategory } from '@/lib/data/googleReviews';

const AVATAR_CLASSES = [
  'bg-rose-600',
  'bg-violet-600',
  'bg-teal-600',
  'bg-slate-500',
  'bg-amber-500',
  'bg-indigo-600',
  'bg-brand-800',
] as const;

function slugId(name: string, time: number): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${base || 'review'}-${time}`;
}

function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

function inferCategory(text: string): GoogleReviewCategory {
  const t = text.toLowerCase();
  if (/\b(partner|spouse|husband|wife|820|801|de facto)\b/.test(t)) return 'partner';
  if (/\b(student|subclass 500|study|course|coe)\b/.test(t)) return 'student';
  if (/\b(482|186|482|employer|nomination|sponsor)\b/.test(t)) return 'employer';
  if (/\b(parent|143|864|family visa|contributory parent)\b/.test(t)) return 'family';
  if (/\b(189|190|491|pr\b|permanent residency|skilled|gsm)\b/.test(t)) return 'skilled';
  return 'general';
}

type PlacesReview = {
  author_name?: string;
  rating?: number;
  text?: string;
  relative_time_description?: string;
  time?: number;
};

type PlacesDetailsResponse = {
  status?: string;
  result?: {
    reviews?: PlacesReview[];
    rating?: number;
    user_ratings_total?: number;
  };
};

export type GooglePlaceReviewStats = {
  rating: number | null;
  userRatingsTotal: number | null;
};

function mapReview(review: PlacesReview, index: number): GoogleReview | null {
  const name = review.author_name?.trim();
  const quote = review.text?.trim();
  if (!name || !quote) return null;

  const time = typeof review.time === 'number' ? review.time : Date.now() / 1000;
  const category = inferCategory(quote);

  return {
    id: slugId(name, time),
    name,
    role: 'Google review',
    category,
    serviceLabel: 'Google review',
    serviceHref: '/testimonials',
    date: new Date(time * 1000).toLocaleDateString('en-AU', { month: 'long', year: 'numeric' }),
    relativeTime: review.relative_time_description?.trim() || 'Recently',
    publishedAt: time,
    rating: review.rating ?? 5,
    quote,
    avatarClass: AVATAR_CLASSES[index % AVATAR_CLASSES.length],
    confirmed: true,
  };
}

function placeIdsFromEnv(): string[] {
  const ids: string[] = [];
  const multi = process.env.GOOGLE_PLACE_IDS?.trim();
  if (multi) {
    ids.push(...multi.split(',').map((id) => id.trim()).filter(Boolean));
  }
  const single = process.env.GOOGLE_PLACE_ID?.trim();
  if (single && !ids.includes(single)) ids.push(single);
  return ids;
}

async function fetchPlaceDetails(
  placeId: string,
  key: string,
): Promise<{ reviews: GoogleReview[]; stats: GooglePlaceReviewStats }> {
  const url = new URL('https://maps.googleapis.com/maps/api/place/details/json');
  url.searchParams.set('place_id', placeId);
  url.searchParams.set('fields', 'reviews,rating,user_ratings_total');
  url.searchParams.set('key', key);

  const res = await fetch(url.toString(), { next: { revalidate: 86_400 } });
  if (!res.ok) {
    return { reviews: [], stats: { rating: null, userRatingsTotal: null } };
  }

  const data = (await res.json()) as PlacesDetailsResponse;
  if (data.status !== 'OK') {
    return {
      reviews: [],
      stats: {
        rating: data.result?.rating ?? null,
        userRatingsTotal: data.result?.user_ratings_total ?? null,
      },
    };
  }

  const reviews =
    data.result?.reviews
      ?.map((r, i) => mapReview(r, i))
      .filter((r): r is GoogleReview => Boolean(r)) ?? [];

  return {
    reviews,
    stats: {
      rating: data.result?.rating ?? null,
      userRatingsTotal: data.result?.user_ratings_total ?? null,
    },
  };
}

/** Up to five recent reviews per Google Place id (when API key + place id are set). */
export async function fetchGooglePlaceReviews(): Promise<{
  reviews: GoogleReview[];
  stats: GooglePlaceReviewStats;
}> {
  const key = process.env.GOOGLE_PLACES_API_KEY ?? process.env.GOOGLE_MAPS_API_KEY;
  const placeIds = placeIdsFromEnv();
  if (!key || placeIds.length === 0) {
    return { reviews: [], stats: { rating: null, userRatingsTotal: null } };
  }

  try {
    const batches = await Promise.all(placeIds.map((id) => fetchPlaceDetails(id, key)));
    const reviews: GoogleReview[] = [];
    let rating: number | null = null;
    let userRatingsTotal: number | null = null;

    for (const batch of batches) {
      reviews.push(...batch.reviews);
      if (batch.stats.userRatingsTotal != null) {
        userRatingsTotal = Math.max(userRatingsTotal ?? 0, batch.stats.userRatingsTotal);
      }
      if (batch.stats.rating != null && rating == null) {
        rating = batch.stats.rating;
      }
    }

    return { reviews, stats: { rating, userRatingsTotal } };
  } catch {
    return { reviews: [], stats: { rating: null, userRatingsTotal: null } };
  }
}

export function mergeGoogleReviews(staticReviews: GoogleReview[], liveReviews: GoogleReview[]): GoogleReview[] {
  const seen = new Set(staticReviews.map((r) => normalizeName(r.name)));
  const merged = [...staticReviews];
  for (const review of liveReviews) {
    const key = normalizeName(review.name);
    if (seen.has(key)) continue;
    merged.push(review);
    seen.add(key);
  }
  return merged;
}