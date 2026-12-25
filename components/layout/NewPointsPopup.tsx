'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

const KEY = 'bic_new_points_popup';
const CALCULATOR = '/migrate-to-australia/pr-point-calculator';

/** Show only after load + scroll (or long idle), so the popup is not LCP on mobile. */
export default function NewPointsPopup() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const onHome = pathname === '/';

  useEffect(() => {
    if (typeof window === 'undefined' || !onHome) return;
    if (sessionStorage.getItem(KEY)) return;

    let revealed = false;
    const reveal = () => {
      if (revealed || sessionStorage.getItem(KEY)) return;
      revealed = true;
      setShow(true);
    };

    const onScroll = () => {
      if (window.scrollY >= 120) {
        reveal();
        window.removeEventListener('scroll', onScroll, { capture: true });
      }
    };

    const afterLoad = () => {
      window.addEventListener('scroll', onScroll, { passive: true, capture: true });
      window.setTimeout(reveal, 12_000);
    };

    if (document.readyState === 'complete') {
      window.setTimeout(afterLoad, 800);
    } else {
      window.addEventListener('load', () => window.setTimeout(afterLoad, 800), { once: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, [onHome]);

  if (!show || !onHome) return null;

  const dismiss = () => {
    sessionStorage.setItem(KEY, 'dismissed');
    setShow(false);
  };

  const rememberDismissed = () => {
    sessionStorage.setItem(KEY, 'dismissed');
    window.setTimeout(() => setShow(false), 150);
  };

  return (
    <div
      role="dialog"
      aria-labelledby="new-points-popup-title"
      aria-describedby="new-points-popup-text"
      className="fixed z-50 inset-x-2 bottom-[4.85rem] sm:inset-x-auto sm:left-5 sm:bottom-6 sm:w-[min(100vw-1.5rem,20rem)] rounded-xl border border-[#d9e3f0] bg-white/98 backdrop-blur-sm px-3 py-2.5 sm:p-4 shadow-[0_8px_24px_rgba(13,42,75,0.14)] sm:shadow-[0_16px_40px_rgba(13,42,75,0.18)] sm:rounded-2xl flex flex-wrap sm:block items-center gap-2 sm:gap-0 max-w-[calc(100vw-1rem)]"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d5fa6]"
        aria-label="Close new points popup"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
      <p
        id="new-points-popup-title"
        className="pr-7 sm:pr-8 text-xs sm:text-sm font-bold text-[#0d2a4b] flex-1 min-w-[8rem] sm:block"
      >
        New points system
      </p>
      <p
        id="new-points-popup-text"
        className="hidden sm:block mt-1 pr-6 text-sm text-slate-700 leading-relaxed"
      >
        Calculate new points as per new system today.
      </p>
      <Link
        href={`${CALCULATOR}#calculator`}
        onClick={rememberDismissed}
        className="shrink-0 inline-flex min-h-9 sm:min-h-11 sm:mt-3 sm:w-full items-center justify-center rounded-[10px] bg-[#f5a623] px-3 sm:px-4 text-xs sm:text-sm font-semibold text-[#3a2500] hover:bg-[#e8961a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d5fa6]"
      >
        Calculate
      </Link>
    </div>
  );
}