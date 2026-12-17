import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-nominated-visa-subclass-190';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Skilled Nominated Visa (190) | Bansal Immigration' };
}

export default function SkilledNominated190Page() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · Subclass 190"
      formSource="visa_190_callback"
    />
  );
}
