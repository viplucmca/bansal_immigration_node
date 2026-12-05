'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import RichText from '@/components/content/RichText';
import { plainText } from '@/lib/content';

export function PreviewFaqs({
  faqs,
  linkClass,
}: {
  faqs: { q: string; a: string }[];
  linkClass: string;
}) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (index: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="vp-faqs">
      {faqs.map((f, i) => {
        const expanded = open.has(i);
        const panelId = `vp-faq-panel-${i}`;
        return (
          <div key={f.q} className="vp-fq">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span>{plainText(f.q)}</span>
                <span className="vp-fq-chv" aria-hidden>
                  <ChevronDown className="w-5 h-5" strokeWidth={2} />
                </span>
              </button>
            </h3>
            <div className="vp-faq-a" id={panelId} hidden={!expanded}>
              <RichText text={f.a} linkClass={linkClass} />
            </div>
          </div>
        );
      })}
    </div>
  );
}