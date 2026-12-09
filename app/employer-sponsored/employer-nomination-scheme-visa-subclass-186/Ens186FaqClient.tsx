'use client';

import { useState } from 'react';

export interface Ens186FaqItem {
  id: string;
  question: string;
  answer: string;
}

export default function Ens186FaqClient({ items }: { items: Ens186FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="faqs">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div className="fq" key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={item.id}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{item.question}</span>
                <span className="chv">
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </span>
              </button>
            </h3>
            <div className="ans" id={item.id} hidden={!isOpen}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
