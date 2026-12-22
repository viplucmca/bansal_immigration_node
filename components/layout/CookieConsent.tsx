'use client';

import Link from 'next/link';
import { btnPrimaryLight, focusRing } from '@/components/ui/brand';
import { BIC_COOKIE_CONSENT_KEY } from '@/lib/site/cookieConsent';

export default function CookieConsent() {
  const dismiss = () => {
    try {
      localStorage.setItem(BIC_COOKIE_CONSENT_KEY, 'accepted');
    } catch {
      /* ignore */
    }
    document.documentElement.classList.add('bic-cookie-dismissed');
  };

  return (
    <div
      id="bic-cookie-consent"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-text"
      aria-live="polite"
      className="fixed bottom-24 left-4 right-auto z-50 w-[min(100vw-2rem,22rem)] rounded-2xl border border-slate-200 bg-white p-5 shadow-xl md:bottom-6"
    >
      <h2 id="cookie-consent-title" className="sr-only">
        Cookie consent
      </h2>
      <p id="cookie-consent-text" className="text-sm text-slate-700 leading-relaxed">
        We use cookies for analytics to improve our website. See our{' '}
        <Link href="/cookie-policy" className="font-semibold text-brand-800 underline">
          cookie policy
        </Link>{' '}
        and{' '}
        <Link href="/privacy-policy" className="font-semibold text-brand-800 underline">
          privacy policy
        </Link>
        .
      </p>
      <button
        type="button"
        className={`${btnPrimaryLight} mt-4 w-full !min-h-10 text-sm ${focusRing}`}
        onClick={dismiss}
      >
        Accept analytics cookies
      </button>
    </div>
  );
}