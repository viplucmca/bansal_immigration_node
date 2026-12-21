/** Shared homepage FAQs — kept in sync with DB seed and FAQPage schema. */
export type HomeFaq = { question: string; answer: string };

export const HOME_FAQ_FALLBACK: HomeFaq[] = [
  {
    question: 'Are your migration agents registered?',
    answer:
      'Yes. Our agents are registered with the Office of the Migration Agents Registration Authority (OMARA). Each agent’s MARN is shown on their profile, so you can check it on the official register before you book.',
  },
  {
    question: 'How much does a consultation cost?',
    answer:
      'A free 10-minute initial assessment is available for clients already in Australia. Longer 30-minute appointments are $150 incl GST. The price for your appointment type is shown when you book. If you later ask us to act for you, we agree the work and fees in writing first.',
  },
  {
    question: 'What happens at the first consultation?',
    answer:
      'We listen to your situation, explain the visa options that may fit, and tell you what evidence and steps are involved. You decide whether to go ahead. There is no obligation to sign anything on the day.',
  },
  {
    question: 'Can you guarantee my visa?',
    answer:
      'No. Only the Department of Home Affairs decides visa applications, and no agent can guarantee a result. We tell you honestly whether a pathway is realistic before you spend money on a course, a skills assessment or an application.',
  },
  {
    question: 'Do I need a migration agent?',
    answer:
      'You can apply yourself, but visa rules are detailed and small mistakes can cause delays or refusals. An agent helps you choose the right visa, prepare the right evidence and respond if the Department asks for more.',
  },
  {
    question: 'Can I meet you if I am overseas?',
    answer:
      'Yes. We offer phone and video appointments, and clients apply from many countries. Please check the Australian time zone (AEST or ACST) before you confirm a booking.',
  },
  {
    question: 'How long does a visa take?',
    answer:
      'It depends on the visa and the Department’s current workload. The Department of Home Affairs publishes its latest processing times on its website. We can explain what they mean for your case and what could slow it down.',
  },
  {
    question: 'I was refused a visa. What can I do?',
    answer:
      'You may have review rights with strict deadlines. Find the date in your decision letter and call us as soon as you can, with the letter in hand. An enquiry does not extend a deadline, so do not wait.',
  },
  {
    question: 'Which visa is best for permanent residency?',
    answer:
      'It depends on your occupation, age, English, experience and the state options open to you. Try our PR Points Calculator for a first estimate, then book a consultation so an agent can confirm what applies to you.',
  },
  {
    question: 'Which office should I choose, Melbourne or Adelaide?',
    answer:
      'Choose the office that is easiest for you to reach. If you are elsewhere in Australia or overseas, book a phone or video appointment instead.',
  },
  {
    question: 'Do your agents speak Hindi or Punjabi?',
    answer:
      'Yes. Our team speaks English, Hindi and Punjabi, and some of us speak Gujarati. Each agent’s profile lists their languages, so you can book with the right person.',
  },
  {
    question: 'What should I bring to my appointment?',
    answer:
      'Bring your passport, your current visa details, any recent decision letters, and your qualifications and work history if you have them. If you cannot find something, book anyway and we will tell you what to gather.',
  },
];

/** Shared list for accordion + FAQPage schema (handoff item G). */
export const FAQS = HOME_FAQ_FALLBACK;