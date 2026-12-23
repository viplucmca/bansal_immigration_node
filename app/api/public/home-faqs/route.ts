import { getHomeFaqs } from '@/lib/home/faqs';
import { PUBLIC_PAGE_REVALIDATE_SECONDS } from '@/lib/cache/publicPages';

export async function GET() {
  const faqs = await getHomeFaqs();
  return Response.json(faqs, {
    headers: {
      'Cache-Control': `public, s-maxage=${PUBLIC_PAGE_REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
    },
  });
}