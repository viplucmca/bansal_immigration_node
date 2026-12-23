import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { resolveBlogImage } from '@/app/blogs/blogListing';
import { getPaginatedBlogs, type BlogRecord } from '@/lib/db';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import HomePodcastSpotlight from '@/components/home/HomePodcastSpotlight';

function formatBlogDate(dateStr?: string | null): string | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

function formatCategoryLabel(cat: unknown): string {
  // The homepage only stores a display label here. A numeric category id must not be treated as text.
  if (typeof cat !== 'string') return 'Update';
  if (!cat.trim() || /^\d+$/.test(cat.trim())) return 'Update';
  return cat
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function HomeLatestNews({ blogs: initialBlogs }: { blogs?: BlogRecord[] }) {
  let blogs = initialBlogs;
  if (!blogs) {
    try {
      const result = await getPaginatedBlogs({ page: 1, limit: 3 });
      blogs = result.blogs;
    } catch {
      blogs = [];
    }
  }

  if (blogs.length === 0) return null;

  return (
    <section aria-label="Latest immigration news" className="hp-sec">
      <div className={homeContainer}>
        <SectionHeader
          preview
          align="center"
          eyebrow="News and updates"
          title="Latest Immigration News"
          lede="Stay up to date with changes that may affect your visa."
        />
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {blogs.map((post) => {
            const formattedDate = formatBlogDate(post.published_at || post.created_at);
            const imageUrl = resolveBlogImage(post.image);
            return (
              <li key={post.slug} className="h-full">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group hp-card hp-news"
                  data-analytics-event="news_click"
                  data-analytics-title={post.title}
                >
                  <div className="hp-news-media">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={post.image_alt?.trim() || post.title}
                        width={640}
                        height={400}
                        className="hp-news-img"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="hp-news-img-fallback" aria-hidden="true" />
                    )}
                  </div>
                  <div className="hp-news-top">
                    <span className="hp-ntag">{formatCategoryLabel(post.parent_category)}</span>
                    {formattedDate && <time dateTime={post.published_at || post.created_at}>{formattedDate}</time>}
                  </div>
                  <h3>{post.title}</h3>
                  {post.short_description && <p className="line-clamp-3">{post.short_description}</p>}
                  <span className="hp-tlink">
                    <span>Read more</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <HomePodcastSpotlight />
        <div className="hp-after">
          <Link
            href="/blogs"
            className="hp-btn-outline"
            data-analytics-event="news_click"
            data-analytics-title="View all news"
          >
            View all news and updates
            <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
          </Link>
          <Link href="/book-an-appointment" className="hp-btn-primary">
            Book a Consultation
            <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
