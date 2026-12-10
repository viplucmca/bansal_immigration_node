import type { Metadata } from 'next';
import { getCategoryLabel } from '@/components/common/Breadcrumbs';
import VisaPreviewContent from '@/components/content/VisaPreviewContent';
import { getContent, plainText, type ContentPageData } from '@/lib/content';

const SITE = 'https://www.bansalimmigration.com.au';

export function contentMetadata(path: string): Metadata | null {
  const c = getContent(path);
  if (!c) return null;
  const title = c.seo.title || `${c.hero.h1} | Bansal Immigration`;
  const description = c.seo.description || plainText(c.hero.intro[0] || '').slice(0, 155);
  return {
    title,
    description,
    keywords: [c.primaryKeyword, ...c.keywords].filter(Boolean),
    alternates: { canonical: `${SITE}${path}` },
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      type: 'website',
      images: [c.openGraphImage || '/img/team/team-bansal-960.jpg'],
    },
  };
}

export default function ContentPage({ c }: { c: ContentPageData }) {
  const label = getCategoryLabel(c.category);
  const crumbs = c.isHub
    ? [{ label: c.name.replace(/:.*$/, '') }]
    : [{ label, href: `/${c.category}` }, { label: c.name.replace(/:.*$/, '') }];

  const formSection = c.sections.find((s) => s.kind === 'form');

  const updatedLd = c.updated
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: c.hero.h1,
        url: `${SITE}${c.path}`,
        dateModified: c.updated,
      }
    : null;

  const faqLd = c.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: c.faqs.map((f) => ({
          '@type': 'Question',
          name: plainText(f.q),
          acceptedAnswer: { '@type': 'Answer', text: plainText(f.a).replace(/\n- /g, ' ') },
        })),
      }
    : null;

  return (
    <>
      {updatedLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(updatedLd) }} />
      )}
      {faqLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      )}
      <VisaPreviewContent c={c} crumbs={crumbs} formSection={formSection} />
    </>
  );
}
