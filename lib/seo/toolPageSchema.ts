import { ORG_ID, SITE_ORIGIN, WEBSITE_ID } from '@/lib/site/offices';

/** WebPage and BreadcrumbList, plus free web tool markup for the calculators. */
export function buildToolPageSchema(input: {
  path: string;
  name: string;
  description: string;
  parent: { name: string; path: string };
  crumb: string;
  freeTool?: boolean;
}): Record<string, unknown> {
  const url = `${SITE_ORIGIN}${input.path}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: input.name,
      description: input.description,
      inLanguage: 'en-AU',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      ...(input.freeTool ? { mainEntity: { '@id': `${url}#tool` } } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: input.parent.name, item: `${SITE_ORIGIN}${input.parent.path}` },
        { '@type': 'ListItem', position: 3, name: input.crumb, item: url },
      ],
    },
  ];
  if (input.freeTool) {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${url}#tool`,
      name: input.crumb,
      url,
      description: input.description,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD' },
      provider: { '@id': ORG_ID },
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
