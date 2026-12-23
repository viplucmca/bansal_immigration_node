import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { buildBlogsPageMetadata } from '@/lib/seo/blogsPageSeo';
import BlogsPageView from '../BlogsPageView';
import { loadBlogsListing, toBlogCardItem } from '../blogListing';
import { blogsInter } from '../blogsFonts';
import '../blogs-preview.css';
import { verifyBlogPreviewToken } from '@/lib/admin/blogPreview';
import { getBlogById } from '@/lib/db';

/** ISR window (seconds). Keep in sync with lib/cache/publicPages.ts */
export const revalidate = 3600;

export async function generateMetadata(props: {
  searchParams: Promise<{ preview_card?: string; bic_preview?: string }>;
}): Promise<Metadata> {
  const { preview_card, bic_preview } = await props.searchParams;
  const cardId = Number(preview_card);
  if (
    preview_card &&
    bic_preview &&
    Number.isInteger(cardId) &&
    verifyBlogPreviewToken(cardId, bic_preview)
  ) {
    return {
      ...buildBlogsPageMetadata(),
      robots: { index: false, follow: false },
      title: { absolute: 'Card preview | Bansal Immigration' },
    };
  }
  return buildBlogsPageMetadata();
}

export default async function BlogsPage(props: {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
    preview_card?: string;
    bic_preview?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const search = (searchParams.search || '').trim();
  const category = (searchParams.category || '').trim();
  const requestedPage = Math.max(1, Number(searchParams.page) || 1);
  const previewCardId = Number(searchParams.preview_card);
  const previewToken = searchParams.bic_preview;

  if (requestedPage > 1 && !search && !category) {
    permanentRedirect(`/blogs/page/${requestedPage}`);
  }

  const model = await loadBlogsListing({
    currentPage: requestedPage,
    search,
    category,
  });

  let previewCardItem = null;
  let showPreviewBanner = false;
  if (
    searchParams.preview_card &&
    previewToken &&
    Number.isInteger(previewCardId) &&
    verifyBlogPreviewToken(previewCardId, previewToken)
  ) {
    const blog = await getBlogById(previewCardId);
    if (blog) {
      previewCardItem = toBlogCardItem(blog, 0);
      showPreviewBanner = true;
    }
  }

  return (
    <BlogsPageView
      model={model}
      interClassName={blogsInter.variable}
      previewCardItem={previewCardItem}
      showPreviewBanner={showPreviewBanner}
    />
  );
}