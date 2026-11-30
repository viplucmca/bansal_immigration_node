import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPaginatedBlogs } from '@/lib/db';
import ClickToLoadVideo from '@/components/home/ClickToLoadVideo';
import { btnAmber, btnOutlineHome, card, container, focusRing, SectionHeader } from '@/components/ui/brand';
import { latestYouTube } from '@/lib/home/latestVideos';
import { ORG_SOCIAL_URLS } from '@/lib/site/social';

function formatDate(value?: string | null) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

export default async function HomeLatestNews() {
  let blogs: Awaited<ReturnType<typeof getPaginatedBlogs>>['blogs'] = [];
  try {
    const result = await getPaginatedBlogs({ page: 1, limit: 3 });
    blogs = result.blogs;
  } catch {
    blogs = [];
  }

  const [episode] = await latestYouTube(1);
  const youtube = ORG_SOCIAL_URLS.find((url) => url.includes('youtube.com')) ?? 'https://www.youtube.com/@bansalimmigrationconsultants';

  if (blogs.length === 0 && !episode) return null;

  return (
    <section aria-label="Latest immigration news" className="bg-white py-16 lg:py-24">
      <div className={container}>
        <SectionHeader
          align="center"
          eyebrow="News and updates"
          title="Latest Immigration News"
          lede="Stay up to date with changes that may affect your visa."
        />
        {blogs.length > 0 && (
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {blogs.map((post) => {
              const when = formatDate(post.published_at || post.created_at);
              return (
                <li key={post.slug}>
                  <article className={`${card} flex h-full flex-col p-6`}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-[#1D5FA6]/20 bg-[#E3EDF9] px-3 py-1 text-xs font-semibold text-[#0D2A4B]">
                        {post.parent_category || 'Update'}
                      </span>
                      {when && <time className="text-sm text-[#5B6B80]">{when}</time>}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold leading-7 text-[#0D2A4B]">
                      <Link href={`/blogs/${post.slug}`} className={`rounded hover:text-[#1D5FA6] ${focusRing}`}>
                        {post.title}
                      </Link>
                    </h3>
                    {post.short_description && (
                      <p className="mt-2 line-clamp-3 flex-1 text-base leading-6 text-[#5B6B80]">{post.short_description}</p>
                    )}
                    <Link
                      href={`/blogs/${post.slug}`}
                      className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1D5FA6] hover:gap-3 ${focusRing}`}
                      data-analytics-event="news_click"
                      data-analytics-title={post.title}
                    >
                      Read more
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>
                </li>
              );
            })}
          </ul>
        )}

        {episode && (
          <article className={`${card} mt-12 grid items-center gap-6 overflow-hidden p-4 sm:p-6 lg:grid-cols-[1.1fr_.9fr] lg:gap-8`}>
            <ClickToLoadVideo youtubeId={episode.id} title={episode.title} />
            <div>
              <span className="rounded-full border border-[#1D5FA6]/20 bg-[#E3EDF9] px-3 py-1 text-xs font-semibold text-[#0D2A4B]">
                Podcast
              </span>
              <h3 className="mt-3 text-2xl font-bold text-[#0D2A4B]">Latest podcast episode</h3>
              <p className="mt-3 text-base leading-6 text-[#5B6B80]">
                {episode.summary || 'Listen to our latest conversation about visa changes and what they may mean for you.'}
              </p>
              <a
                href={youtube}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#1D5FA6] hover:text-[#164C85] ${focusRing}`}
              >
                Watch more on YouTube
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </article>
        )}

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/blogs" className={btnOutlineHome} data-analytics-event="news_click" data-analytics-title="View all news">
            View all news and updates
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/book-an-appointment" className={btnAmber}>
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
