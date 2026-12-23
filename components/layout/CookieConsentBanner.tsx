import Link from 'next/link';
import { cookies } from 'next/headers';
import CookieConsentAccept from '@/components/layout/CookieConsentAccept';
import { BIC_COOKIE_CONSENT_KEY } from '@/lib/site/cookieConsent';

/** Rendered on the server so the banner is in the first HTML response (not after client hydration). */
export default async function CookieConsentBanner() {
  const jar = await cookies();
  if (jar.get(BIC_COOKIE_CONSENT_KEY)?.value === 'accepted') {
    return null;
  }

  return (
    <div
      id="bic-cookie-consent"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-text"
      aria-live="polite"
      className="bic-cookie-banner fixed bottom-24 left-3 z-40 w-[min(calc(100vw-1.5rem),16.5rem)] rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:bottom-6 sm:left-4 sm:w-[min(calc(100vw-2rem),20rem)] sm:p-4"
    >
      <h2 id="cookie-consent-title" className="sr-only">
        Cookie consent
      </h2>
      <p
        id="cookie-consent-text"
        className="bic-cookie-copy text-xs leading-snug text-slate-700 sm:text-sm sm:leading-relaxed"
      >
        We use analytics cookies. See our{' '}
        <Link href="/cookie-policy" className="font-semibold text-brand-800 underline">
          cookie policy
        </Link>{' '}
        and{' '}
        <Link href="/privacy-policy" className="font-semibold text-brand-800 underline">
          privacy policy
        </Link>
        .
      </p>
      <CookieConsentAccept />
    </div>
  );
}