import { NextResponse } from 'next/server';
import { getHomeFaqs } from '@/lib/home/faqs';
import { getPaginatedBlogs, getSuccessStories } from '@/lib/db';
import { buildHomeSchema } from '@/lib/seo/homeSchema';
import { HOME_PAGE_SEO } from '@/lib/seo/homePageSeo';

/** Staging probe: validates homepage data + JSON-LD without rendering the full page. */
export async function GET() {
  const steps: Record<string, string> = {};
  try {
    const [faqsRaw, successStories, blogsResult] = await Promise.all([
      getHomeFaqs(),
      getSuccessStories(),
      getPaginatedBlogs({ page: 1, limit: 3 }).catch(() => ({ blogs: [], total: 0, totalPages: 0, page: 1 })),
    ]);
    steps.faqs = `ok (${faqsRaw.length})`;
    steps.stories = `ok (${successStories.length})`;
    steps.blogs = `ok (${blogsResult.blogs.length})`;

    const schemaFaqs = faqsRaw.slice(0, HOME_PAGE_SEO.schemaFaqLimit);
    const schema = buildHomeSchema(schemaFaqs, []);
    const json = JSON.stringify(schema);
    steps.schema = `ok (${json.length} bytes)`;

    return NextResponse.json({ ok: true, steps });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ ok: false, steps, error: message }, { status: 500 });
  }
}