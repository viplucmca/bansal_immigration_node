import type { Metadata } from 'next';
import { contentMetadata } from '@/components/content/ContentPage';
import { MigrateV3StaticPage } from '@/lib/servicePage/migrateV3StaticPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-independent-visa-subclass-189';

export function generateMetadata(): Metadata {
  return (
    contentMetadata(PATH) ?? {
      title: 'Skilled Independent Visa (189) | Bansal Immigration',
    }
  );
}

export default function SkilledIndependentVisa189Page() {
  return (
    <MigrateV3StaticPage
      path={PATH}
      overrides={{
        eyebrow: 'Skilled migration · Subclass 189',
        formSource: 'visa_189_callback',
      }}
    />
  );
}