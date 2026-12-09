import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * Blogs & Guides page SEO — synced with Bansal Blogs And Guides SEO Preview.html.
 * Schema: CollectionPage with ItemList, BreadcrumbList.
 */
export const BLOGS_PAGE_SEO = {
  title: 'Australian Immigration News and Guides | Bansal Immigration',
  description:
    'Policy updates and practical visa guides on skilled, student, partner and state nomination visas, reviewed by registered migration agents.',
  h1: 'Australian Immigration News & Guides',
  canonical: `${SITE_ORIGIN}/blogs`,
  openGraphTitle: 'Australian Immigration News and Guides | Bansal Immigration',
  openGraphDescription:
    'Policy updates and practical visa guides on skilled, student, partner and state nomination visas, reviewed by registered migration agents.',
  openGraphImage: '/img/og/blogs-guides-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'Australian Immigration News and Guides | Bansal Immigration',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildBlogsPageMetadata(): Metadata {
  return {
    title: { absolute: BLOGS_PAGE_SEO.title },
    description: BLOGS_PAGE_SEO.description,
    alternates: {
      canonical: BLOGS_PAGE_SEO.canonical,
    },
    openGraph: {
      title: BLOGS_PAGE_SEO.openGraphTitle,
      description: BLOGS_PAGE_SEO.openGraphDescription,
      url: BLOGS_PAGE_SEO.canonical,
      siteName: BLOGS_PAGE_SEO.siteName,
      locale: BLOGS_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: BLOGS_PAGE_SEO.openGraphImage,
          width: BLOGS_PAGE_SEO.openGraphImageWidth,
          height: BLOGS_PAGE_SEO.openGraphImageHeight,
          alt: BLOGS_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: BLOGS_PAGE_SEO.twitterCard,
      title: BLOGS_PAGE_SEO.openGraphTitle,
      description: BLOGS_PAGE_SEO.openGraphDescription,
      images: [BLOGS_PAGE_SEO.openGraphImage],
    },
  };
}
