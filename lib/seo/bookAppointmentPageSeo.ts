import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * Book an Appointment page SEO — synced with Bansal-Book-An-Appointment-SEO-Preview.html.
 * Schema: WebPage with BreadcrumbList, FAQPage.
 */
export const BOOK_APPOINTMENT_PAGE_SEO = {
  title: 'Book a Migration Agent Appointment | Bansal Immigration',
  description:
    'Book a phone, video or in-person appointment with a registered migration agent in Melbourne or Adelaide. Choose a time that suits you.',
  h1: 'Book an Appointment with a Registered Migration Agent',
  canonical: `${SITE_ORIGIN}/book-an-appointment`,
  openGraphTitle: 'Book a Migration Agent Appointment | Bansal Immigration',
  openGraphDescription:
    'Book a phone, video or in-person appointment with a registered migration agent in Melbourne or Adelaide. Choose a time that suits you.',
  openGraphImage: '/img/og/book-appointment-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'Book a Migration Agent Appointment | Bansal Immigration',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildBookAppointmentPageMetadata(): Metadata {
  return {
    title: { absolute: BOOK_APPOINTMENT_PAGE_SEO.title },
    description: BOOK_APPOINTMENT_PAGE_SEO.description,
    keywords: [
      'book migration agent appointment Melbourne',
      'migration consultation Melbourne',
      'migration agent Adelaide',
      'book visa consultation',
      'online migration consultation',
    ],
    alternates: {
      canonical: BOOK_APPOINTMENT_PAGE_SEO.canonical,
    },
    openGraph: {
      title: BOOK_APPOINTMENT_PAGE_SEO.openGraphTitle,
      description: BOOK_APPOINTMENT_PAGE_SEO.openGraphDescription,
      url: BOOK_APPOINTMENT_PAGE_SEO.canonical,
      siteName: BOOK_APPOINTMENT_PAGE_SEO.siteName,
      locale: BOOK_APPOINTMENT_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: BOOK_APPOINTMENT_PAGE_SEO.openGraphImage,
          width: BOOK_APPOINTMENT_PAGE_SEO.openGraphImageWidth,
          height: BOOK_APPOINTMENT_PAGE_SEO.openGraphImageHeight,
          alt: BOOK_APPOINTMENT_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: BOOK_APPOINTMENT_PAGE_SEO.twitterCard,
      title: BOOK_APPOINTMENT_PAGE_SEO.openGraphTitle,
      description: BOOK_APPOINTMENT_PAGE_SEO.openGraphDescription,
      images: [BOOK_APPOINTMENT_PAGE_SEO.openGraphImage],
    },
  };
}
