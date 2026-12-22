import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * About page SEO — synced with Bansal-About-Us-Preview.html `PAGE` object (SEO tags panel).
 * Schema: AboutPage, Organization, BreadcrumbList, FAQPage via `AboutJsonLd`.
 */
export const ABOUT_PAGE_SEO = {
  title: 'About Our Registered Migration Agents | Bansal Immigration',
  description:
    'Learn how Bansal Immigration works: OMARA-registered migration agents, honest advice, fees agreed in writing and a team you can check on the register.',
  h1: 'Registered Migration Agents for Australian Visas',
  canonical: `${SITE_ORIGIN}/about`,
  openGraphTitle: 'About Bansal Immigration: Registered Migration Agents You Can Check',
  openGraphDescription:
    'Honest advice, fees agreed in writing and OMARA-registered agents whose MARN you can check yourself.',
  openGraphImage: '/img/team/team-bansal-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'The Bansal Immigration team of registered migration agents',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildAboutPageMetadata(): Metadata {
  return {
    title: { absolute: ABOUT_PAGE_SEO.title },
    description: ABOUT_PAGE_SEO.description,
    alternates: {
      canonical: ABOUT_PAGE_SEO.canonical,
    },
    openGraph: {
      title: ABOUT_PAGE_SEO.openGraphTitle,
      description: ABOUT_PAGE_SEO.openGraphDescription,
      url: ABOUT_PAGE_SEO.canonical,
      siteName: ABOUT_PAGE_SEO.siteName,
      locale: ABOUT_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: ABOUT_PAGE_SEO.openGraphImage,
          width: ABOUT_PAGE_SEO.openGraphImageWidth,
          height: ABOUT_PAGE_SEO.openGraphImageHeight,
          alt: ABOUT_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: ABOUT_PAGE_SEO.twitterCard,
      title: ABOUT_PAGE_SEO.openGraphTitle,
      description: ABOUT_PAGE_SEO.openGraphDescription,
      images: [ABOUT_PAGE_SEO.openGraphImage],
    },
  };
}