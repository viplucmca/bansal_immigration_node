import Link from 'next/link';
import { BLOGS_PAGE_SEO } from '@/lib/seo/blogsPageSeo';
import { BlogOptimizedImage } from '@/components/blogs/BlogOptimizedImage';
import BlogsClient, { TopicIcon, type BlogCardItem } from './BlogsClient';
import type { BlogsListingModel } from './blogListing';

type Props = {
  model: BlogsListingModel;
  interClassName: string;
  previewCardItem?: BlogCardItem | null;
  showPreviewBanner?: boolean;
};

function PreviewCard({ blog }: { blog: BlogCardItem }) {
  const hasImage = Boolean(blog.imageUrl);
  const thClass = ['x-th', blog.thumbVariant, hasImage ? 'has-img' : ''].filter(Boolean).join(' ');
  return (
    <article className="card x-blog" style={{ maxWidth: 380, margin: '0 auto' }}>
      <div className={thClass}>
        {hasImage ? (
          <BlogOptimizedImage
            className="x-th-img"
            src={blog.imageUrl!}
            alt={blog.imageAlt}
            variant="card"
          />
        ) : (
          <span className="i" aria-hidden="true">
            <TopicIcon topicKey={blog.topicKey} />
          </span>
        )}
      </div>
      <div className="body">
        <div className="x-meta">
          <span className="ntag">Preview</span>
          {blog.topicLabel && <span className="ntag">{blog.topicLabel}</span>}
          <time>{blog.formattedDate}</time>
          <span className="dot" />
          <span>{blog.author}</span>
        </div>
        <h3>{blog.title}</h3>
        <p>{blog.excerpt}</p>
      </div>
    </article>
  );
}

export default function BlogsPageView({
  model,
  interClassName,
  previewCardItem,
  showPreviewBanner,
}: Props) {
  const {
    currentPage,
    search,
    category,
    total,
    totalPages,
    allTotal,
    featuredItem,
    gridItems,
    jsonLd,
  } = model;

  return (
    <div className={`bl-preview ${interClassName}`}>
      {showPreviewBanner ? (
        <div className="bg-amber-100 border-b border-amber-300 px-4 py-2 text-center text-sm font-semibold text-amber-950">
          Card preview — draft post. This view is not indexed.
        </div>
      ) : null}
      {showPreviewBanner && previewCardItem ? (
        <div className="wrap" style={{ paddingTop: 24, paddingBottom: 8 }}>
          <p className="text-sm font-semibold text-slate-700" style={{ marginBottom: 12 }}>
            How this post would look on the blogs page:
          </p>
          <PreviewCard blog={previewCardItem} />
        </div>
      ) : null}
      {!showPreviewBanner ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}

      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Blogs &amp; Guides</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="hero solo">
        <div className="wrap">
          <div>
            <span className="badge">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>{' '}
              Verified Immigration Insights
            </span>
            <h1>{BLOGS_PAGE_SEO.h1}</h1>
            <p className="lead">
              Timely policy updates, regulatory analysis, and step-by-step visa strategies authored
              and reviewed by OMARA registered migration agents.
            </p>
            <div className="btnrow">
              <Link className="btn btn-gold" href="/book-an-appointment">
                Book a Consultation{' '}
                <span className="i s20 go" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link className="btn btn-light" href="/contact">
                <span className="i s20" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>{' '}
                Ask a Question
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="proofbar">
        <div className="wrap">
          <ul className="proof">
            <li>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <div>
                <strong>Reviewed by Registered Migration Agents</strong>
                <span className="d">Written for Australian visa applicants.</span>
              </div>
            </li>
            <li>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
              </span>
              <div>
                <strong>Updated for 2025/2026 Regulations</strong>
                <span className="d">Check the date on each article.</span>
              </div>
            </li>
            <li>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z" />
                  </svg>
                </span>
              </span>
              <div>
                <strong>{allTotal} Published Articles</strong>
                <span className="d">News, guides and policy updates.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">All articles</p>
            <h2>All Migration Articles &amp; Insights</h2>
          </div>

          {featuredItem && (
            <article className="card x-feat">
              <div className={`x-th${featuredItem.imageUrl ? ' has-img' : ''}`}>
                {featuredItem.imageUrl ? (
                  <BlogOptimizedImage
                    className="x-th-img"
                    src={featuredItem.imageUrl}
                    alt={featuredItem.imageAlt}
                    variant="featured"
                  />
                ) : (
                  <span className="i" aria-hidden="true">
                    <TopicIcon topicKey={featuredItem.topicKey} />
                  </span>
                )}
              </div>
              <div className="body">
                <div className="x-meta">
                  <span className="ntag">Featured</span>
                  {featuredItem.topicLabel && (
                    <span className="ntag">{featuredItem.topicLabel}</span>
                  )}
                  <time>{featuredItem.formattedDate}</time>
                  <span className="dot" />
                  <span>{featuredItem.author}</span>
                </div>
                <h3>
                  <Link href={`/blogs/${featuredItem.slug}`}>{featuredItem.title}</Link>
                </h3>
                <p>{featuredItem.excerpt}</p>
                <Link className="tlink" href={`/blogs/${featuredItem.slug}`}>
                  Read Full Article{' '}
                  <span className="i s16" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              </div>
            </article>
          )}

          <BlogsClient
            blogs={gridItems}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            initialCategory={category}
            initialSearch={search}
          />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="x-prep">
            <div className="card">
              <span className="ntag">Tailored Visa Assessment</span>
              <h3 style={{ marginTop: 12 }}>Need Individual Migration Advice?</h3>
              <p
                style={{
                  marginTop: 12,
                  fontSize: 17,
                  lineHeight: '28px',
                  color: 'var(--text)',
                }}
              >
                Articles provide general education. Book an appointment with an OMARA registered
                migration agent to review your unique circumstances and pathway options.
              </p>
              <div
                className="btnrow"
                style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}
              >
                <Link className="btn btn-primary" href="/book-an-appointment">
                  Book a Consultation{' '}
                  <span className="i s20 go" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </Link>
                <Link className="btn btn-outline" href="/contact">
                  Ask a Question
                </Link>
              </div>
            </div>

            <div className="card" style={{ padding: 32 }}>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </span>
              <h3 style={{ marginTop: 16, fontSize: 22, lineHeight: '30px' }}>
                Regulatory &amp; editorial standard
              </h3>
              <p
                style={{
                  marginTop: 12,
                  fontSize: 16,
                  lineHeight: '26px',
                  color: 'var(--text)',
                }}
              >
                All articles published by Bansal Immigration are reviewed by Registered Migration
                Agents (OMARA) to ensure alignment with the Migration Act 1958 and current Department
                of Home Affairs directives. Content is educational and does not constitute formal
                legal counsel. For individual advice, schedule an appointment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec dark final">
        <div className="wrap">
          <h2>Ready to talk about your visa?</h2>
          <p className="lead">
            Tell us where you are now and where you want to be. We will explain your options in plain
            English.
          </p>
          <div className="btnrow">
            <Link className="btn btn-gold" href="/book-an-appointment">
              Book a Consultation{' '}
              <span className="i s20 go" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
            <a className="btn btn-light" href="tel:+61396021330">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>{' '}
              Call +61 3 9602 1330
            </a>
          </div>
          <p className="fine">
            Visa outcomes are decided by the Department of Home Affairs. Information on this site is
            general and does not replace personal advice.
          </p>
        </div>
      </section>
    </div>
  );
}