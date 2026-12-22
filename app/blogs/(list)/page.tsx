import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { buildBlogsPageMetadata } from '@/lib/seo/blogsPageSeo';
import BlogsPageView from '../BlogsPageView';
import { loadBlogsListing } from '../blogListing';
import { blogsInter } from '../blogsFonts';
import '../blogs-preview.css';

/** ISR window (seconds). Keep in sync with lib/cache/publicPages.ts */
export const revalidate = 3600;

export const metadata: Metadata = buildBlogsPageMetadata();

export default async function BlogsPage(props: {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const search = (searchParams.search || '').trim();
  const category = (searchParams.category || '').trim();
  const requestedPage = Math.max(1, Number(searchParams.page) || 1);

  if (requestedPage > 1 && !search && !category) {
    permanentRedirect(`/blogs/page/${requestedPage}`);
  }

  const model = await loadBlogsListing({
    currentPage: requestedPage,
    search,
    category,
  });

  return <BlogsPageView model={model} interClassName={blogsInter.variable} />;
}