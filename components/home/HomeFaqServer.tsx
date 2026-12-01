import { ChevronDown } from 'lucide-react';
import type { HomeFaq } from '@/lib/data/homeFaqs';

/** Server-rendered FAQs (preview `.hp-fq`) — avoids client RSC issues on some Node/linux hosts. */
export default function HomeFaqServer({ faqs }: { faqs: HomeFaq[] }) {
  if (!faqs.length) return null;

  return (
    <div className="hp-faqs">
      {faqs.map((faq, idx) => (
        <details key={`${idx}-${faq.question.slice(0, 40)}`} className="hp-fq" open={idx === 0}>
          <summary>
            <span>{faq.question}</span>
            <span className="hp-chv" aria-hidden="true">
              <ChevronDown className="h-5 w-5" />
            </span>
          </summary>
          <div className="hp-ans">
            <p>{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}