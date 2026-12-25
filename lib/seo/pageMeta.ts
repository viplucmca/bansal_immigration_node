import type { Metadata } from 'next';
import { BLOG_SEO, STORY_SEO, type SeoCopy } from '@/lib/seo/postSeo';

export const BRAND = 'Bansal Immigration';
export const MAX_TITLE = 60;
export const MIN_DESCRIPTION = 70;
export const MAX_DESCRIPTION = 155;

const TRAILING_BRAND = /\s*[|\-–—]\s*Bansal Immigration(?:\s+Consultants?)?(?:\s+Australia)?\s*$/i;

/** Page title with the brand at the end exactly once. */
export function brandTitle(raw: string): string {
  let core = raw.replace(/\s+/g, ' ').trim();
  while (TRAILING_BRAND.test(core)) core = core.replace(TRAILING_BRAND, '').trim();
  if (!core) return BRAND;
  const withBrand = `${core} | ${BRAND}`;
  return withBrand.length <= MAX_TITLE ? withBrand : core;
}

function decode(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#0?39;|&rsquo;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function clip(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = text.slice(0, MAX_DESCRIPTION - 3);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '')}...`;
}

function stripBrandSuffix(text: string): string {
  let core = text.replace(/\s+/g, ' ').trim();
  while (TRAILING_BRAND.test(core)) core = core.replace(TRAILING_BRAND, '').trim();
  return core;
}

function resolveSeo(
  copy: SeoCopy | undefined,
  cmsTitle: string,
  cmsDescription: string | null | undefined,
  summary: string | null | undefined
): { title: string; description?: string } {
  // A title or description of the right length typed in the CMS always wins.
  const core = stripBrandSuffix(decode(cmsTitle));
  const brandSuffix = ` | ${BRAND}`;
  const tooLongWithBrand = core.length + brandSuffix.length > MAX_TITLE;
  const fromCms = brandTitle(cmsTitle);
  const title = tooLongWithBrand && copy?.title ? brandTitle(copy.title) : fromCms;

  const typed = decode(cmsDescription || '');
  const typedFits = typed.length >= MIN_DESCRIPTION && typed.length <= MAX_DESCRIPTION;
  const description = typedFits ? typed : copy?.description || clip(typed || decode(summary || ''));
  return { title, description: description || undefined };
}

export function blogSeo(blog: {
  slug: string;
  title: string;
  meta_title?: string | null;
  meta_description?: string | null;
  short_description?: string | null;
}) {
  return resolveSeo(
    BLOG_SEO[blog.slug],
    blog.meta_title?.trim() || blog.title,
    blog.meta_description,
    blog.short_description
  );
}

export function storySeo(story: {
  slug: string;
  title: string;
  meta_title?: string | null;
  meta_description?: string | null;
  excerpt?: string | null;
}) {
  const plainTitle = story.title.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').trim();
  return resolveSeo(
    STORY_SEO[story.slug],
    story.meta_title?.trim() || plainTitle,
    story.meta_description,
    story.excerpt
  );
}

/** ISO date for metadata and the sitemap, or undefined when the value is not a real date. */
export function isoDate(value: unknown): string | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

type OgImages = NonNullable<NonNullable<Metadata['openGraph']>['images']>;

function ogImage(name: string, alt: string): OgImages {
  return [{ url: `/img/og/${name}-1200x630.jpg`, width: 1200, height: 630, alt }];
}

export const DEFAULT_OG_IMAGES = ogImage('home', 'Bansal Immigration, registered migration agents');
export const BLOG_OG_IMAGES = ogImage('blogs-guides', 'Bansal Immigration news and guides');
export const STORY_OG_IMAGES = ogImage('success-stories', 'Bansal Immigration success stories');
