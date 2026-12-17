import type { Metadata } from 'next';
import { contentMetadata } from '@/components/content/ContentPage';
import { MigrateV3StaticPage } from '@/lib/servicePage/migrateV3StaticPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-independent-189-hong-kong';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: '189 Hong Kong Stream | Bansal Immigration' };
}

export default function SkilledIndependent189HongKongPage() {
  return (
    <MigrateV3StaticPage
      path={PATH}
      overrides={{
        eyebrow: 'Skilled migration · Hong Kong stream',
        formSource: 'visa_189_hk_callback',
      }}
    />
  );
}