'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface Visa189FaqItem {
  q: string;
  a: string;
}

export default function Visa189FaqAccordion({ faqs }: { faqs: Visa189FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="faqs">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `visa189-faq-${idx}`;
        return (
          <div key={faq.q} className="fq">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
              >
                <span>{faq.q}</span>
                <span className="chv" aria-hidden="true">
                  <ChevronDown className="h-5 w-5" />
                </span>
              </button>
            </h3>
            <div className="ans" id={panelId} hidden={!isOpen}>
              {faq.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
