'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import HomeFaqAccordion from '@/components/home/HomeFaqAccordion';
import { homeContainer, SectionHeader } from '@/components/ui/brand';

type FaqRow = { question: string; answer: string };

export default function HomeFaqSectionClient({ altBg = false }: { altBg?: boolean }) {
  const [faqs, setFaqs] = useState<FaqRow[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/public/home-faqs', { credentials: 'same-origin' });
        if (!res.ok) return;
        const data = (await res.json()) as FaqRow[];
        if (!cancelled) setFaqs(data);
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!faqs?.length) return null;

  return (
    <section className={`hp-sec ${altBg ? 'hp-sec-alt' : ''}`}>
      <div className={homeContainer}>
        <SectionHeader
          preview
          align="center"
          eyebrow="FAQs"
          title="Frequently asked questions"
          lede={
            <>
              Straight answers to the questions we hear most. Still have a question?{' '}
              <Link href="/contact" className="hp-tlink inline">
                Send us an enquiry
              </Link>
              .
            </>
          }
        />
        <HomeFaqAccordion faqs={faqs} />
      </div>
    </section>
  );
}