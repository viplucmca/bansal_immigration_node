'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { btnPrimaryLight, focusRing } from '@/components/ui/brand';
import { acceptAnalyticsCookies } from '@/lib/site/cookieConsentActions';
import {
  hasAnalyticsConsentCookie,
  setAnalyticsConsentCookie,
} from '@/lib/site/cookieConsent';

type Props = {
  initiallyAccepted: boolean;
};

export default function CookieConsentBannerClient({ initiallyAccepted }: Props) {
  const router = useRouter();
  const [hidden, setHidden] = useState(initiallyAccepted);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (hasAnalyticsConsentCookie()) {
      setHidden(true);
    }
  }, []);

  if (hidden) {
    return null;
  }

  const accept = () => {
    if (pending) return;
    setPending(true);
    setAnalyticsConsentCookie();
    setHidden(true);
    void acceptAnalyticsCookies()
      .catch(() => {
        /* Client cookie already set; banner should stay dismissed. */
      })
      .finally(() => {
        setPending(false);
        router.refresh();
      });
  };

  return (
    <div
      id="bic-cookie-consent"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-text"
      aria-live="polite"
      className="bic-cookie-banner fixed bottom-24 left-3 z-[100] w-[min(calc(100vw-1.5rem),16.5rem)] rounded-xl border border-slate-200 bg-white p-3 shadow-lg sm:bottom-6 sm:left-4 sm:w-[min(calc(100vw-2rem),20rem)] sm:p-4"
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
      <button
        type="button"
        disabled={pending}
        className={`${btnPrimaryLight} mt-3 w-full cursor-pointer !min-h-9 text-xs disabled:cursor-not-allowed sm:text-sm sm:!min-h-10 ${focusRing}`}
        onClick={accept}
      >
        Accept analytics cookies
      </button>
    </div>
  );
}