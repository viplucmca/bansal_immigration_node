import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skilled-migration/how-points-are-calculated';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'How PR Points Are Calculated | Bansal Immigration' };
}

export default function HowPointsAreCalculatedPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · Points test"
      formSource="how_points_calculated_callback"
      categoryLabel="Skilled Migration"
      categoryHref="/skilled-migration"
    />
  );
}
