'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface Student500FaqItem {
  question: string;
  answer: string;
}

export function Student500FaqAccordion({ items }: { items: Student500FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faqs">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const answerId = `sf${idx}`;
        return (
          <div key={item.question} className="fq">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span>{item.question}</span>
                <span className="chv">
                  <span className="i s20" aria-hidden="true">
                    <ChevronDown strokeWidth={1.75} />
                  </span>
                </span>
              </button>
            </h3>
            <div className="ans" id={answerId} hidden={!isOpen}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
