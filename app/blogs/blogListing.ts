import { getPaginatedBlogs, type BlogRecord } from '@/lib/db';
import {
  blogImageMediaUrl,
  findBlogImageOnDisk,
  findBlogWebpSibling,
} from '@/lib/blogs/blogImageFiles';
import { legacyBlogWebPath } from '@/lib/blogs/legacyBlogStorage';
import { resolvePublicWebPath } from '@/lib/site/publicFile';
import { BLOGS_PAGE_SEO } from '@/lib/seo/blogsPageSeo';
import { ORG_ID, SITE_ORIGIN, WEBSITE_ID } from '@/lib/site/offices';
import type { BlogCardItem } from './BlogsClient';

export function absoluteBlogImageUrl(webPath: string): string {
  if (webPath.startsWith('http://') || webPath.startsWith('https://')) return webPath;
  return `${SITE_ORIGIN}${webPath.startsWith('/') ? webPath : `/${webPath}`}`;
}

export function resolveBlogImage(
  imgName?: string | null,
  options?: { forShare?: boolean }
): string | null {
  if (!imgName) return null;
  const trimmed = imgName.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }

  const candidates: string[] = [];
  if (trimmed.startsWith('/')) {
    candidates.push(trimmed);
  } else if (trimmed.toLowerCase().startsWith('blogs/')) {
    const file = trimmed.replace(/^blogs\//i, '');
    candidates.push(`/storage/blogs/${file}`);
    candidates.push(`/img/blog/${file}`);
  } else {
    candidates.push(`/img/blog/${trimmed}`);
  }

  for (const candidate of candidates) {
    if (candidate.startsWith('/storage/blogs/')) {
      const file = candidate.slice('/storage/blogs/'.length);
      const legacy = legacyBlogWebPath(file);
      if (legacy) return legacy;
      const fromPublic = resolvePublicWebPath(candidate);
      if (fromPublic) return fromPublic;
      continue;
    }

    const baseName = candidate.includes('/')
      ? candidate.slice(candidate.lastIndexOf('/') + 1)
      : candidate;
    const onDisk = findBlogImageOnDisk(baseName);
    if (onDisk) {
      if (!options?.forShare) {
        const webp = findBlogWebpSibling(onDisk.fileName);
        if (webp) return blogImageMediaUrl(webp.fileName);
      }
      return blogImageMediaUrl(onDisk.fileName);
    }
  }
  return null;
}

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return 'Recent';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return 'Recent';
  return d.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function stripHtml(raw?: string | null): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export function inferTopic(blog: BlogRecord): {
  topicKey: BlogCardItem['topicKey'];
  topicLabel: string;
  thumbLabel: string;
} {
  const hay = `${blog.parent_category || ''} ${blog.title} ${blog.meta_keywords || ''}`.toLowerCase();

  if (
    hay.includes('student') ||
    hay.includes('subclass 500') ||
    hay.includes('subclass 485') ||
    hay.includes('study')
  ) {
    return {
      topicKey: 'student',
      topicLabel: 'Student Visas',
      thumbLabel: 'Student Visas',
    };
  }
  if (
    hay.includes('partner') ||
    hay.includes('spouse') ||
    hay.includes('family') ||
    hay.includes('820') ||
    hay.includes('801') ||
    hay.includes('309')
  ) {
    return {
      topicKey: 'partner',
      topicLabel: 'Partner & Family',
      thumbLabel: 'Partner & Family',
    };
  }
  if (
    hay.includes('state nomination') ||
    hay.includes('190') ||
    hay.includes('491')
  ) {
    return {
      topicKey: 'state',
      topicLabel: 'State Nomination',
      thumbLabel: 'State Nomination',
    };
  }
  if (
    hay.includes('skilled') ||
    hay.includes('189') ||
    hay.includes('186') ||
    hay.includes('482') ||
    hay.includes('vetassess') ||
    hay.includes('points') ||
    hay.includes('pte')
  ) {
    return {
      topicKey: 'skilled',
      topicLabel: 'Skilled Migration',
      thumbLabel: 'Skilled Migration',
    };
  }
  if (
    hay.includes('update') ||
    hay.includes('change') ||
    hay.includes('rule') ||
    hay.includes('policy') ||
    hay.includes('planning level') ||
    hay.includes('election') ||
    hay.includes('fee')
  ) {
    return {
      topicKey: 'regulatory',
      topicLabel: 'Regulatory Updates',
      thumbLabel: 'Policy Update',
    };
  }
  return {
    topicKey: 'other',
    topicLabel: '',
    thumbLabel: 'Visa Guide',
  };
}

const SUBCLASS = /\b(186|189|190|191|309|400|407|408|417|462|482|485|491|494|500|600|801|820|858|870|887)\b/g;

