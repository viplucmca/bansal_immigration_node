import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getPaginatedBlogs } from '@/lib/db';
import { BLOG_OG_IMAGES } from '@/lib/seo/pageMeta';
import { BLOGS_PAGE_SEO } from '@/lib/seo/blogsPageSeo';
import BlogsPageView from '../../../BlogsPageView';
import { loadBlogsListing } from '../../../blogListing';
import { blogsInter } from '../../../blogsFonts';
import '../../../blogs-preview.css';

/** ISR window (seconds). Keep in sync with lib/cache/publicPages.ts */
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const { totalPages } = await getPaginatedBlogs({ page: 1, limit: 12 });
    if (totalPages <= 1) return [];
    return Array.from({ length: totalPages - 1 }, (_, index) => ({
      pageNum: String(index + 2),
    }));
  } catch {
    return [];
  }
}

type Props = {
  params: Promise<{ pageNum: string }>;
  searchParams: Promise<{ search?: string; category?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pageNum } = await params;
  const page = Number(pageNum);
  if (!Number.isInteger(page) || page < 2) {
    notFound();
  }
  const { totalPages } = await getPaginatedBlogs({ page: 1, limit: 12 });
  if (page > totalPages) notFound();
  const title = `Immigration News and Guides | Page ${page} | Bansal Immigration`;
  const url = `${BLOGS_PAGE_SEO.canonical}/page/${page}`;
  return {
    title: { absolute: title },
    description: BLOGS_PAGE_SEO.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: BLOGS_PAGE_SEO.description,
      url,
      type: 'website',
      images: BLOG_OG_IMAGES,
    },
  };
}

export default async function BlogsPaginatedPage({ params, searchParams }: Props) {
  const [{ pageNum }, query] = await Promise.all([params, searchParams]);
  const search = (query.search || '').trim();
  const category = (query.category || '').trim();

  if (search || category) {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (search) params.set('search', search);
    redirect(`/blogs?${params.toString()}`);
  }

  const currentPage = Number(pageNum);
  if (!Number.isInteger(currentPage) || currentPage < 2) {
    notFound();
  }

  const model = await loadBlogsListing({ currentPage });
  if (currentPage > model.totalPages) {
    notFound();
  }

  return <BlogsPageView model={model} interClassName={blogsInter.variable} />;
}