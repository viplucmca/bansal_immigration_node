import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Skilled Work Regional Visa (491) | Bansal Immigration' };
}

export default function SkilledWorkRegional491Page() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · Subclass 491"
      formSource="visa_491_callback"
    />
  );
}
