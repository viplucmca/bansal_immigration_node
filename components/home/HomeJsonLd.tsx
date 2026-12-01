import { getHomeFaqs } from '@/lib/home/faqs';
import { getSuccessStories } from '@/lib/db';
import { buildHomeSchema } from '@/lib/seo/homeSchema';
import { HOME_PAGE_SEO } from '@/lib/seo/homePageSeo';
import JsonLd from '@/components/seo/JsonLd';

const CLIENT_STORY_BLURB = HOME_PAGE_SEO.videoObjectDefaultDescription;

function storiesToVideos(stories: Awaited<ReturnType<typeof getSuccessStories>>) {
  return stories
    .filter((s) => s.has_youtube && s.youtube_url)
    .slice(0, 3)
    .map((s) => ({
      title: s.title,
      youtubeId: /embed\/([A-Za-z0-9_-]{11})/.exec(s.youtube_url || '')?.[1] ?? '',
      uploadDate: s.success_date || s.date || s.published_at || undefined,
      description: (typeof s.excerpt === 'string' && s.excerpt.trim()) || CLIENT_STORY_BLURB,
    }))
    .filter((v) => v.youtubeId);
}

export default async function HomeJsonLd() {
  try {
    const [faqsRaw, successStories] = await Promise.all([getHomeFaqs(), getSuccessStories()]);
    const schemaFaqs = faqsRaw.slice(0, HOME_PAGE_SEO.schemaFaqLimit);
    const schemaVideos = storiesToVideos(successStories);
    const jsonLd = buildHomeSchema(schemaFaqs, schemaVideos);
    JSON.stringify(jsonLd);
    return <JsonLd data={jsonLd} />;
  } catch {
    return null;
  }
}