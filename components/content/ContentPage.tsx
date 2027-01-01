import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceV3ContentPage } from '@/components/service/ServiceV3ContentPage';
import { getContent, plainText, type ContentPageData } from '@/lib/content';
import { brandTitle } from '@/lib/seo/pageMeta';
import { resolvePublicWebPath } from '@/lib/site/publicFile';
import { migrateV3PropsForPage } from '@/lib/servicePage/migrateV3Props';

const SITE = 'https://www.bansalimmigration.com.au';

export function contentMetadata(path: string): Metadata | null {
  const c = getContent(path);
  if (!c) notFound();
  const title = brandTitle(c.seo.title || c.hero.h1);
  const description = c.seo.description || plainText(c.hero.intro[0] || '').slice(0, 155);
  return {
    title: { absolute: title },
    description,
    keywords: [c.primaryKeyword, ...c.keywords].filter(Boolean),
    alternates: { canonical: `${SITE}${path}` },
    openGraph: {
      title,
      description,
      url: `${SITE}${path}`,
      type: 'website',
      images: [
        (c.openGraphImage && resolvePublicWebPath(c.openGraphImage)) ||
          '/img/team/team-bansal-1200x630.jpg',
      ],
    },
  };
}

export default function ContentPage({ c }: { c: ContentPageData }) {
  const v3 = migrateV3PropsForPage(c);
  return <ServiceV3ContentPage c={c} {...v3} />;
}
