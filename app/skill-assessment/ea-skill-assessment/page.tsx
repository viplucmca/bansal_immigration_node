import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skill-assessment/ea-skill-assessment';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Engineers Australia Skill Assessment | Bansal Immigration' };
}

export default function EaSkillAssessmentPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skills assessment · Engineers Australia"
      formSource="skill_assessment_ea_callback"
      categoryLabel="Skill Assessment"
      categoryHref="/skill-assessment"
    />
  );
}
