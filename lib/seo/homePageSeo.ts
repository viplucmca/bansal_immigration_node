import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * Homepage SEO — synced with Bansal-Homepage-Preview.html `PAGE` object (SEO tags panel).
 */
export const HOME_PAGE_SEO = {
  title: 'Registered Migration Agents Australia | Bansal Immigration',
  description:
    'Book an appointment with OMARA-registered migration agents. Clear advice on skilled, student, partner and employer visas, in person, by phone or video',
  h1: 'Registered Migration Agents for Your Australian Visa',
  canonical: `${SITE_ORIGIN}/`,
  openGraphTitle: 'Book a Registered Migration Agent',
  openGraphDescription:
    'Plain-English visa advice from OMARA-registered migration agents. Book in person, by phone or by video.',
  openGraphImage: '/img/og/home-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'Registered migration agents in Melbourne and Adelaide',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
  /** FAQPage schema: preview specifies 12 questions. */
  schemaFaqLimit: 12,
  videoObjectDefaultDescription:
    'A short look at the situation and how the process worked. Results differ for every case.',
} as const;

export function buildHomePageMetadata(): Metadata {
  return {
    title: { absolute: HOME_PAGE_SEO.title },
    description: HOME_PAGE_SEO.description,
    alternates: {
      canonical: HOME_PAGE_SEO.canonical,
    },
    openGraph: {
      title: HOME_PAGE_SEO.openGraphTitle,
      description: HOME_PAGE_SEO.openGraphDescription,
      url: HOME_PAGE_SEO.canonical,
      siteName: HOME_PAGE_SEO.siteName,
      locale: HOME_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: HOME_PAGE_SEO.openGraphImage,
          width: HOME_PAGE_SEO.openGraphImageWidth,
          height: HOME_PAGE_SEO.openGraphImageHeight,
          alt: HOME_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: HOME_PAGE_SEO.twitterCard,
      title: HOME_PAGE_SEO.openGraphTitle,
      description: HOME_PAGE_SEO.openGraphDescription,
      images: [HOME_PAGE_SEO.openGraphImage],
    },
  };
}