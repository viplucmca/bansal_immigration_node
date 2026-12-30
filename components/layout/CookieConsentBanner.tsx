import { cookies } from 'next/headers';
import CookieConsentBannerClient from '@/components/layout/CookieConsentBannerClient';
import { BIC_COOKIE_CONSENT_KEY } from '@/lib/site/cookieConsent';

/** Rendered on the server so the banner is in the first HTML response (not after client hydration). */
export default async function CookieConsentBanner() {
  const jar = await cookies();
  const initiallyAccepted = jar.get(BIC_COOKIE_CONSENT_KEY)?.value === 'accepted';

  return <CookieConsentBannerClient initiallyAccepted={initiallyAccepted} />;
}