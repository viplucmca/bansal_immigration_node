import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * ENS 186 page SEO — synced with Bansal-Employer-Nomination-Scheme-186-SEO-Preview.html.
 * Schema: WebPage with BreadcrumbList, FAQPage.
 */
export const ENS_186_PAGE_SEO = {
  title: 'ENS 186 Visa: Streams and Eligibility | Bansal Immigration',
  description:
    'Understand the ENS 186 permanent visa: Transition and Direct Entry streams, salary, age, English, costs and how to apply. Updated for 2026 to 2027.',
  h1: 'Employer Nomination Scheme (ENS) Subclass 186 Visa',
  canonical: `${SITE_ORIGIN}/employer-sponsored/employer-nomination-scheme-visa-subclass-186`,
  openGraphTitle: 'ENS 186 Visa: Streams, Cost and Eligibility | Bansal',
  openGraphDescription:
    'Understand the ENS 186 permanent visa: Transition and Direct Entry streams, salary, age, English, costs and how to apply. Updated for 2026 to 2027.',
  openGraphImage: '/img/employer/employer-nomination-scheme-186-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'ENS 186 Visa: Streams, Cost and Eligibility | Bansal',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildEns186PageMetadata(): Metadata {
  return {
    title: { absolute: ENS_186_PAGE_SEO.title },
    description: ENS_186_PAGE_SEO.description,
    alternates: {
      canonical: ENS_186_PAGE_SEO.canonical,
    },
    openGraph: {
      title: ENS_186_PAGE_SEO.openGraphTitle,
      description: ENS_186_PAGE_SEO.openGraphDescription,
      url: ENS_186_PAGE_SEO.canonical,
      siteName: ENS_186_PAGE_SEO.siteName,
      locale: ENS_186_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: ENS_186_PAGE_SEO.openGraphImage,
          width: ENS_186_PAGE_SEO.openGraphImageWidth,
          height: ENS_186_PAGE_SEO.openGraphImageHeight,
          alt: ENS_186_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: ENS_186_PAGE_SEO.twitterCard,
      title: ENS_186_PAGE_SEO.openGraphTitle,
      description: ENS_186_PAGE_SEO.openGraphDescription,
      images: [ENS_186_PAGE_SEO.openGraphImage],
    },
  };
}
