'use client';

import { useState } from 'react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasProcessingGuideLink?: boolean;
}

const FAQS: FaqItem[] = [
  {
    id: 'sf0',
    question: 'What is the Skills in Demand visa (482)?',
    answer:
      "It's a temporary visa that lets an approved Australian employer sponsor a skilled worker when they can't find a suitably skilled Australian for the role. You can stay for up to 4 years (5 for Hong Kong passport holders).",
  },
  {
    id: 'sf1',
    question: 'How much does the 482 visa cost?',
    answer:
      'From AUD $4,015 for the main applicant from 1 July 2026. Additional applicants aged 18 or over pay the same, and children under 18 pay AUD $1,005 each. Employers also pay a Skilling Australians Fund levy.',
  },
  {
    id: 'sf2',
    question: 'What is the salary threshold for the 482 visa?',
    answer:
      "For nominations lodged from 1 July 2026 to 30 June 2027, it's $79,423 for the Core Skills stream and $146,576 for the Specialist Skills stream. Your salary must also meet the market rate for the role.",
  },
  {
    id: 'sf3',
    question: 'Can I apply for a 482 visa without a sponsor?',
    answer: 'No. An approved sponsor must nominate you before you can apply.',
  },
  {
    id: 'sf4',
    question: 'Can I get PR from a 482 visa?',
    answer:
      'Possibly. Many Core Skills stream holders move to permanent residency through the subclass 186 TRT stream after two years of full-time work with their sponsor, if they meet age, English and other requirements.',
  },
  {
    id: 'sf5',
    question: 'Can I change employers on a 482 visa?',
    answer:
      'Generally yes, but your new employer must be an approved sponsor and lodge a new nomination for you. Speak to a migration agent before you resign or switch roles.',
  },
  {
    id: 'sf6',
    question: 'Can my family come with me?',
    answer:
      'Yes. Eligible family members can apply with you or join you later as Subsequent Entrants.',
  },
  {
    id: 'sf7',
    question: 'How long does a 482 visa take?',
    answer: '',
    hasProcessingGuideLink: true,
  },
];

export function Sid482FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faqs">
      {FAQS.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div className="fq" key={faq.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={faq.id}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{faq.question}</span>
                <span className="chv">
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </span>
              </button>
            </h3>
            <div className="ans" id={faq.id} hidden={!isOpen}>
              {faq.hasProcessingGuideLink ? (
                <>
                  It depends on your stream, your occupation and where you are when you apply. Check
                  the Department&apos;s{' '}
                  <a
                    className="tlink"
                    href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    processing time guide
                  </a>
                  , or ask us for an estimate.
                </>
              ) : (
                faq.answer
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
