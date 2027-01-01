import Link from 'next/link';
import { Inter } from 'next/font/google';
import './migrate-v3.css';
import RichText from '@/components/content/RichText';
import { plainText, type ContentPageData, type ContentSection } from '@/lib/content';
import { renderMigrateV3ArticleHtml } from '@/lib/content/migrateV3Html';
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
  const articleHtml = renderMigrateV3ArticleHtml(c);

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

        <article className="v-art" dangerouslySetInnerHTML={{ __html: articleHtml }} />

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
