import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/northern-territory-state-nomination';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Northern Territory State Nomination | Bansal Immigration' };
}

export default function NorthernTerritoryStateNominationPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="State nomination · Northern Territory"
      formSource="nt_state_nomination_callback"
    />
  );
}
