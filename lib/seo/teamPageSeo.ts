import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

/**
 * Team page SEO — synced with Bansal-Team-Page-Live-Preview.html `PAGE` object (SEO tags panel).
 */
export const TEAM_PAGE_SEO = {
  title: 'Meet Our Registered Migration Agents | Bansal Immigration',
  description:
    "Choose your migration agent. See each OMARA-registered agent's MARN, languages and visa focus, then book online, by phone or by video.",
  h1: 'Meet the Migration Agents Behind Your Visa Advice',
  heroLead:
    "Every adviser at Bansal Immigration is a registered migration agent. See each person's MARN, languages and visa focus, check their registration on the OMARA register, and choose the agent who suits your situation.",
  canonical: `${SITE_ORIGIN}/team`,
  openGraphTitle: 'Meet Our Registered Migration Agents',
  openGraphDescription:
    "Check each agent's MARN, languages and visa focus, then book with the right person.",
  openGraphImage: '/img/team/team-bansal-1200x630.jpg',
  openGraphImageWidth: 1200,
  openGraphImageHeight: 630,
  openGraphImageAlt: 'The Bansal Immigration team of registered migration agents',
  siteName: 'Bansal Immigration',
  locale: 'en_AU',
  twitterCard: 'summary_large_image' as const,
} as const;

export function buildTeamPageMetadata(): Metadata {
  return {
    title: { absolute: TEAM_PAGE_SEO.title },
    description: TEAM_PAGE_SEO.description,
    alternates: {
      canonical: TEAM_PAGE_SEO.canonical,
    },
    openGraph: {
      title: TEAM_PAGE_SEO.openGraphTitle,
      description: TEAM_PAGE_SEO.openGraphDescription,
      url: TEAM_PAGE_SEO.canonical,
      siteName: TEAM_PAGE_SEO.siteName,
      locale: TEAM_PAGE_SEO.locale,
      type: 'website',
      images: [
        {
          url: TEAM_PAGE_SEO.openGraphImage,
          width: TEAM_PAGE_SEO.openGraphImageWidth,
          height: TEAM_PAGE_SEO.openGraphImageHeight,
          alt: TEAM_PAGE_SEO.openGraphImageAlt,
        },
      ],
    },
    twitter: {
      card: TEAM_PAGE_SEO.twitterCard,
      title: TEAM_PAGE_SEO.openGraphTitle,
      description: TEAM_PAGE_SEO.openGraphDescription,
      images: [TEAM_PAGE_SEO.openGraphImage],
    },
  };
}