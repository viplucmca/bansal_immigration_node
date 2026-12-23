import type { MetadataRoute } from 'next';
import { PROFILES } from '@/app/team/[slug]/profiles';
import indexJson from '@/content/index.json';
import { getAllPaths, getContent } from '@/lib/content';
import { getBlogs, getPaginatedBlogs, getSuccessStories } from '@/lib/db';
import { isoDate } from '@/lib/seo/pageMeta';

const SITE = 'https://www.bansalimmigration.com.au';

const HIDDEN_PATHS = new Set([
  '/blogs/test-title',
  '/team/vijay-patel',
  '/skilled-migration',
  '/migrate-to-australia/migration',
  '/migrate-to-australia/post-study-work-visa-subclass-485',
  '/migrate-to-australia/distinguished-talent-visa-124',
  '/migrate-to-australia/distinguished-talent-visa-858',
  '/migrate-to-australia/global-talent-independent-program-gti',
  '/study-australia/student-visa-information',
  '/study-australia/student-visa-journey',
]);

/** Pages that are not built from content/index.json. */
const STATIC_PATHS = [
  '/',
  '/about',
  '/contact',
  '/team',
  '/book-an-appointment',
  '/testimonials',
  '/blogs',
  '/success-stories',
  '/disclaimer',
  '/cookie-policy',
  '/privacy-policy',
  '/terms-conditions',
  '/occupation-finder',
  '/postcode-checker',
  '/afp-national-police-check',
  '/south-australia-state-nomination',
  '/employer-sponsored/employer-nomination-scheme-visa-subclass-186',
  '/migrate-to-australia/pr-point-calculator',
  '/migrate-to-australia/victorian-points-test',
  '/study-australia/student-visa-financial-calculator',
];

/** Reads the database on each request so new posts and stories are listed. */
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = new Set<string>(STATIC_PATHS);
  /** Only real edit dates. Pages without one are listed without a date. */
  const modified = new Map<string, string>();
  const setModified = (path: string, value: unknown) => {
    const date = isoDate(value);
    if (date && date > (modified.get(path) ?? '')) modified.set(path, date);
  };

  for (const path of getAllPaths()) {
    if (!path.startsWith('/')) continue;
    paths.add(path);
    setModified(path, getContent(path)?.updated);
  }

  for (const slug of Object.keys(PROFILES)) {
    paths.add(`/team/${slug}`);
  }

  try {
    const blogs = await getBlogs();
    for (const blog of blogs) {
      if (!blog.slug || HIDDEN_PATHS.has(`/blogs/${blog.slug}`)) continue;
      const changed = blog.updated_at || blog.published_at;
      paths.add(`/blogs/${blog.slug}`);
      setModified(`/blogs/${blog.slug}`, changed);
      setModified('/blogs', changed);
    }
    const { totalPages } = await getPaginatedBlogs({ page: 1, limit: 12 });
    const blogsIndexDate = modified.get('/blogs');
    for (let page = 2; page <= totalPages; page += 1) {
      const listPath = `/blogs/page/${page}`;
      paths.add(listPath);
      if (blogsIndexDate) modified.set(listPath, blogsIndexDate);
    }
  } catch (error) {
    console.warn('Sitemap could not list blog posts:', error);
  }

  try {
    const stories = await getSuccessStories();
    for (const story of stories) {
      if (!story.slug) continue;
      paths.add(`/success-stories/${story.slug}`);
      setModified(`/success-stories/${story.slug}`, story.updated_at);
      setModified('/success-stories', story.updated_at);
    }
  } catch (error) {
    console.warn('Sitemap could not list success stories:', error);
  }

  /** Hubs and older CMS pages without their own date use the newest dated sibling in the same category. */
  const categoryLatest = new Map<string, string>();
  for (const entry of indexJson) {
    const date = isoDate(getContent(entry.path)?.updated);
    if (!date) continue;
    const prev = categoryLatest.get(entry.category);
    if (!prev || date > prev) categoryLatest.set(entry.category, date);
  }
  for (const path of paths) {
    if (modified.has(path)) continue;
    const page = getContent(path);
    const entry = indexJson.find((e) => e.path === path);
    const date =
      isoDate(page?.updated) ??
      (entry?.category ? categoryLatest.get(entry.category) : undefined);
    if (date) modified.set(path, date);
  }

  const teamLatest = '2026-11-18';
  for (const slug of Object.keys(PROFILES)) {
    const path = `/team/${slug}`;
    if (!modified.has(path)) modified.set(path, teamLatest);
  }
  if (!modified.has('/team')) modified.set('/team', teamLatest);

  const staticFallbacks: Record<string, string> = {
    '/': '2026-12-01',
    '/about': '2026-12-01',
    '/contact': '2026-12-01',
    '/disclaimer': '2026-11-18',
    '/cookie-policy': '2026-11-18',
    '/privacy-policy': '2026-11-18',
    '/terms-conditions': '2026-11-18',
    '/book-an-appointment': '2026-11-18',
    '/testimonials': '2026-11-18',
    '/occupation-finder': '2026-11-18',
    '/postcode-checker': '2026-11-18',
    '/afp-national-police-check': '2026-11-18',
    '/south-australia-state-nomination': '2026-12-01',
    '/employer-sponsored/employer-nomination-scheme-visa-subclass-186': '2026-12-01',
    '/migrate-to-australia/pr-point-calculator': '2026-12-21',
    '/migrate-to-australia/victorian-points-test': '2026-12-01',
    '/study-australia/student-visa-financial-calculator': '2026-12-01',
    '/business-visa': '2026-11-18',
    '/business-visa/business-innovation-and-investment-permanent-visa-subclass-888': '2026-11-18',
    '/business-visa/business-innovation-and-investment-provisional-visa-subclass-188': '2026-11-18',
    '/business-visa/business-talent-permanent-visa-subclass-132': '2026-11-18',
    '/celebrity-visas': '2026-11-18',
    '/other-countries': '2026-11-18',
    '/other-countries/canada': '2026-11-18',
    '/other-countries/new-zealand': '2026-11-18',
    '/other-countries/usa': '2026-11-18',
  };
  for (const [path, date] of Object.entries(staticFallbacks)) {
    if (paths.has(path) && !modified.has(path)) modified.set(path, isoDate(date)!);
  }

  return [...paths]
    .filter((path) => !HIDDEN_PATHS.has(path))
    .sort((a, b) => a.localeCompare(b))
    .map((path) => ({
      url: path === '/' ? SITE : `${SITE}${path}`,
      ...(modified.has(path) ? { lastModified: modified.get(path) } : {}),
    }));
}
