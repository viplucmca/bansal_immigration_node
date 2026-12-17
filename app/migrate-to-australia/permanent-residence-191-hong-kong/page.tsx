import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/permanent-residence-191-hong-kong';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: '191 Hong Kong Stream | Bansal Immigration' };
}

export default function PermanentResidence191HongKongPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · 191 Hong Kong stream"
      formSource="visa_191_hk_callback"
    />
  );
}
