import JsonLd from '@/components/seo/JsonLd';
import type { VisaPreviewFaq } from '@/lib/seo/visaPreviewFaqs';

const SITE = 'https://www.bansalimmigration.com.au';

export function VisaPreviewJsonLd({
  path,
  pageName,
  h1,
  description,
  updated,
  faqs,
}: {
  path: string;
  pageName: string;
  h1: string;
  description?: string;
  updated?: string;
  faqs: VisaPreviewFaq[];
}) {
  const breadcrumbLd = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Skilled Migration',
        item: `${SITE}/migrate-to-australia`,
      },
      { '@type': 'ListItem', position: 3, name: pageName, item: `${SITE}${path}` },
    ],
  };

  const webPageLd = {
    '@type': 'WebPage',
    name: h1,
    ...(description ? { description } : {}),
    url: `${SITE}${path}`,
    ...(updated ? { dateModified: updated } : {}),
  };

  const faqLd =
    faqs.length > 0
      ? {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbLd, webPageLd, ...(faqLd ? [faqLd] : [])],
  };
  return <JsonLd data={graph} />;
}