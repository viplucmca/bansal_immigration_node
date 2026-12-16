'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export interface BlogCardItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  imageUrl: string | null;
  imageAlt: string;
  author: string;
  formattedDate: string;
  topicKey: 'skilled' | 'student' | 'partner' | 'state' | 'regulatory' | 'other';
  topicLabel: string;
  thumbLabel: string;
  thumbVariant: '' | 'b2' | 'b3';
}

interface BlogsClientProps {
  blogs: BlogCardItem[];
  total: number;
  currentPage: number;
  totalPages: number;
  initialCategory: string;
  initialSearch: string;
}

const TOPIC_PILLS = [
  { label: 'All Articles', query: '' },
  { label: 'Skilled Migration', query: 'skilled' },
  { label: 'Student Visas', query: 'student' },
  { label: 'Partner & Family', query: 'partner' },
  { label: 'State Nomination', query: 'points' },
  { label: 'Regulatory Updates', query: 'requirements' },
];

export function TopicIcon({ topicKey }: { topicKey: BlogCardItem['topicKey'] }) {
  if (topicKey === 'student') {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </svg>
    );
  }
  if (topicKey === 'partner') {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  }
  if (topicKey === 'skilled' || topicKey === 'state') {
    return (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    );
  }
  if (topicKey === 'regulatory') {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
    </svg>
  );
}

export default function BlogsClient({
  blogs,
  total,
  currentPage,
  totalPages,
  initialCategory,
  initialSearch,
}: BlogsClientProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  const buildPageHref = (page: number, cat = initialCategory, q = initialSearch) => {
    const params = new URLSearchParams();
    if (cat) params.set('category', cat);
    if (q.trim()) params.set('search', q.trim());
    if (page > 1) params.set('page', String(page));
    const qs = params.toString();
    return qs ? `/blogs?${qs}` : '/blogs';
  };

  const handleCategoryClick = (catQuery: string) => {
    router.push(buildPageHref(1, catQuery, searchQuery), { scroll: false });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(buildPageHref(1, initialCategory, searchQuery), { scroll: false });
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (val === '' && initialSearch !== '') {
      router.push(buildPageHref(1, initialCategory, ''), { scroll: false });
    }
  };

  const visibleBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || q === initialSearch.trim().toLowerCase()) {
      return blogs;
    }
    return blogs.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.topicLabel.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)
    );
  }, [blogs, searchQuery, initialSearch]);

  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    for (let i = 1; i <= totalPages; i += 1) {
      pages.push(i);
    }
    return pages;
  }, [totalPages]);

  return (
    <>
      <div className="x-tools">
        <div className="x-filter" role="group" aria-label="Filter articles by topic">
          {TOPIC_PILLS.map((pill) => {
            const isActive = initialCategory === pill.query;
            return (
              <button
                key={pill.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryClick(pill.query)}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <form className="x-search" onSubmit={handleSearchSubmit} role="search">
          <span className="i s20" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            id="x-q"
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search articles"
            aria-label="Search articles"
          />
        </form>
      </div>

      <div className="x-resultbar">
        <span id="x-count" aria-live="polite">
          Showing <strong>{visibleBlogs.length}</strong> of {blogs.length} articles on this page
        </span>
        <span>
          Page {currentPage} of {totalPages} &middot; {total} articles in total
        </span>
      </div>

      {visibleBlogs.length > 0 ? (
        <div className="grid g3" id="x-grid">
          {visibleBlogs.map((blog) => {
            const hasImage = Boolean(blog.imageUrl) && !brokenImages[blog.id];
            const thClass = [
              'x-th',
              blog.thumbVariant,
              hasImage ? 'has-img' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <article key={blog.id} className="card x-blog">
                <div className={thClass}>
                  {hasImage ? (
                    <img
                      className="x-th-img"
                      src={blog.imageUrl!}
                      alt={blog.imageAlt}
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [blog.id]: true }))
                      }
                    />
                  ) : (
                    <span className="i" aria-hidden="true">
                      <TopicIcon topicKey={blog.topicKey} />
                    </span>
                  )}
                  <span className="lbl">{blog.thumbLabel}</span>
                </div>

                <div className="body">
                  <div className="x-meta">
                    {blog.topicLabel && <span className="ntag">{blog.topicLabel}</span>}
                    <time>{blog.formattedDate}</time>
                    <span className="dot" />
                    <span>{blog.author}</span>
                  </div>
                  <h3>
                    <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                  </h3>
                  <p>{blog.excerpt}</p>
                  <Link className="tlink" href={`/blogs/${blog.slug}`}>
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
            );
          })}
        </div>
      ) : (
        <div className="x-empty" id="x-empty">
          No articles matched your filter. Try another topic or clear your search.
        </div>
      )}

      {totalPages > 1 && (
        <nav className="x-pager" aria-label="Pagination">
          {currentPage <= 1 ? (
            <span className="pg dis" aria-disabled="true">
              <span className="i s16" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </span>{' '}
              Previous
            </span>
          ) : (
            <Link className="pg" href={buildPageHref(currentPage - 1)}>
              <span className="i s16" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </span>{' '}
              Previous
            </Link>
          )}

          {pageNumbers.map((pageNum) =>
            pageNum === currentPage ? (
              <span key={pageNum} className="pg cur" aria-current="page">
                {pageNum}
              </span>
            ) : (
              <Link key={pageNum} className="pg" href={buildPageHref(pageNum)}>
                {pageNum}
              </Link>
            )
          )}

          {currentPage >= totalPages ? (
            <span className="pg dis" aria-disabled="true">
              Next{' '}
              <span className="i s16" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </span>
          ) : (
            <Link className="pg" href={buildPageHref(currentPage + 1)}>
              Next{' '}
              <span className="i s16" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
