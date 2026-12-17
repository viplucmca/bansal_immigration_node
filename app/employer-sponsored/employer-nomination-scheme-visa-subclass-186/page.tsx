import type { Metadata } from 'next';
import { buildEns186PageMetadata } from '@/lib/seo/ens186PageSeo';
import { MigrateV3StaticPage } from '@/lib/servicePage/migrateV3StaticPage';

export const dynamic = 'force-static';

const PATH = '/employer-sponsored/employer-nomination-scheme-visa-subclass-186';

export const metadata: Metadata = buildEns186PageMetadata();

export default function EmployerNominationScheme186Page() {
  return (
    <MigrateV3StaticPage
      path={PATH}
      overrides={{
        eyebrow: 'Employer sponsored · Subclass 186',
        formSource: 'visa_186_overview_callback',
        categoryLabel: 'Employer Sponsored',
        categoryHref: '/employer-sponsored',
      }}
    />
  );
}