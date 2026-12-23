'use server';

import { cookies } from 'next/headers';
import { BIC_COOKIE_CONSENT_KEY } from '@/lib/site/cookieConsent';

export async function acceptAnalyticsCookies() {
  const jar = await cookies();
  jar.set(BIC_COOKIE_CONSENT_KEY, 'accepted', {
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}