'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ABOUT_FAQS } from '@/lib/data/aboutPageContent';

export default function AboutFaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="hp-faqs max-w-3xl mx-auto">
      {ABOUT_FAQS.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `about-faq-panel-${idx}`;
        return (
          <div key={faq.question} className="hp-fq">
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