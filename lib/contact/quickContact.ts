import { CONTACT } from '@/lib/nav';

export const WHATSAPP_HREF =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || 'https://wa.me/61396021330';

export const BOOKING_CHAT_ENDPOINT =
  process.env.NEXT_PUBLIC_BOOKING_CHAT_ENDPOINT || '/api/chat/booking';

export const QUICK_CONTACT = {
  phoneHref: CONTACT.phoneHref,
  phoneLabel: CONTACT.phone,
  whatsappHref: WHATSAPP_HREF,
} as const;