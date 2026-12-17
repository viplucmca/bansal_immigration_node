import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skill-assessment/skills-assessment-for-teachers';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Skills Assessment for Teachers (AITSL) | Bansal Immigration' };
}

export default function SkillsAssessmentTeachersPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skills assessment · Teachers (AITSL)"
      formSource="skill_assessment_teachers_callback"
      categoryLabel="Skill Assessment"
      categoryHref="/skill-assessment"
    />
  );
}
