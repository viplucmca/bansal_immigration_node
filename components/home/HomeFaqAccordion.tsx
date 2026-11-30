'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { HomeFaq } from '@/lib/data/homeFaqs';

export default function HomeFaqAccordion({ faqs }: { faqs: HomeFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `home-faq-panel-${idx}`;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <h3>
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="flex w-full min-h-14 items-center justify-between gap-4 rounded-xl px-5 py-4 text-left sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="text-base font-bold leading-snug text-brand-950 sm:text-lg">
                  {faq.question}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? 'bg-brand-800 text-white' : 'bg-brand-50 text-brand-800'
                  }`}
                >
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            {isOpen ? (
              <div
                id={panelId}
                className="px-5 pb-5 text-base leading-relaxed text-slate-600 sm:px-6 sm:pb-6"
              >
                <p>{faq.answer}</p>
              </div>
            ) : (
              <div id={panelId} hidden>
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
