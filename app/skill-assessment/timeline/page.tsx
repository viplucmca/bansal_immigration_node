import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skill-assessment/timeline';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Assessment Timeline | Bansal Immigration' };
}

export default function SkillAssessmentTimelinePage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skills assessment · Timeline"
      formSource="skill_assessment_timeline_callback"
      categoryLabel="Skill Assessment"
      categoryHref="/skill-assessment"
    />
  );
}
