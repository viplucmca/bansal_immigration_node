import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '@/app/migrate-to-australia/MigrateV3ContentPage';
import {
  migrateV3PropsForPage,
  type MigrateV3PageProps,
} from '@/lib/servicePage/migrateV3Props';

type Overrides = Partial<MigrateV3PageProps>;

/** Render a static service route from `content/pages.json` using the Migrate V3 layout. */
export function MigrateV3StaticPage({
  path,
  overrides,
}: {
  path: string;
  overrides?: Overrides;
}) {
  const c = getContent(path);
  if (!c) notFound();
  const props = { ...migrateV3PropsForPage(c), ...overrides };
  return <MigrateV3ContentPage c={c} {...props} />;
}