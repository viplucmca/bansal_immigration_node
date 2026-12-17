import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/points-for-english-score';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Points for an English Score | Bansal Immigration' };
}

export default function PointsForEnglishScorePage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · English points"
      formSource="points_english_callback"
    />
  );
}
