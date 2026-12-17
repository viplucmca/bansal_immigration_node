import type { Metadata } from 'next';
import { contentMetadata } from '@/components/content/ContentPage';
import { MigrateV3StaticPage } from '@/lib/servicePage/migrateV3StaticPage';

export const dynamic = 'force-static';

const PATH = '/study-australia/student-dependent-visa-500';

export function generateMetadata(): Metadata {
  return (
    contentMetadata(PATH) ?? {
      title: 'Student Dependent Visa (500) | Bansal Immigration',
    }
  );
}

export default function StudentDependentVisa500Page() {
  return (
    <MigrateV3StaticPage
      path={PATH}
      overrides={{
        eyebrow: 'Study in Australia · Student visa',
        formSource: 'student_500_callback',
      }}
    />
  );
}