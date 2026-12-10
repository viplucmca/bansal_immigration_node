import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site/offices';

export const ASSISTANT_PAGE_SEO = {
  title: 'Immigration Assistant | Bansal Immigration',
  description:
    'Ask about consultation fees, visa services, office hours and online booking. General information only — book a consultation for personal advice.',
  h1: 'Immigration assistant',
  canonical: `${SITE_ORIGIN}/assistant`,
} as const;

export function buildAssistantPageMetadata(): Metadata {
  return {
    title: { absolute: ASSISTANT_PAGE_SEO.title },
    description: ASSISTANT_PAGE_SEO.description,
    alternates: { canonical: ASSISTANT_PAGE_SEO.canonical },
    robots: { index: true, follow: true },
  };
}