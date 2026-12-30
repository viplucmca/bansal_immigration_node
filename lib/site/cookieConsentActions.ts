'use server';

import { cookies } from 'next/headers';
import { BIC_COOKIE_CONSENT_KEY, BIC_COOKIE_CONSENT_MAX_AGE_SEC } from '@/lib/site/cookieConsent';

export async function acceptAnalyticsCookies() {
  const jar = await cookies();
  jar.set(BIC_COOKIE_CONSENT_KEY, 'accepted', {
    maxAge: BIC_COOKIE_CONSENT_MAX_AGE_SEC,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}