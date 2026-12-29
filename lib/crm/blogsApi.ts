import type { RowDataPacket } from 'mysql2';
import { resolveBlogImage } from '@/app/blogs/blogListing';
import { getDb } from '@/lib/db';

const PER_PAGE = 10;
const DEFAULT_AUTHOR = 'Bansal Immigration Team';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

type BlogListRow = RowDataPacket & {
  id: number;
  title: string;
  slug: string;
  short_description: string | null;
  image: string | null;
  image_alt: string | null;
  author: string | null;
  featured: number | boolean;
  created_at: Date | string | null;
  published_at: Date | string | null;
  category_id: number | null;
  category_name: string | null;
  category_slug: string | null;
};

type BlogDetailRow = BlogListRow & {
  description: string | null;
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
  pdf_doc: string | null;
  youtube_url: string | null;
  updated_at: Date | string | null;
  category_description: string | null;
};

function cleanSlug(slug: string): string {
  return slug.trim().replace(/^-+|-+$/g, '');
}

function asDate(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/** Matches Laravel `M d, Y` in UTC, e.g. `Sep 10, 2025`. */
function formatDisplayDate(value: Date | string | null | undefined): string | null {
  const date = asDate(value);
  if (!date) return null;
  return `${MONTHS[date.getUTCMonth()]} ${pad(date.getUTCDate())}, ${date.getUTCFullYear()}`;
}

/** Matches Laravel `Y-m-d H:i:s` in UTC. */
function formatSqlDateTime(value: Date | string | null | undefined): string | null {
  const date = asDate(value);
  if (!date) return null;
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`;
}

function absoluteUrl(origin: string, pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${origin}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function blogImageUrl(origin: string, image?: string | null): string {
  const resolved = resolveBlogImage(image);
  if (resolved) return absoluteUrl(origin, resolved);
  return `${origin}/storage/blog/default_blog.png`;
}

function blogPageUrl(origin: string, slug: string): string {
  return `${origin}/blogs/${cleanSlug(slug)}`;
}

function readingTime(description?: string | null): number {
  if (!description) return 1;
  const words = description.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean);
  return Math.max(1, Math.ceil(words.length / 200));
}

function listCategory(row: BlogListRow) {
  if (!row.category_id || !row.category_name || !row.category_slug) return null;
  return {
    id: Number(row.category_id),
    name: row.category_name,
    slug: row.category_slug,
  };
}

export async function listCrmBlogs(search: URLSearchParams, origin: string) {
  const db = getDb();
  const searchQuery = search.get('q') ?? '';
  const featured = search.get('featured');
  const page = Math.max(1, Number.parseInt(search.get('page') || '1', 10) || 1);

  const where = ['b.status = 1'];
  const values: Array<string | number> = [];

  if (searchQuery.trim()) {
    where.push('(b.title LIKE ? OR b.short_description LIKE ? OR b.description LIKE ? OR b.author LIKE ?)');
    const term = `%${searchQuery}%`;
    values.push(term, term, term, term);
  }

  if (featured !== null && featured !== '') {
    const featuredValue = featured.trim();
    if (featuredValue === '1') {
      where.push('b.featured = 1');
    } else if (featuredValue === '0') {
      where.push('b.featured = 0');
    }
  }

  const whereSql = `WHERE ${where.join(' AND ')}`;
  const [countRows] = await db.query<RowDataPacket[]>(
    `SELECT COUNT(*) AS total FROM blogs b ${whereSql}`,
    values
  );
  const total = Number(countRows[0]?.total || 0);
  const lastPage = Math.max(1, Math.ceil(total / PER_PAGE));
  const offset = (page - 1) * PER_PAGE;

  const [rows] = await db.query<BlogListRow[]>(
    `SELECT b.id, b.title, b.slug, b.short_description, b.image, b.image_alt, b.author, b.featured,
            b.created_at, b.published_at,
            c.id AS category_id, c.name AS category_name, c.slug AS category_slug
     FROM blogs b
     LEFT JOIN blog_categories c ON c.id = b.parent_category
     ${whereSql}
     ORDER BY b.published_at DESC, b.created_at DESC
     LIMIT ? OFFSET ?`,
    [...values, PER_PAGE, offset]
  );

  const data = (rows || []).map((blog) => ({
    id: Number(blog.id),
    title: blog.title,
    slug: cleanSlug(blog.slug || ''),
    description: blog.short_description,
    image: blogImageUrl(origin, blog.image),
    image_alt: blog.image_alt || blog.title,
    author: blog.author || DEFAULT_AUTHOR,
    featured: Boolean(blog.featured),
    category: listCategory(blog),
    date: formatDisplayDate(blog.published_at) || formatDisplayDate(blog.created_at),
    url: blogPageUrl(origin, blog.slug || ''),
  }));

  const from = data.length ? offset + 1 : null;
  const to = data.length ? offset + data.length : null;
  const response: Record<string, unknown> = {
    success: true,
    data,
    pagination: {
      current_page: page,
      last_page: lastPage,
      per_page: PER_PAGE,
      total,
      from,
      to,
      has_more_pages: page < lastPage,
    },
  };

  if (searchQuery.trim()) {
    response.search_query = searchQuery;
  }

  return response;
}

export async function getCrmBlogDetail(id: number, origin: string) {
  const db = getDb();
  const [rows] = await db.query<BlogDetailRow[]>(
    `SELECT b.id, b.title, b.slug, b.short_description, b.description, b.image, b.image_alt, b.author,
            b.featured, b.meta_title, b.meta_description, b.meta_keywords, b.pdf_doc, b.youtube_url,
            b.published_at, b.created_at, b.updated_at,
            c.id AS category_id, c.name AS category_name, c.slug AS category_slug,
            c.description AS category_description
     FROM blogs b
     LEFT JOIN blog_categories c ON c.id = b.parent_category
     WHERE b.id = ? AND b.status = 1
     LIMIT 1`,
    [id]
  );

  const blog = rows[0];
  if (!blog) return null;

  return {
    id: Number(blog.id),
    title: blog.title,
    slug: cleanSlug(blog.slug || ''),
    short_description: blog.short_description,
    description: blog.description,
    image: blogImageUrl(origin, blog.image),
    image_alt: blog.image_alt || blog.title,
    author: blog.author || DEFAULT_AUTHOR,
    featured: Boolean(blog.featured),
    category: blog.category_id && blog.category_name && blog.category_slug
      ? {
          id: Number(blog.category_id),
          name: blog.category_name,
          slug: blog.category_slug,
          description: blog.category_description,
        }
      : null,
    meta: {
      title: blog.meta_title,
      description: blog.meta_description,
      keywords: blog.meta_keywords,
    },
    pdf_doc: blog.pdf_doc ? absoluteUrl(origin, `/storage/${String(blog.pdf_doc).replace(/^\/+/, '')}`) : null,
    youtube_url: blog.youtube_url,
    reading_time: readingTime(blog.description),
    date: formatDisplayDate(blog.published_at) || formatDisplayDate(blog.created_at),
    published_at: formatSqlDateTime(blog.published_at),
    created_at: formatSqlDateTime(blog.created_at),
    updated_at: formatSqlDateTime(blog.updated_at),
    url: blogPageUrl(origin, blog.slug || ''),
  };
}
