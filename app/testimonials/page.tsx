import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { getTestimonialsPageReviews } from '@/lib/data/getTestimonialsPageReviews';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/siteConfig';
import {
  TESTIMONIALS_PAGE_SEO,
  buildTestimonialsPageMetadata,
} from '@/lib/seo/testimonialsPageSeo';
import { ORG_ID, SITE_ORIGIN, WEBSITE_ID } from '@/lib/site/offices';
import {
  TestimonialsFaqClient,
  TestimonialsReviewsClient,
  type FaqItem,
} from './TestimonialsClient';
import './testimonials-preview.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = buildTestimonialsPageMetadata();

const FAQS: FaqItem[] = [
  {
    question: 'Are these reviews real?',
    answer:
      'They are from Google. You can read the full list on our Google Business profile and check them yourself.',
  },
  {
    question: 'Do you only show positive reviews?',
    answer:
      'The reviews on this page are a selection. The complete list, including every rating, is on Google.',
  },
  {
    question: 'Can I speak to a past client?',
    answer:
      'We cannot share client details without permission. You can read the reviews on Google and ask us any question at your consultation.',
  },
  {
    question: 'Does a good review mean my visa will be approved?',
    answer:
      'No. Each application is assessed on its own facts by the Department of Home Affairs.',
  },
  {
    question: 'How do I leave a review?',
    answer: 'Use the Leave a review on Google button on this page.',
  },
];

const REVIEWS_LD_JSON = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${TESTIMONIALS_PAGE_SEO.canonical}#webpage`,
      url: TESTIMONIALS_PAGE_SEO.canonical,
      name: 'Client Reviews and Testimonials',
      description: TESTIMONIALS_PAGE_SEO.description,
      inLanguage: 'en-AU',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}${TESTIMONIALS_PAGE_SEO.openGraphImage}`,
        width: TESTIMONIALS_PAGE_SEO.openGraphImageWidth,
        height: TESTIMONIALS_PAGE_SEO.openGraphImageHeight,
      },
      dateModified: '2026-12-08',
      breadcrumb: { '@id': `${TESTIMONIALS_PAGE_SEO.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${TESTIMONIALS_PAGE_SEO.canonical}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_ORIGIN,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Client Reviews',
          item: TESTIMONIALS_PAGE_SEO.canonical,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ],
};

export default async function TestimonialsPage() {
  const { reviews, totalOnGoogle } = await getTestimonialsPageReviews(GOOGLE_REVIEW_COUNT);

  const googleLinkProps = GOOGLE_PROFILE_URL
    ? {
        href: GOOGLE_PROFILE_URL,
        target: '_blank' as const,
        rel: 'noopener noreferrer',
      }
    : { href: '#' };

  return (
    <div className={`tm-preview ${inter.className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(REVIEWS_LD_JSON) }}
      />

      {/* Breadcrumbs */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Client Reviews</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero solo">
        <div className="wrap">
          <div>
            <span className="badge">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>{' '}
              Verified Google reviews
            </span>
            <h1>{TESTIMONIALS_PAGE_SEO.h1}</h1>
            <p className="lead">
              These are reviews from people we have worked with in Melbourne, Adelaide and
              overseas. Every review comes from Google. Read the ones closest to your visa type,
              then check the full list on Google yourself.
            </p>
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a Consultation{' '}
                <span className="i s20 go" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <a className="btn btn-light" {...googleLinkProps}>
                <span className="i s20" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </span>{' '}
                Read all reviews on Google
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Google Rating Card */}
      <section className="x-ratecard">
        <div className="wrap">
          <div className="x-rate">
            <div className="big">
              {GOOGLE_RATING}
              <small> / 5</small>
            </div>
            <div>
              <span className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <span key={idx} className="i fill" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </span>
                ))}
              </span>
              <p>
                Google rating, as shown on our Google Business profile. See Google for the current
                rating.
              </p>
            </div>
            <span className="gbadge">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
                </svg>
              </span>{' '}
              Google reviews
            </span>
          </div>
        </div>
      </section>

      {/* Reviews grouped by visa type */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">Reviews grouped by visa type</p>
            <h2>Reviews grouped by visa type</h2>
            <p className="lede">
              Choose a visa type to see reviews from clients in a similar situation.
            </p>
          </div>

          <TestimonialsReviewsClient reviews={reviews} totalOnGoogle={totalOnGoogle} />

          <div className="x-center">
            <Link className="btn btn-outline" href="/success-stories">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
              </span>{' '}
              Read case studies
            </Link>
          </div>
        </div>
      </section>

      {/* A note on reviews & Leave a review */}
      <section className="sec alt">
        <div className="wrap">
          <div className="x-note">
            <article className="card">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <h3>A note on reviews</h3>
              <p>
                Every client&apos;s situation is different. A good review for one visa does not mean
                the same result for you. Visa decisions are made by the Department of Home Affairs,
                and we cannot promise any outcome.
              </p>
            </article>

            <article className="card">
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
              </span>
              <h3>Are you a current or former client?</h3>
              <p>
                Your honest feedback helps other people choose an adviser. If you worked with us,
                you can share your experience on Google.
              </p>
              <a className="btn btn-primary" {...googleLinkProps}>
                <span className="i s20" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </span>{' '}
                Leave a review on Google
              </a>
              <p className="fine">
                We do not pay for reviews and we do not ask clients to leave only positive ones.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">FAQs</p>
            <h2>Questions about our reviews</h2>
          </div>
          <TestimonialsFaqClient items={FAQS} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="sec dark final">
        <div className="wrap">
          <h2>Start with a conversation</h2>
          <p className="lead">
            Book an appointment with a registered migration agent in Melbourne, Adelaide or by
            video.
          </p>
          <div className="btnrow">
            <Link className="btn btn-gold" href="/book-an-appointment">
              Book a Consultation{' '}
              <span className="i s20 go" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
            <a className="btn btn-light" href="tel:+61396021330">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>{' '}
              Call +61 3 9602 1330
            </a>
          </div>
          <p className="fine">
            Visa outcomes are decided by the Department of Home Affairs. Information on this site is
            general and does not replace personal advice.
          </p>
        </div>
      </section>
    </div>
  );
}
