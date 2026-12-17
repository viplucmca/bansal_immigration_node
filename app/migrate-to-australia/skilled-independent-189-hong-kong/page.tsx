import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../migrate-v3.css';
import RichText from '@/components/content/RichText';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent, plainText, type Block, type ContentSection } from '@/lib/content';
import { MigrateV3Tracker } from '../MigrateV3Tracker';
import { MigrateCallbackForm } from '../MigrateCallbackForm';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-independent-189-hong-kong';
const SITE = 'https://www.bansalimmigration.com.au';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: '189 Hong Kong Stream | Bansal Immigration' };
}

function ArrowIcon() {
  return (
    <span className="i" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

function renderBlock(block: Block, index: number) {
  switch (block.t) {
    case 'h3':
      return (
        <h3 key={index} className="s-sub">
          <RichText text={block.x || ''} />
        </h3>
      );
    case 'p':
      return (
        <p key={index}>
          <RichText text={block.x || ''} />
        </p>
      );
    case 'note':
      return (
        <p key={index} className="c-note">
          <RichText text={block.x || ''} />
        </p>
      );
    case 'ul': {
      const cls =
        block.label === 'ticks-c2'
          ? 'c-check c-2'
          : block.label === 'ticks-card' || block.label === 'ticks'
            ? 'c-check'
            : 'c-dots';
      return (
        <ul key={index} className={cls}>
          {(block.items || []).map((item, idx) => (
            <li key={idx}>
              <RichText text={item.x} />
            </li>
          ))}
        </ul>
      );
    }
    case 'ol':
      return (
        <ol key={index} className={block.label === 'road-one' ? 'c-steps' : 'c-road'}>
          {(block.items || []).map((item, idx) => (
            <li key={idx}>
              <p>
                <RichText text={item.x} />
              </p>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div key={index} className="c-table">
          <table>
            {block.head && block.head.length > 0 ? (
              <thead>
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {(block.rows || []).map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      data-l={cIdx > 0 && block.head?.[cIdx] ? block.head[cIdx] : undefined}
                    >
                      {cIdx === 0 ? (
                        <b>
                          <RichText text={cell} />
                        </b>
                      ) : (
                        <RichText text={cell} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export default function SkilledIndependent189HongKongPage() {
  const c = getContent(PATH);
  if (!c) notFound();

  const contentSections: ContentSection[] = c.sections.filter(
    (s) => s.kind !== 'keyfacts' && s.kind !== 'related' && s.kind !== 'form',
  );
  const relatedSection = c.sections.find((s) => s.kind === 'related');

  const faqLd = c.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: c.faqs.map((f) => ({
          '@type': 'Question',
          name: plainText(f.q),
          acceptedAnswer: { '@type': 'Answer', text: plainText(f.a).replace(/\n- /g, ' ') },
        })),
      }
    : null;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Skilled Migration', item: `${SITE}/migrate-to-australia` },
      { '@type': 'ListItem', position: 3, name: c.name, item: `${SITE}${PATH}` },
    ],
  };

  const tocItems = [
    ...contentSections.map((s, idx) => ({
      href: `#${s.id}`,
      num: String(idx + 1).padStart(2, '0'),
      label: s.name || s.h2,
    })),
    ...(c.faqs.length
      ? [
          {
            href: '#faqs',
            num: String(contentSections.length + 1).padStart(2, '0'),
            label: 'FAQs',
          },
        ]
      : []),
  ];

  const faqNum = String(contentSections.length + 1).padStart(2, '0');

  return (
    <div className={`migrate-v3 ${inter.className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}

      {/* Breadcrumb */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/migrate-to-australia">Skilled Migration</Link>
            </li>
            <li>
              <span aria-current="page">{c.name}</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="v-hero">
        <div className="v-wrap">
          <p className="v-eyebrow">Skilled migration · Hong Kong stream</p>
          <h1>{c.hero.h1}</h1>
          {c.hero.intro.map((p, i) => (
            <p key={i} className="v-lead">
              <RichText text={p} />
            </p>
          ))}
          <div className="v-btns">
            <Link className="btn btn-gold" href={c.hero.buttons[0]?.href || '/book-an-appointment'}>
              {c.hero.buttons[0]?.label || 'Book a Consultation'}
            </Link>
            {c.hero.buttons[1] ? (
              <a className="v-link" href={c.hero.buttons[1].href}>
                {c.hero.buttons[1].label} <ArrowIcon />
              </a>
            ) : null}
          </div>
          <dl className="v-facts" aria-label="Quick facts">
            <div>
              <dt>Duration</dt>
              <dd>
                <b>Permanent</b>
                <small>No points test or invitation</small>
              </dd>
            </div>
            <div>
              <dt>Eligible visas</dt>
              <dd>
                <b>457, 482 or 485</b>
                <small>Main holder · 4 years in Australia</small>
              </dd>
            </div>
            <div>
              <dt>Processing time</dt>
              <dd>
                <b>No set time</b>
                <small>Check the Department&apos;s guide</small>
              </dd>
            </div>
            <div>
              <dt>Pathway</dt>
              <dd>
                <b>Citizenship</b>
                <small>After permanent residence</small>
              </dd>
            </div>
          </dl>
          <p className="v-meta">
            Check the Department of Home Affairs{' '}
            <a
              href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/fees-and-charges/current-visa-pricing"
              target="_blank"
              rel="noopener noreferrer"
            >
              current visa pricing table
            </a>{' '}
            and{' '}
            <a
              href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times"
              target="_blank"
              rel="noopener noreferrer"
            >
              processing times guide
            </a>{' '}
            before you apply.
          </p>
        </div>
      </section>

      {/* 3-Column Content Layout */}
      <div className="v-layout v-wrap">
        <nav className="v-toc" aria-label="On this page">
          <details open>
            <summary>On this page</summary>
            <ol>
              {tocItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span>{item.num}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        </nav>

        <article className="v-art">
          {contentSections.map((section, idx) => (
            <section className="s" id={section.id} key={section.id}>
              <header className="s-h">
                <span className="s-n">{String(idx + 1).padStart(2, '0')}</span>
                <h2>{section.h2}</h2>
              </header>
              {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
            </section>
          ))}

          {c.faqs.length > 0 ? (
            <section className="s" id="faqs">
              <header className="s-h">
                <span className="s-n">{faqNum}</span>
                <h2>189 Hong Kong Stream FAQs</h2>
              </header>
              <div className="c-faq">
                {c.faqs.map((faq, idx) => (
                  <details key={idx}>
                    <summary>{plainText(faq.q)}</summary>
                    <div className="c-faq-body">
                      {faq.a.split('\n').map((line, i) => (
                        <p key={i}>
                          <RichText text={line.startsWith('- ') ? line.slice(2) : line} />
                        </p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {relatedSection ? (
            <section className="s s-rel" id={relatedSection.id}>
              <h3 className="s-sub">{relatedSection.h2}</h3>
              <ul className="c-rel">
                {(relatedSection.blocks[0]?.items || []).map((item, idx) => {
                  const match = item.x.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                  if (!match) return null;
                  return (
                    <li key={idx}>
                      <Link href={match[2]}>
                        {match[1]}
                        <ArrowIcon />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}
        </article>

        {/* Right Sticky Sidebar */}
        <aside className="v-side" aria-label="Book a consultation">
          <div className="v-card">
            <p className="v-card-k">Speak to an expert</p>
            <h3>{c.cta.title || 'Talk to a registered migration agent'}</h3>
            <p>
              {c.cta.text ||
                'Book a consultation or call +61 3 9602 1330. Adelaide office: +61 8 8317 1340.'}
            </p>
            <Link className="btn btn-gold" href="/book-an-appointment">
              Book a Consultation
            </Link>
            <a className="v-call" href="tel:+61396021330">
              or call +61 3 9602 1330
            </a>
          </div>
        </aside>
      </div>

      <MigrateV3Tracker />
      <MigrateCallbackForm
        subject="Callback Request: Skilled Independent Visa (189) Hong Kong Stream"
        message="Callback requested from Skilled Independent Visa (189) Hong Kong Stream page."
        formSource="visa_189_hk_callback"
      />
    </div>
  );
}
