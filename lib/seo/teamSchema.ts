import type { TeamAgent } from '@/lib/data/teamAgents';
import { TEAM_FAQS } from '@/lib/data/teamPageContent';
import { SITE_ORIGIN } from '@/lib/site/offices';
import { TEAM_PAGE_SEO } from '@/lib/seo/teamPageSeo';

/** JSON-LD: CollectionPage (five agents), FAQPage, BreadcrumbList (preview SEO panel). */
export function buildTeamSchema(agents: TeamAgent[]) {
  const collectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TEAM_PAGE_SEO.title,
    description: TEAM_PAGE_SEO.description,
    url: TEAM_PAGE_SEO.canonical,
    inLanguage: 'en-AU',
    mainEntity: {
      '@type': 'ItemList',
      name: 'Registered migration agents at Bansal Immigration',
      numberOfItems: agents.length,
      itemListElement: agents.map((agent, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: agent.name,
        url: `${SITE_ORIGIN}/team/${agent.id}`,
        item: {
          '@type': 'Person',
          name: agent.name,
          jobTitle: agent.roleLabel,
          identifier: `MARN ${agent.marn}`,
          url: `${SITE_ORIGIN}/team/${agent.id}`,
          worksFor: {
            '@type': 'Organization',
            name: 'Bansal Immigration',
            url: SITE_ORIGIN,
          },
        },
      })),
    },
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TEAM_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const breadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Our Team',
        item: TEAM_PAGE_SEO.canonical,
      },
    ],
  };

  return [collectionPage, faqPage, breadcrumbList];
}