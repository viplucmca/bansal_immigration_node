import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { getSuccessStories } from '@/lib/db';
import {
  SUCCESS_STORIES_PAGE_SEO,
  buildSuccessStoriesPageMetadata,
} from '@/lib/seo/successStoriesPageSeo';
import { ORG_ID, SITE_ORIGIN, WEBSITE_ID } from '@/lib/site/offices';
import SuccessStoriesClient from './SuccessStoriesClient';
import './success-stories-preview.css';

/** ISR window (seconds). Keep in sync with lib/cache/publicPages.ts */
export const revalidate = 3600;

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = buildSuccessStoriesPageMetadata();

function toSafeDateString(val: unknown): string | undefined {
  if (val == null) return undefined;
  if (val instanceof Date) return Number.isNaN(val.getTime()) ? undefined : val.toISOString();
  const s = String(val).trim();
  return s || undefined;
}

export default async function SuccessStoriesPage() {
  const rawStories = await getSuccessStories();
  const allStories = rawStories.map((s) => ({
    ...s,
    success_date: toSafeDateString(s.success_date),
    created_at: toSafeDateString(s.created_at),
    updated_at: toSafeDateString(s.updated_at),
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SUCCESS_STORIES_PAGE_SEO.canonical}#webpage`,
        url: SUCCESS_STORIES_PAGE_SEO.canonical,
        name: 'Visa Success Stories',
        description: SUCCESS_STORIES_PAGE_SEO.description,
        inLanguage: 'en-AU',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_ORIGIN}${SUCCESS_STORIES_PAGE_SEO.openGraphImage}`,
          width: SUCCESS_STORIES_PAGE_SEO.openGraphImageWidth,
          height: SUCCESS_STORIES_PAGE_SEO.openGraphImageHeight,
        },
        dateModified: '2026-12-08',
        mainEntity: { '@id': `${SUCCESS_STORIES_PAGE_SEO.canonical}#list` },
        breadcrumb: { '@id': `${SUCCESS_STORIES_PAGE_SEO.canonical}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SUCCESS_STORIES_PAGE_SEO.canonical}#breadcrumb`,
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
            name: 'Success Stories',
            item: SUCCESS_STORIES_PAGE_SEO.canonical,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SUCCESS_STORIES_PAGE_SEO.canonical}#list`,
        itemListElement: allStories.map((story, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SUCCESS_STORIES_PAGE_SEO.canonical}/${story.slug}`,
          name: story.title,
        })),
      },
    ],
  };

  return (
    <div className={`ss-preview ${inter.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Success Stories</span>
            </li>
          </ol>
        </div>
      </nav>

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
              Real client outcomes
            </span>
            <h1>{SUCCESS_STORIES_PAGE_SEO.h1}</h1>
            <p className="lead">
              Real stories, video interviews, and visa outcomes from clients who achieved their
              Australian migration goals with Bansal Immigration.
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
              <Link className="btn btn-light" href="/testimonials">
                <span className="i s20" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </span>{' '}
                Read client reviews
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="proofbar">
        <div className="wrap">
          <ul className="proof">
            <li>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16" />
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                  </svg>
                </span>
              </span>
              <div>
                <strong>{allStories.length} Documented Success Stories</strong>
                <span className="d">Real clients and real outcomes.</span>
              </div>
            </li>
            <li>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
                  </svg>
                </span>
              </span>
              <div>
                <strong>Skilled, Student, PR and Citizenship</strong>
                <span className="d">Stories across the main visa types.</span>
              </div>
            </li>
            <li>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <div>
                <strong>Registered Migration Agents</strong>
                <span className="d">Every case is handled by a registered agent.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">Our clients&apos; stories</p>
            <h2>Stories from clients we have helped</h2>
            <p className="lede">Filter by visa type to find a story close to your situation.</p>
          </div>

          <SuccessStoriesClient initialStories={allStories} />

          <div className="x-disclaim">
            <span className="tile">
              <span className="i" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
            </span>
            <p>
              <strong>Every case is different.</strong> These stories show real outcomes, but a good
              result for one client does not mean the same result for you. Visa decisions are made
              by the Department of Home Affairs, and we cannot promise any outcome.
            </p>
          </div>
        </div>
      </section>

      <section className="sec dark final">
        <div className="wrap">
          <h2>Want to be our next success story?</h2>
          <p className="lead">
            Book an appointment with a registered migration agent. We will explain your options in
            plain English.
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
