import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/western-australia-state-nomination';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Western Australia State Nomination | Bansal Immigration' };
}

export default function WesternAustraliaStateNominationPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="State nomination · Western Australia"
      formSource="wa_state_nomination_callback"
    />
  );
}
