import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skilled-migration/temporary-graduate-visa-extension';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Second Temporary Graduate Visa (485) | Bansal Immigration' };
}

export default function TemporaryGraduateExtensionPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · Second 485"
      formSource="visa_485_extension_callback"
      categoryLabel="Skilled Migration"
      categoryHref="/skilled-migration"
    />
  );
}
