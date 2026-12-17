import { getCategoryLabel } from '@/components/common/Breadcrumbs';
import type { ContentPageData } from '@/lib/content';

const SKILLED_HUB = {
  categoryHref: '/migrate-to-australia',
  categoryLabel: 'Skilled Migration',
} as const;

const CATEGORY_EYEBROW: Record<string, string> = {
  'migrate-to-australia': 'Skilled migration · Australia',
  'skilled-migration': 'Skilled migration · Australia',
  'study-australia': 'Study in Australia',
  'family-visa': 'Family visas · Australia',
  'visitor-visa': 'Visitor visas · Australia',
  'employer-sponsored': 'Employer sponsored · Australia',
  'business-visa': 'Business visas · Australia',
  appeals: 'Appeals & review · Australia',
  citizenship: 'Citizenship · Australia',
  'skill-assessment': 'Skills assessment · Australia',
  'other-countries': 'Visas · International',
  'celebrity-visas': 'Celebrity visas · Australia',
  'bridging-return-visas': 'Bridging & return visas · Australia',
  'transit-special-purpose': 'Transit & special purpose · Australia',
  'medical-humanitarian': 'Medical & humanitarian · Australia',
  'maritime-crew': 'Maritime & crew · Australia',
};

function categoryNav(c: ContentPageData): { categoryHref: string; categoryLabel: string } {
  if (c.category === 'migrate-to-australia' || c.category === 'skilled-migration') {
    return SKILLED_HUB;
  }
  const href = `/${c.category}`;
  return { categoryHref: href, categoryLabel: getCategoryLabel(c.category) };
}

function formSourceFromPath(path: string): string {
  const slug = path.replace(/^\//, '').replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return `${slug}_callback`;
}

export type MigrateV3PageProps = {
  eyebrow: string;
  formSource: string;
  categoryLabel: string;
  categoryHref: string;
};

/** Default Migrate V3 presentation props for a content page (matches /migrate-to-australia patterns). */
export function migrateV3PropsForPage(c: ContentPageData): MigrateV3PageProps {
  const nav = categoryNav(c);
  const badge = c.hero.badge?.trim();
  const eyebrow =
    badge || CATEGORY_EYEBROW[c.category] || `${getCategoryLabel(c.category)} · Australia`;

  return {
    ...nav,
    eyebrow,
    formSource: formSourceFromPath(c.path),
  };
}