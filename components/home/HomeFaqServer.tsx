import type { HomeFaq } from '@/lib/data/homeFaqs';

/** Server-rendered FAQs — static expanded blocks (stable on Linux SSR hosts). */
export default function HomeFaqServer({ faqs }: { faqs: HomeFaq[] }) {
  if (!faqs.length) return null;

  return (
    <div className="hp-faqs">
      {faqs.map((faq, idx) => (
        <article key={`faq-${idx}`} className="hp-fq hp-fq-static">
          <h3 className="hp-fq-q">{faq.question}</h3>
          <div className="hp-ans">
            <p>{faq.answer}</p>
          </div>
        </article>
      ))}
    </div>
  );
}