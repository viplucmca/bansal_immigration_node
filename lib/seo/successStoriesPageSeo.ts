import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * Success Stories page SEO — synced with Bansal Success Stories SEO Preview.html.
 * Schema: CollectionPage with ItemList, BreadcrumbList.
 */
export const SUCCESS_STORIES_PAGE_SEO = {
  title: 'Visa Success Stories | Bansal Immigration Clients',
  description:
    'Real visa stories from clients of Bansal Immigration: skilled, student, PR and citizenship outcomes. Every case differs, and results are never guaranteed.',
  h1: 'Visa Success Stories from Bansal Immigration Clients',
  canonical: `${SITE_ORIGIN}/success-stories`,
  openGraphTitle: 'Visa Success Stories | Bansal Immigration Clients',
  openGraphDescription:
    'Real visa stories from clients of Bansal Immigration: skilled, student, PR and citizenship outcomes. Every case differs, and results are never guaranteed.',
  openGraphImage: '/img/og/success-stories-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'Visa Success Stories | Bansal Immigration Clients',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildSuccessStoriesPageMetadata(): Metadata {
  return {
    title: { absolute: SUCCESS_STORIES_PAGE_SEO.title },
    description: SUCCESS_STORIES_PAGE_SEO.description,
    alternates: {
      canonical: SUCCESS_STORIES_PAGE_SEO.canonical,
    },
    openGraph: {
      title: SUCCESS_STORIES_PAGE_SEO.openGraphTitle,
      description: SUCCESS_STORIES_PAGE_SEO.openGraphDescription,
      url: SUCCESS_STORIES_PAGE_SEO.canonical,
      siteName: SUCCESS_STORIES_PAGE_SEO.siteName,
      locale: SUCCESS_STORIES_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: SUCCESS_STORIES_PAGE_SEO.openGraphImage,
          width: SUCCESS_STORIES_PAGE_SEO.openGraphImageWidth,
          height: SUCCESS_STORIES_PAGE_SEO.openGraphImageHeight,
          alt: SUCCESS_STORIES_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: SUCCESS_STORIES_PAGE_SEO.twitterCard,
      title: SUCCESS_STORIES_PAGE_SEO.openGraphTitle,
      description: SUCCESS_STORIES_PAGE_SEO.openGraphDescription,
      images: [SUCCESS_STORIES_PAGE_SEO.openGraphImage],
    },
  };
}
