import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skill-assessment/trades-recognition-australia';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Trades Recognition Australia (TRA) | Bansal Immigration' };
}

export default function TradesRecognitionAustraliaPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skills assessment · Trades Recognition Australia"
      formSource="skill_assessment_tra_callback"
      categoryLabel="Skill Assessment"
      categoryHref="/skill-assessment"
    />
  );
}
