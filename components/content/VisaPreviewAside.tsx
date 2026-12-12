import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import type { ContentSection } from '@/lib/content';
import { CONTACT } from '@/lib/nav';

export default function VisaPreviewAside({
  sections,
  showFaqs = false,
}: {
  sections: ContentSection[];
  showFaqs?: boolean;
}) {
  const toc = sections.filter((s) => s.h2 && s.id);

  return (
    <aside className="vp-aside" aria-label="On this page">
      <div className="vp-aside-sticky">
        {toc.length > 0 ? (
          <div className="vp-aside-card">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#5b6b80] mb-3">
              On this page
            </p>
            <ul className="vp-aside-nav">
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

        <div className="vp-aside-card">
          <Link href="/book-an-appointment" className="vp-btn-gold w-full justify-center">
            Book a Consultation
            <ArrowRight className="w-5 h-5" aria-hidden />
          </Link>
          <a
            href={CONTACT.phoneHref}
            className="vp-btn-light w-full justify-center mt-3"
          >
            <Phone className="w-5 h-5" aria-hidden />
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </aside>
  );
}