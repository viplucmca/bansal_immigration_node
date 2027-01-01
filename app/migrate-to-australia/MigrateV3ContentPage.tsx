import Link from 'next/link';
import { Inter } from 'next/font/google';
import './migrate-v3.css';
import RichText from '@/components/content/RichText';
import { plainText, type Block, type ContentPageData, type ContentSection } from '@/lib/content';
import { SERVICE_GUIDES } from '@/lib/blogs/serviceGuides';
import { splitFact } from '@/lib/servicePage/splitFact';
import { MigrateV3Tracker } from './MigrateV3Tracker';
import { MigrateCallbackForm } from './MigrateCallbackForm';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const SITE = 'https://www.bansalimmigration.com.au';

const CARD_LINK =
  'font-semibold text-[#F5A623] underline underline-offset-2 decoration-[#F5A623]/80 hover:text-white';
const CARD_STRONG = 'font-semibold text-white';

function withPhoneLinks(text: string) {
  return text.replace(/\+61(?:[\s-]\d+)+/g, (num) => `[${num}](tel:${num.replace(/[^\d+]/g, '')})`);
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

function renderBlock(block: Block, index: number, sectionKind: string) {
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
    case 'quote':
      return (
        <p key={index} className="c-info">
          <RichText text={block.x || ''} />
        </p>
      );
    case 'ul': {
      const isMistakes = sectionKind === 'mistakes';
      const cls = isMistakes
        ? 'c-check c-2 c-x'
        : block.label === 'ticks-c2'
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
    case 'buttons':
      return (
        <div key={index} className="v-btns" style={{ marginTop: '20px' }}>
          {(block.items || []).map((item, idx) => (
            <Link
              key={idx}
              href={item.href || '/book-an-appointment'}
              className={idx === 0 ? 'btn btn-primary' : 'btn btn-gold'}
            >
              {item.label || item.x}
            </Link>
          ))}
        </div>
      );
    case 'cards': {
      const items = block.cards || block.items || [];
      if (items.length === 0) return null;
      return (
        <div key={index} className="c-rows">
          {items.map((item, idx) => {
            const title = 'title' in item ? item.title : item.label || item.x || '';
            const desc = 'desc' in item ? item.desc : '';
            const best = 'best' in item ? item.best : '';
            const href = 'href' in item ? item.href : undefined;
            const cta = 'cta' in item ? item.cta : '';
            return (
              <div key={idx}>
                <h3>{href ? <Link href={href}>{title}</Link> : <RichText text={title} />}</h3>
                <p>
                  {best ? (
                    <>
                      <strong>{best}</strong>{' '}
                    </>
                  ) : null}
                  {desc ? <RichText text={desc} /> : null}
                  {!desc && 'x' in item && item.x ? <RichText text={item.x} /> : null}
                  {href && cta ? (
                    <>
                      {' '}
                      <Link href={href}>{cta}</Link>
                    </>
                  ) : null}
                </p>
              </div>
            );
          })}
        </div>
      );
    }
    case 'whyprocess':
      return (
        <div key={index}>
          {block.why && block.why.length > 0 ? (
            <>
              {block.whyTitle ? <h3 className="s-sub">{block.whyTitle}</h3> : null}
              <ul className="c-check c-2">
                {block.why.map((w, idx) => (
                  <li key={idx}>
                    <strong>
                      <RichText text={w.title} />
                    </strong>{' '}
                    <RichText text={w.desc} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {block.steps && block.steps.length > 0 ? (
            <>
              {block.stepsTitle ? <h3 className="s-sub">{block.stepsTitle}</h3> : null}
              <ol className="c-steps">
                {block.steps.map((s, idx) => (
                  <li key={idx}>
                    <h3>
                      <RichText text={s.title} />
                    </h3>
                    <p>
                      <RichText text={s.desc} />
                    </p>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
        </div>
      );
    default:
      return null;
  }
}

export function MigrateV3ContentPage({
  c,
  eyebrow = 'Skilled migration · Australia',
  formSource,
  categoryLabel = 'Skilled Migration',
  categoryHref = '/migrate-to-australia',
}: {
  c: ContentPageData;
  eyebrow?: string;
  formSource: string;
  categoryLabel?: string;
  categoryHref?: string;
}) {
  const keyfactsSection = c.sections.find((s) => s.kind === 'keyfacts');
  const keyfactRows = (keyfactsSection?.blocks?.[0]?.rows || [])
    .slice(0, 4)
    .filter(([, value]) => {
      const v = plainText(value || '').trim();
      return v.length > 0 && v !== '—' && v !== '-';
    });

  const contentSections: ContentSection[] = c.sections.filter(
    (s) => s.kind !== 'keyfacts' && s.kind !== 'related' && s.kind !== 'form',
  );
  const guides = SERVICE_GUIDES[c.path] ?? [];
  const relatedSection = c.sections.find((s) => s.kind === 'related');

  const updatedLd = c.updated
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: c.hero.h1,
        url: `${SITE}${c.path}`,
        dateModified: c.updated,
      }
    : null;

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
    itemListElement: c.isHub
      ? [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: c.name, item: `${SITE}${c.path}` },
        ]
      : [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: categoryLabel, item: `${SITE}${categoryHref}` },
          { '@type': 'ListItem', position: 3, name: c.name, item: `${SITE}${c.path}` },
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
      {updatedLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(updatedLd) }}
        />
      ) : null}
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
            {!c.isHub ? (
              <li>
                <Link href={categoryHref}>{categoryLabel}</Link>
              </li>
            ) : null}
            <li>
              <span aria-current="page">{c.name}</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="v-hero">
        <div className="v-wrap">
          <p className="v-eyebrow">{eyebrow}</p>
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
          {keyfactRows.length > 0 ? (
            <dl className="v-facts" aria-label="Quick facts">
              {keyfactRows.map(([label, value], idx) => {
                const { main, sub } = splitFact(value || '');
                return (
                  <div key={idx}>
                    <dt>{plainText(label || '')}</dt>
                    <dd>
                      <b>{main}</b>
                      {sub ? <small>{sub}</small> : null}
                    </dd>
                  </div>
                );
              })}
            </dl>
          ) : null}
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
              {section.blocks.map((block, bIdx) => renderBlock(block, bIdx, section.kind))}
            </section>
          ))}

          {c.faqs.length > 0 ? (
            <section className="s" id="faqs">
              <header className="s-h">
                <span className="s-n">{faqNum}</span>
                <h2>Frequently Asked Questions</h2>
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

          {guides.length > 0 ? (
            <section className="s s-rel" id="related-guides">
              <h3 className="s-sub">Related guides</h3>
              <ul className="c-rel">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={`/blogs/${guide.slug}`}>
                      {guide.title}
                      <ArrowIcon />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {relatedSection ? (
            <section className="s s-rel" id={relatedSection.id}>
              <h3 className="s-sub">{relatedSection.h2}</h3>
              {relatedSection.blocks.map((block, bIdx) => {
                if (block.t === 'p') {
                  return (
                    <p key={bIdx}>
                      <RichText text={block.x || ''} />
                    </p>
                  );
                }
                if (block.t === 'h3') {
                  return (
                    <h3 key={bIdx} className="s-sub">
                      <RichText text={block.x || ''} />
                    </h3>
                  );
                }
                if (block.t === 'ul' || block.t === 'cards') {
                  return (
                    <ul key={bIdx} className="c-rel">
                      {(block.cards || []).map((card, idx) => (
                        <li key={`c-${idx}`}>
                          <Link href={card.href}>
                            {card.title}
                            <ArrowIcon />
                          </Link>
                        </li>
                      ))}
                      {(block.items || []).map((item, idx) => {
                        const match = item.x?.match(/^\[([^\]]+)\]\(([^)]+)\)(?:\s+(.*))?$/);
                        const href = item.href || match?.[2];
                        const label = item.label || match?.[1] || item.x;
                        const extra = match?.[3]?.trim();
                        if (!href) {
                          return item.x ? (
                            <li key={`i-${idx}`}>
                              <RichText text={item.x} />
                            </li>
                          ) : null;
                        }
                        return (
                          <li key={`i-${idx}`}>
                            <Link href={href}>
                              {extra ? `${label} ${extra}` : label}
                              <ArrowIcon />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                return null;
              })}
            </section>
          ) : null}
        </article>

        {/* Right Sticky Sidebar */}
        <aside className="v-side" aria-label="Book a consultation">
          <div className="v-card">
            <p className="v-card-k">Speak to an expert</p>
            <h3>
              <RichText
                text={withPhoneLinks(c.cta.title || 'Talk to a registered migration agent')}
                linkClass={CARD_LINK}
                strongClass={CARD_STRONG}
              />
            </h3>
            <p>
              <RichText
                text={withPhoneLinks(
                  c.cta.text ||
                    'Book a consultation or call +61 3 9602 1330. Adelaide office: +61 8 8317 1340.',
                )}
                linkClass={CARD_LINK}
                strongClass={CARD_STRONG}
              />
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
        subject={`Callback Request: ${c.name}`}
        message={`Callback requested from ${c.name} (${c.path}) page.`}
        formSource={formSource}
      />
    </div>
  );
}
