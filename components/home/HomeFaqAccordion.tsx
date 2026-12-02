'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { HomeFaq } from '@/lib/data/homeFaqs';

export default function HomeFaqAccordion({ faqs }: { faqs: HomeFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="hp-faqs">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `home-faq-panel-${idx}`;
        return (
          <div key={`${idx}-${faq.question}`} className="hp-fq">
            <h3>
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span>{faq.question}</span>
                <span className="hp-chv" aria-hidden="true">
                  <ChevronDown className="h-5 w-5" />
                </span>
              </button>
            </h3>
            <div id={panelId} className="hp-ans" hidden={!isOpen}>
              <p>{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
