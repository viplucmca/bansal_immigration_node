import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/temporary-graduate-visa-subclass-485';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Temporary Graduate Visa (485) | Bansal Immigration' };
}

export default function TemporaryGraduate485Page() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · Subclass 485"
      formSource="visa_485_callback"
    />
  );
}
