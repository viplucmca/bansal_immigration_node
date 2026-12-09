import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * Client Reviews / Testimonials page SEO — synced with Bansal-Client-Reviews-SEO-Preview.html.
 * Schema: WebPage with BreadcrumbList, FAQPage (no review or rating markup).
 */
export const TESTIMONIALS_PAGE_SEO = {
  title: 'Client Reviews and Testimonials | Bansal Immigration',
  description:
    'Read Google reviews from clients of Bansal Immigration in Melbourne and Adelaide, grouped by visa type. Then book a consultation with a registered agent.',
  h1: 'What Our Clients Say About Bansal Immigration',
  canonical: `${SITE_ORIGIN}/testimonials`,
  openGraphTitle: 'Client Reviews and Testimonials | Bansal Immigration',
  openGraphDescription:
    'Read Google reviews from clients of Bansal Immigration in Melbourne and Adelaide, grouped by visa type. Then book a consultation with a registered agent.',
  openGraphImage: '/img/og/client-reviews-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'Client Reviews and Testimonials | Bansal Immigration',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildTestimonialsPageMetadata(): Metadata {
  return {
    title: { absolute: TESTIMONIALS_PAGE_SEO.title },
    description: TESTIMONIALS_PAGE_SEO.description,
    alternates: {
      canonical: TESTIMONIALS_PAGE_SEO.canonical,
    },
    openGraph: {
      title: TESTIMONIALS_PAGE_SEO.openGraphTitle,
      description: TESTIMONIALS_PAGE_SEO.openGraphDescription,
      url: TESTIMONIALS_PAGE_SEO.canonical,
      siteName: TESTIMONIALS_PAGE_SEO.siteName,
      locale: TESTIMONIALS_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: TESTIMONIALS_PAGE_SEO.openGraphImage,
          width: TESTIMONIALS_PAGE_SEO.openGraphImageWidth,
          height: TESTIMONIALS_PAGE_SEO.openGraphImageHeight,
          alt: TESTIMONIALS_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: TESTIMONIALS_PAGE_SEO.twitterCard,
      title: TESTIMONIALS_PAGE_SEO.openGraphTitle,
      description: TESTIMONIALS_PAGE_SEO.openGraphDescription,
      images: [TESTIMONIALS_PAGE_SEO.openGraphImage],
    },
  };
}