function visaSubclasses(blog: BlogRecord): Set<string> {
  return new Set(`${blog.title} ${blog.slug} ${blog.meta_keywords || ''}`.match(SUBCLASS) || []);
}

/** Posts about the same visa first, then the same topic. Newest posts only fill any gap. */
export function pickRelatedBlogs(blog: BlogRecord, all: BlogRecord[], limit = 3): BlogRecord[] {
  const visas = visaSubclasses(blog);
  const topic = inferTopic(blog).topicKey;
  return all
    .filter((other) => other.id !== blog.id)
    .map((other, order) => {
      const shared = [...visaSubclasses(other)].filter((visa) => visas.has(visa)).length;
      const sameTopic = topic !== 'other' && inferTopic(other).topicKey === topic;
      return { other, order, score: (shared > 0 ? 2 : 0) + (sameTopic ? 1 : 0) };
    })
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(({ other }) => other);
}

export function toBlogCardItem(blog: BlogRecord, index: number): BlogCardItem {
  const { topicKey, topicLabel, thumbLabel } = inferTopic(blog);
  const rawExcerpt =
    stripHtml(blog.short_description) ||
    stripHtml(blog.meta_description) ||
    stripHtml(blog.description);
  const excerpt =
    rawExcerpt.length > 180 ? `${rawExcerpt.slice(0, 177).trim()}...` : rawExcerpt;

  const variants: Array<'' | 'b2' | 'b3'> = ['', 'b2', 'b3'];
  const thumbVariant = variants[index % variants.length];

  return {
    id: blog.id,
    title: blog.title,
    slug: blog.slug,
    excerpt:
      excerpt ||
      'Read our latest migration guide and regulatory update prepared by Bansal Immigration.',
    imageUrl: resolveBlogImage(blog.image),
    imageAlt: blog.image_alt?.trim() || blog.title,
    author: blog.author?.trim() || 'Arun Bansal (MARN 2418466)',
    formattedDate: formatDate(blog.published_at || blog.created_at),
    topicKey,
    topicLabel,
    thumbLabel,
    thumbVariant,
  };
}

export type BlogsListingModel = {
  currentPage: number;
  search: string;
  category: string;
  total: number;
  totalPages: number;
  allTotal: number;
  featuredItem: BlogCardItem | null;
  gridItems: BlogCardItem[];
  jsonLd: Record<string, unknown>;
};

export async function loadBlogsListing(options: {
  currentPage: number;
  search?: string;
  category?: string;
}): Promise<BlogsListingModel> {
  const currentPage = Math.max(1, options.currentPage);
  const search = (options.search || '').trim();
  const category = (options.category || '').trim();

  const { blogs, total, totalPages } = await getPaginatedBlogs({
    page: currentPage,
    limit: 12,
    search,
    category,
  });

  const allTotal =
    search || category ? (await getPaginatedBlogs({ page: 1, limit: 1 })).total : total;

  const showFeatured = currentPage === 1 && !search && !category && blogs.length > 0;
  const featuredRecord = showFeatured
    ? blogs.find((b) => Boolean(b.featured)) ?? blogs[0]
    : null;
  const featuredItem = featuredRecord ? toBlogCardItem(featuredRecord, 0) : null;

  const gridRecords = featuredRecord
    ? blogs.filter((b) => b.id !== featuredRecord.id)
    : blogs;
  const gridItems = gridRecords.map((b, idx) => toBlogCardItem(b, idx));

  const listingUrl =
    currentPage > 1 && !search && !category
      ? `${BLOGS_PAGE_SEO.canonical}/page/${currentPage}`
      : BLOGS_PAGE_SEO.canonical;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${listingUrl}#webpage`,
        url: listingUrl,
        name: 'Australian Immigration News and Guides',
        description: BLOGS_PAGE_SEO.description,
        inLanguage: 'en-AU',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_ORIGIN}${BLOGS_PAGE_SEO.openGraphImage}`,
          width: BLOGS_PAGE_SEO.openGraphImageWidth,
          height: BLOGS_PAGE_SEO.openGraphImageHeight,
        },
        mainEntity: { '@id': `${listingUrl}#list` },
        breadcrumb: { '@id': `${listingUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${listingUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_ORIGIN,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blogs & Guides',
            item: BLOGS_PAGE_SEO.canonical,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${listingUrl}#list`,
        itemListElement: blogs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${BLOGS_PAGE_SEO.canonical}/${b.slug}`,
          name: b.title,
        })),
      },
    ],
  };

  return {
    currentPage,
    search,
    category,
    total,
    totalPages,
    allTotal,
    featuredItem,
    gridItems,
    jsonLd,
  };
}