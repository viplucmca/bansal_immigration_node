'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GoogleReview, GoogleReviewCategory } from '@/lib/data/googleReviews';
import { reviewInitials } from '@/lib/data/googleReviews';
import { GOOGLE_RATING } from '@/lib/siteConfig';

type FilterKey = 'all' | GoogleReviewCategory;

const CATEGORY_LABELS: Record<GoogleReviewCategory, string> = {
  skilled: 'Skilled Migration (189/190/491)',
  student: 'Student Visas (500)',
  partner: 'Partner Visas (820/801)',
  employer: 'Employer Sponsored (482/186)',
  family: 'Parent and Family Visas',
  general: 'Other Google reviews',
};

const CAROUSEL_GAP_PX = 24;
const CAROUSEL_AUTO_MS = 6_000;

function filterOptionsForReviews(reviews: GoogleReview[]): { key: FilterKey; label: string }[] {
  const options: { key: FilterKey; label: string }[] = [{ key: 'all', label: 'All reviews' }];
  (Object.keys(CATEGORY_LABELS) as GoogleReviewCategory[]).forEach((key) => {
    if (reviews.some((r) => r.category === key)) {
      options.push({ key, label: CATEGORY_LABELS[key] });
    }
  });
  return options;
}

function formatGoogleTotal(count: number | null): string {
  if (count == null) return 'many';
  return count.toLocaleString('en-AU');
}

function perViewForWidth(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export interface FaqItem {
  question: string;
  answer: string;
}

function StarRow() {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, idx) => (
        <span key={idx} className="i fill" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </span>
      ))}
    </span>
  );
}

function ReviewCard({
  review,
  isOpen,
  onToggle,
}: {
  review: GoogleReview;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <article className={`card rv${isOpen ? ' open' : ''}`}>
      <div className="top">
        <StarRow />
        <span className="when">{review.relativeTime}</span>
      </div>
      <q>{review.quote}</q>
      <button className="x-more" type="button" aria-expanded={isOpen} onClick={onToggle}>
        {isOpen ? 'Show less' : 'Read more'}
      </button>
      <footer>
        <span className="av">{reviewInitials(review)}</span>
        <div>
          <strong>{review.name}</strong>
          <span>{review.serviceLabel}</span>
        </div>
      </footer>
    </article>
  );
}

function ReviewsCarousel({ reviews }: { reviews: GoogleReview[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const [paused, setPaused] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const maxIndex = Math.max(0, reviews.length - perView);
  const pageCount = maxIndex + 1;
  const canMove = maxIndex > 0;

  const scrollToIndex = useCallback((next: number, behavior: ScrollBehavior = 'smooth') => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>('[data-carousel-slide]');
    if (!slide) return;
    const step = slide.offsetWidth + CAROUSEL_GAP_PX;
    el.scrollTo({ left: next * step, behavior });
  }, []);

  const syncIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>('[data-carousel-slide]');
    if (!slide) return;
    const step = slide.offsetWidth + CAROUSEL_GAP_PX;
    const i = Math.round(el.scrollLeft / step);
    setIndex(Math.min(i, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    setIndex(0);
    scrollToIndex(0, 'auto');
    setExpandedIds({});
  }, [reviews, scrollToIndex]);

  useEffect(() => {
    const update = () => setPerView(perViewForWidth(window.innerWidth));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const cap = Math.max(0, reviews.length - perView);
    setIndex((i) => {
      const clamped = Math.min(i, cap);
      scrollToIndex(clamped, 'auto');
      return clamped;
    });
  }, [perView, reviews.length, scrollToIndex]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!canMove) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    const tick = () => {
      if (pausedRef.current) return;
      setIndex((current) => {
        const next = current >= maxIndex ? 0 : current + 1;
        scrollToIndex(next);
        return next;
      });
    };

    const id = window.setInterval(tick, CAROUSEL_AUTO_MS);
    return () => window.clearInterval(id);
  }, [canMove, maxIndex, scrollToIndex]);

  const go = (dir: -1 | 1) => {
    setIndex((current) => {
      const next =
        dir === 1 ? (current >= maxIndex ? 0 : current + 1) : current <= 0 ? maxIndex : current - 1;
      scrollToIndex(next);
      return next;
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className="x-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      {canMove && (
        <div className="x-carousel-nav">
          <button
            type="button"
            className="x-carousel-btn"
            aria-label="Show previous reviews"
            onClick={() => go(-1)}
          >
            <span className="i s20" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </span>
          </button>
          <button
            type="button"
            className="x-carousel-btn"
            aria-label="Show next reviews"
            onClick={() => go(1)}
          >
            <span className="i s20" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </span>
          </button>
        </div>
      )}

      <div className="x-carousel-viewport">
        <div
          ref={trackRef}
          className="x-carousel-track"
          onScroll={syncIndex}
          aria-live="polite"
          aria-roledescription="carousel"
          aria-label="Latest Google client reviews"
        >
          {reviews.map((review) => (
            <div key={review.id} className="x-carousel-slide" data-carousel-slide>
              <ReviewCard
                review={review}
                isOpen={!!expandedIds[review.id]}
                onToggle={() => toggleExpand(review.id)}
              />
            </div>
          ))}
        </div>
      </div>

      {canMove && (
        <div className="x-carousel-dots" role="tablist" aria-label="Review slides">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Go to review slide ${i + 1} of ${pageCount}`}
              className={index === i ? 'is-active' : undefined}
              onClick={() => {
                setIndex(i);
                scrollToIndex(i);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

type ReviewsProps = {
  reviews: GoogleReview[];
  totalOnGoogle: number | null;
};

export function TestimonialsReviewsClient({ reviews, totalOnGoogle }: ReviewsProps) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filterOptions = useMemo(() => filterOptionsForReviews(reviews), [reviews]);

  const visibleReviews =
    filter === 'all' ? reviews : reviews.filter((r) => r.category === filter);

  return (
    <>
      <div className="x-filter" role="group" aria-label="Filter reviews by visa type">
        {filterOptions.map((opt) => (
          <button
            key={opt.key}
            type="button"
            aria-pressed={filter === opt.key}
            onClick={() => setFilter(opt.key)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <p className="x-resultbar" aria-live="polite">
        Rated <strong>{GOOGLE_RATING}</strong> out of 5 on Google
        {totalOnGoogle != null ? (
          <>
            {' '}
            · <strong>{formatGoogleTotal(totalOnGoogle)}</strong> reviews
          </>
        ) : null}
      </p>

      {visibleReviews.length > 0 ? (
        <ReviewsCarousel reviews={visibleReviews} />
      ) : (
        <div className="x-empty show">
          No reviews in this group on this page yet. See all reviews on Google.
        </div>
      )}
    </>
  );
}

export function TestimonialsFaqClient({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faqs">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `fa${idx}`;
        return (
          <div key={item.question} className="fq">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span>{item.question}</span>
                <span className="chv">
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </span>
              </button>
            </h3>
            <div className="ans" id={panelId} hidden={!isOpen}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}