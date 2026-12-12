import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RichText from '@/components/content/RichText';
import type { ContentSection } from '@/lib/content';
import type { KeyFactRow } from '@/lib/content/keyFacts';

const VP_LINK = 'vp-link font-semibold text-[#1d5fa6] underline decoration-[#1d5fa6]/50';

export default function VisaPreviewAside({
  sections,
  showFaqs = false,
  keyFacts = [],
  keyFactsId,
}: {
  sections: ContentSection[];
  showFaqs?: boolean;
  keyFacts?: KeyFactRow[];
  keyFactsId?: string;
}) {
  const toc = sections.filter((s) => s.h2 && s.id);

  return (
    <aside className="vp-aside" aria-label="Page summary">
      <div className="vp-aside-sticky">
        {keyFacts.length > 0 ? (
          <div id={keyFactsId} className="vp-aside-card vp-glance">
            <h3>Quick facts</h3>
            <dl>
              {keyFacts.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <RichText text={row.value} linkClass={VP_LINK} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="vp-qf-cta">
              <p>Not sure if you qualify?</p>
              <Link href="/book-an-appointment" className="vp-btn-gold">
                Book a Consultation
                <ArrowRight className="w-5 h-5" aria-hidden />
              </Link>
            </div>
          </div>
        ) : (
          <div className="vp-aside-card">
            <Link href="/book-an-appointment" className="vp-btn-gold w-full justify-center">
              Book a Consultation
              <ArrowRight className="w-5 h-5" aria-hidden />
            </Link>
          </div>
        )}

        {toc.length > 0 ? (
          <div className="vp-aside-card">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#5b6b80] mb-3">
              On this page
            </p>
            <ul className="vp-aside-nav">
              {keyFactsId ? (
                <li>
                  <a href={`#${keyFactsId}`}>Key facts</a>
                </li>
              ) : null}
              {toc.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.h2}</a>
                </li>
              ))}
              {showFaqs ? (
                <li>
                  <a href="#faqs">FAQs</a>
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>
    </aside>
  );
}