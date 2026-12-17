import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-regional-visa-subclass-887';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Skilled Regional Visa (887) | Bansal Immigration' };
}

export default function SkilledRegional887Page() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · Subclass 887"
      formSource="visa_887_callback"
    />
  );
}
