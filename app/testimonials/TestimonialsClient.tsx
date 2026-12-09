'use client';

import { useState } from 'react';

type FilterKey = 'all' | 'skilled' | 'student' | 'partner';

interface ReviewItem {
  id: string;
  cat: '' | 'skilled' | 'student' | 'partner';
  when: string;
  quote: string;
  initials: string;
  name: string;
  visaLabel: string;
}

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All reviews' },
  { key: 'skilled', label: 'Skilled Migration (189/190/491)' },
  { key: 'student', label: 'Student Visas (500)' },
  { key: 'partner', label: 'Partner Visas (820/801)' },
];

const REVIEWS: ReviewItem[] = [
  {
    id: 'rajdeep-kaur',
    cat: 'partner',
    when: '2 weeks ago',
    quote:
      "I would like to thank Agent Bansal from the bottom of my heart for helping us make our dream come true. My husband's visa has finally been granted, and we are extremely happy and grateful for the support and guidance we received throughout the process.",
    initials: 'RK',
    name: 'Rajdeep kaur',
    visaLabel: 'Partner and family visa',
  },
  {
    id: 'rashmeet-kaur',
    cat: 'partner',
    when: 'a week ago',
    quote:
      'I have had the best experience with Bansal Immigration. Ajmeet Sir assisted me with both my TR and partner visa applications. I am truly grateful for the professional, patient and honest guidance at every step.',
    initials: 'RK',
    name: 'Rashmeet kaur',
    visaLabel: 'Temporary Graduate and partner visas',
  },
  {
    id: 'ramandeep-kaur',
    cat: '',
    when: 'a month ago',
    quote:
      'We had a really good experience with Bansal Immigration while working on our visa application. The team was knowledgeable, responsive and made a complex process much clearer for us.',
    initials: 'RK',
    name: 'ramandeep kaur',
    visaLabel: 'Visa application support',
  },
  {
    id: 'ranjita-samyal',
    cat: 'skilled',
    when: '3 months ago',
    quote:
      'We had the privilege of working with Bansal Immigration. I cannot express enough gratitude for the exceptional support we received throughout our PR journey. The team demonstrated extraordinary empathy, understanding our situation in depth and tailoring their advice with precision.',
    initials: 'RS',
    name: 'Ranjita Samyal',
    visaLabel: 'Skilled PR (Subclass 190)',
  },
  {
    id: 'vik-singh',
    cat: 'student',
    when: '6 months ago',
    quote:
      'I am extremely happy and grateful to Bansal Immigration Consultants for helping me successfully get my student visa grant. From start to finish, the team was professional, supportive, and very clear with every step of the process. They handled my application with care, answered all my questions patiently, and guided me with honesty and confidence.',
    initials: 'VS',
    name: 'Vik Singh',
    visaLabel: 'Student Visa (Subclass 500)',
  },
  {
    id: 'shipra-sharma',
    cat: 'skilled',
    when: '3 months ago',
    quote:
      'I have been with Bansal Immigration for almost six years now and I am very happy with the services provided by them. I have achieved what I came to Australia for, with the excellent advice provided through Bansal Immigration. I have found worth for my every penny with them. I followed everything they asked me to and got the results I wanted for myself.',
    initials: 'SS',
    name: 'Shipra Sharma',
    visaLabel: 'General Skilled Migration',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

function StarRow() {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, idx) => (
        <span key={idx} className="i fill" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </span>
      ))}
    </span>
  );
}

export function TestimonialsReviewsClient() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visibleReviews =
    filter === 'all' ? REVIEWS : REVIEWS.filter((r) => r.cat === filter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div className="x-filter" role="group" aria-label="Filter reviews by visa type">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            type="button"
            aria-pressed={filter === opt.key}
            onClick={() => setFilter(opt.key)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="x-resultbar">
        <span aria-live="polite">
          Showing <strong>{visibleReviews.length}</strong> of {REVIEWS.length} reviews
        </span>
        <span>Reviews are a selection. The full list is on Google.</span>
      </div>

      {visibleReviews.length > 0 ? (
        <div className="grid g3">
          {visibleReviews.map((rv) => {
            const isOpen = !!expandedIds[rv.id];
            return (
              <article key={rv.id} className={`card rv${isOpen ? ' open' : ''}`}>
                <div className="top">
                  <StarRow />
                  <span className="when">{rv.when}</span>
                </div>
                <q>{rv.quote}</q>
                <button
                  className="x-more"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleExpand(rv.id)}
                >
                  {isOpen ? 'Show less' : 'Read more'}
                </button>
                <footer>
                  <span className="av">{rv.initials}</span>
                  <div>
                    <strong>{rv.name}</strong>
                    <span>{rv.visaLabel}</span>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="x-empty show">
          No reviews in this group on this page yet. See all reviews on Google.
        </div>
      )}
    </>
  );
}

export function TestimonialsFaqClient({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faqs">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `fa${idx}`;
        return (
          <div key={item.question} className="fq">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span>{item.question}</span>
                <span className="chv">
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </span>
              </button>
            </h3>
            <div className="ans" id={panelId} hidden={!isOpen}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
