import React from 'react';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { getPaginatedBlogs, BlogRecord } from '@/lib/db';
import { BLOGS_PAGE_SEO, buildBlogsPageMetadata } from '@/lib/seo/blogsPageSeo';
import { ORG_ID, SITE_ORIGIN, WEBSITE_ID } from '@/lib/site/offices';
import BlogsClient, { BlogCardItem, TopicIcon } from './BlogsClient';
import './blogs-preview.css';

export const dynamic = 'force-dynamic';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = buildBlogsPageMetadata();

function resolveBlogImage(imgName?: string | null): string | null {
  if (!imgName) return null;
  const trimmed = imgName.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const webPath = trimmed.startsWith('/') ? trimmed : `/img/blog/${trimmed}`;
  const diskPath = path.join(process.cwd(), 'public', webPath.replace(/^\/+/, ''));
  return fs.existsSync(diskPath) ? webPath : null;
}

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return 'Recent';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return 'Recent';
  return d.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function stripHtml(raw?: string | null): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferTopic(blog: BlogRecord): {
  topicKey: BlogCardItem['topicKey'];
  topicLabel: string;
  thumbLabel: string;
} {
  const hay = `${blog.parent_category || ''} ${blog.title} ${blog.meta_keywords || ''}`.toLowerCase();

  if (
    hay.includes('student') ||
    hay.includes('subclass 500') ||
    hay.includes('subclass 485') ||
    hay.includes('study')
  ) {
    return {
      topicKey: 'student',
      topicLabel: 'Student Visas',
      thumbLabel: 'Student Visas',
    };
  }
  if (
    hay.includes('partner') ||
    hay.includes('spouse') ||
    hay.includes('family') ||
    hay.includes('820') ||
    hay.includes('801') ||
    hay.includes('309')
  ) {
    return {
      topicKey: 'partner',
      topicLabel: 'Partner & Family',
      thumbLabel: 'Partner & Family',
    };
  }
  if (
    hay.includes('state nomination') ||
    hay.includes('190') ||
    hay.includes('491')
  ) {
    return {
      topicKey: 'state',
      topicLabel: 'State Nomination',
      thumbLabel: 'State Nomination',
    };
  }
  if (
    hay.includes('skilled') ||
    hay.includes('189') ||
    hay.includes('186') ||
    hay.includes('482') ||
    hay.includes('vetassess') ||
    hay.includes('points') ||
    hay.includes('pte')
  ) {
    return {
      topicKey: 'skilled',
      topicLabel: 'Skilled Migration',
      thumbLabel: 'Skilled Migration',
    };
  }
  if (
    hay.includes('update') ||
    hay.includes('change') ||
    hay.includes('rule') ||
    hay.includes('policy') ||
    hay.includes('planning level') ||
    hay.includes('election') ||
    hay.includes('fee')
  ) {
    return {
      topicKey: 'regulatory',
      topicLabel: 'Regulatory Updates',
      thumbLabel: 'Policy Update',
    };
  }
  return {
    topicKey: 'other',
    topicLabel: '',
    thumbLabel: 'Visa Guide',
  };
}

function toBlogCardItem(blog: BlogRecord, index: number): BlogCardItem {
  const { topicKey, topicLabel, thumbLabel } = inferTopic(blog);
  const rawExcerpt =
    stripHtml(blog.short_description) ||
    stripHtml(blog.meta_description) ||
    stripHtml(blog.description);
  const excerpt =
    rawExcerpt.length > 180 ? `${rawExcerpt.slice(0, 177).trim()}...` : rawExcerpt;

  const variants: Array<'' | 'b2' | 'b3'> = ['', 'b2', 'b3'];
  const thumbVariant = variants[index % variants.length];

  return {
    id: blog.id,
    title: blog.title,
    slug: blog.slug,
    excerpt:
      excerpt ||
      'Read our latest migration guide and regulatory update prepared by Bansal Immigration.',
    imageUrl: resolveBlogImage(blog.image),
    imageAlt: blog.image_alt?.trim() || blog.title,
    author: blog.author?.trim() || 'Arun Bansal (MARN 2418466)',
    formattedDate: formatDate(blog.published_at || blog.created_at),
    topicKey,
    topicLabel,
    thumbLabel,
    thumbVariant,
  };
}

export default async function BlogsPage(props: {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const currentPage = Math.max(1, Number(searchParams.page) || 1);
  const search = (searchParams.search || '').trim();
  const category = (searchParams.category || '').trim();

  const { blogs, total, totalPages } = await getPaginatedBlogs({
    page: currentPage,
    limit: 12,
    search,
    category,
  });

  const allTotal =
    search || category
      ? (await getPaginatedBlogs({ page: 1, limit: 1 })).total
      : total;

  const showFeatured = currentPage === 1 && !search && !category && blogs.length > 0;
  const featuredRecord = showFeatured
    ? blogs.find((b) => Boolean(b.featured)) ?? blogs[0]
    : null;
  const featuredItem = featuredRecord ? toBlogCardItem(featuredRecord, 0) : null;

  const gridRecords = featuredRecord
    ? blogs.filter((b) => b.id !== featuredRecord.id)
    : blogs;
  const gridItems = gridRecords.map((b, idx) => toBlogCardItem(b, idx));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${BLOGS_PAGE_SEO.canonical}#webpage`,
        url: BLOGS_PAGE_SEO.canonical,
        name: 'Australian Immigration News and Guides',
        description: BLOGS_PAGE_SEO.description,
        inLanguage: 'en-AU',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_ORIGIN}${BLOGS_PAGE_SEO.openGraphImage}`,
          width: BLOGS_PAGE_SEO.openGraphImageWidth,
          height: BLOGS_PAGE_SEO.openGraphImageHeight,
        },
        mainEntity: { '@id': `${BLOGS_PAGE_SEO.canonical}#list` },
        breadcrumb: { '@id': `${BLOGS_PAGE_SEO.canonical}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BLOGS_PAGE_SEO.canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_ORIGIN,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blogs & Guides',
            item: BLOGS_PAGE_SEO.canonical,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${BLOGS_PAGE_SEO.canonical}#list`,
        itemListElement: blogs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${BLOGS_PAGE_SEO.canonical}/${b.slug}`,
          name: b.title,
        })),
      },
    ],
  };

  return (
    <div className={`bl-preview ${inter.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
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

      {/* Hero */}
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

      {/* Proof Bar */}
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

      {/* Main Articles Section */}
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
                  <img
                    className="x-th-img"
                    src={featuredItem.imageUrl}
                    alt={featuredItem.imageAlt}
                  />
                ) : (
                  <span className="i" aria-hidden="true">
                    <TopicIcon topicKey={featuredItem.topicKey} />
                  </span>
                )}
                <span className="lbl">Featured</span>
              </div>
              <div className="body">
                <div className="x-meta">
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

      {/* Tailored Assessment & Editorial Standard */}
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
                Agents (OMARA) to ensure alignment with the Migration Act 1958 and current
                Department of Home Affairs directives. Content is educational and does not
                constitute formal legal counsel. For individual advice, schedule an appointment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Dark CTA */}
      <section className="sec dark final">
        <div className="wrap">
          <h2>Ready to talk about your visa?</h2>
          <p className="lead">
            Tell us where you are now and where you want to be. We will explain your options in
            plain English.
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
