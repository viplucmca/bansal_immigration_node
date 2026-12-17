import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skill-assessment/accountant-skill-assessment';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Accountant Skill Assessment | Bansal Immigration' };
}

export default function AccountantSkillAssessmentPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skills assessment · Accounting"
      formSource="skill_assessment_accountant_callback"
      categoryLabel="Skill Assessment"
      categoryHref="/skill-assessment"
    />
  );
}
