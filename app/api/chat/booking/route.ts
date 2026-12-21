import { NextResponse } from 'next/server';
import { CONTACT } from '@/lib/nav';

type ChatMessage = { role: string; content: string };
type ChatDraft = Record<string, unknown>;

function replyFor(text: string): { reply: string; suggestions: string[] } {
  const t = text.toLowerCase();

  if (/fee|cost|price|150|consult/.test(t)) {
    return {
      reply:
        'A free 10-minute initial assessment is available for clients already in Australia. Longer 30-minute consultations are $150 incl GST. The price for your appointment type is shown when you book online.',
      suggestions: ['Book an appointment', 'Our offices and hours', 'Our services'],
    };
  }

  if (/office|melbourne|adelaide|hour|open|address|where/.test(t)) {
    return {
      reply: `We have offices in Melbourne (${CONTACT.offices[0].address}) and Adelaide (${CONTACT.offices[1].address}). ${CONTACT.hours} (Australian time).`,
      suggestions: ['Book an appointment', 'Consultation fees', 'Call us'],
    };
  }

  if (/^book an appointment$/i.test(text) || /^open booking page$/i.test(text)) {
    return {
      reply: 'Use the button below to open secure online booking — in person, by phone or by video.',
      suggestions: ['Consultation fees', 'Our services'],
    };
  }

  if (/book|appointment|consultation|schedule/.test(t)) {
    return {
      reply:
        'You can book a consultation online in about two minutes — in person, by phone or by video. I can send you to the booking page when you are ready.',
      suggestions: ['Open booking page', 'Consultation fees', 'Our services'],
    };
  }

  if (/service|visa|skilled|partner|student|employer/.test(t)) {
    return {
      reply:
        'We help with skilled migration, partner and family visas, student visas, employer-sponsored visas, appeals and citizenship. Browse visa services on the site or book a consultation for advice on your situation.',
      suggestions: ['Book an appointment', 'Consultation fees', 'Meet our team'],
    };
  }

  if (/call|phone|speak/.test(t)) {
    return {
      reply: `You can call us on ${CONTACT.phone} during ${CONTACT.hours}.`,
      suggestions: ['Book an appointment', 'Our offices and hours', 'Our services'],
    };
  }

  return {
    reply:
      'I can help with consultation fees, our visa services, office locations and booking an appointment. This chat does not provide personal migration advice.',
    suggestions: ['Consultation fees', 'Our services', 'Offices and hours', 'Book an appointment'],
  };
}

export async function POST(request: Request) {
  let body: { text?: string; draft?: ChatDraft; messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ reply: 'Please send a short message and try again.' }, { status: 400 });
  }

  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!text) {
    return NextResponse.json({ reply: 'Type a question or pick a suggestion below.' }, { status: 400 });
  }

  const draft: ChatDraft = typeof body.draft === 'object' && body.draft ? { ...body.draft } : {};
  const { reply, suggestions } = replyFor(text);

  let checkoutUrl: string | undefined;
  let thankYouUrl: string | undefined;

  if (/^open booking page$/i.test(text) || /^book an appointment$/i.test(text)) {
    checkoutUrl = '/book-an-appointment';
  }

  return NextResponse.json({
    reply,
    suggestions,
    draft,
    checkoutUrl,
    thankYouUrl,
  });
}