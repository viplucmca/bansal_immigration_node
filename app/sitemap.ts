import type { MetadataRoute } from 'next';
import { PROFILES } from '@/app/team/[slug]/profiles';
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
    for (let page = 2; page <= totalPages; page += 1) {
      paths.add(`/blogs/page/${page}`);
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

  return [...paths]
    .filter((path) => !HIDDEN_PATHS.has(path))
    .sort((a, b) => a.localeCompare(b))
    .map((path) => ({
      url: path === '/' ? SITE : `${SITE}${path}`,
      ...(modified.has(path) ? { lastModified: modified.get(path) } : {}),
    }));
}
