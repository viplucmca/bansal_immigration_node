import { CONTACT } from '@/lib/nav';

export const WHATSAPP_HREF =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || 'https://wa.me/61396021330';

export const BOOKING_CHAT_ENDPOINT =
  process.env.NEXT_PUBLIC_BOOKING_CHAT_ENDPOINT || '/api/chat/booking';

/** Full-site pages opened from the floating contact rail (not tel: / small widgets). */
export const QUICK_CONTACT = {
  phoneHref: CONTACT.phoneHref,
  phoneLabel: CONTACT.phone,
  whatsappHref: WHATSAPP_HREF,
  assistantPageHref: '/assistant',
  contactPageHref: '/contact',
  whatsappPageHref: '/whatsapp',
} as const;

/** Chat suggestion chips that should open a full page instead of inline replies. */
export const CHAT_SUGGESTION_HREFS: Record<string, string> = {
  'Consultation fees': '/book-an-appointment',
  'Our services': '/',
  'Offices and hours': '/contact',
  'Our offices and hours': '/contact',
  'Book an appointment': '/book-an-appointment',
  'Open booking page': '/book-an-appointment',
  'Meet our team': '/team',
  'Call us': '/contact',
};