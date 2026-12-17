import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skill-assessment/skills-assessment-for-doctors';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Skills Assessment for Doctors | Bansal Immigration' };
}

export default function SkillsAssessmentDoctorsPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skills assessment · Doctors"
      formSource="skill_assessment_doctors_callback"
      categoryLabel="Skill Assessment"
      categoryHref="/skill-assessment"
    />
  );
}
