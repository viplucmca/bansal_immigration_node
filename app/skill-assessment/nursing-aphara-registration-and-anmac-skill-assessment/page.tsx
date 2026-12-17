import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/skill-assessment/nursing-aphara-registration-and-anmac-skill-assessment';

export function generateMetadata(): Metadata {
  return (
    contentMetadata(PATH) ?? {
      title: 'Nursing (AHPRA and ANMAC) Skill Assessment | Bansal Immigration',
    }
  );
}

export default function NursingSkillAssessmentPage() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skills assessment · Nursing (AHPRA & ANMAC)"
      formSource="skill_assessment_nursing_callback"
      categoryLabel="Skill Assessment"
      categoryHref="/skill-assessment"
    />
  );
}
