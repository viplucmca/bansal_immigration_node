import type { Metadata } from 'next';
import { contentMetadata } from '@/components/content/ContentPage';
import { MigrateV3StaticPage } from '@/lib/servicePage/migrateV3StaticPage';

export const dynamic = 'force-static';

const PATH = '/employer-sponsored/sid-visa-482';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Skills in Demand Visa (482) | Bansal Immigration' };
}

export default function SidVisa482Page() {
  return (
    <MigrateV3StaticPage
      path={PATH}
      overrides={{
        eyebrow: 'Employer sponsored · Subclass 482',
        formSource: 'visa_482_callback',
      }}
    />
  );
}