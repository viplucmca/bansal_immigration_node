import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * Contact page SEO — synced with Bansal-Contact-Page-SEO-Preview.html.
 * Schema: ContactPage with BreadcrumbList, FAQPage via `ContactJsonLd`.
 */
export const CONTACT_PAGE_SEO = {
  title: 'Contact Bansal Immigration | Migration Agents Melbourne',
  description:
    'Call, email or visit our Melbourne and Adelaide offices. Send an enquiry and a registered migration agent will reply within one business day.',
  h1: 'Contact Bansal Immigration',
  canonical: `${SITE_ORIGIN}/contact`,
  openGraphTitle: 'Contact Bansal Immigration | Migration Agents Melbourne',
  openGraphDescription:
    'Call, email or visit our Melbourne and Adelaide offices. Send an enquiry and a registered migration agent will reply within one business day.',
  openGraphImage: '/img/contact/contact-bansal-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'Contact Bansal Immigration | Migration Agents Melbourne',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildContactPageMetadata(): Metadata {
  return {
    title: { absolute: CONTACT_PAGE_SEO.title },
    description: CONTACT_PAGE_SEO.description,
    keywords: [
      'contact Bansal Immigration',
      'migration agent Melbourne contact',
      'migration agent Adelaide contact',
      'book migration consultation',
      'Australian visa advice phone',
      'contact migration agent Melbourne',
      'migration agent phone number',
      'visa enquiry Melbourne',
    ],
    alternates: {
      canonical: CONTACT_PAGE_SEO.canonical,
    },
    openGraph: {
      title: CONTACT_PAGE_SEO.openGraphTitle,
      description: CONTACT_PAGE_SEO.openGraphDescription,
      url: CONTACT_PAGE_SEO.canonical,
      siteName: CONTACT_PAGE_SEO.siteName,
      locale: CONTACT_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: CONTACT_PAGE_SEO.openGraphImage,
          width: CONTACT_PAGE_SEO.openGraphImageWidth,
          height: CONTACT_PAGE_SEO.openGraphImageHeight,
          alt: CONTACT_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: CONTACT_PAGE_SEO.twitterCard,
      title: CONTACT_PAGE_SEO.openGraphTitle,
      description: CONTACT_PAGE_SEO.openGraphDescription,
      images: [CONTACT_PAGE_SEO.openGraphImage],
    },
  };
}
