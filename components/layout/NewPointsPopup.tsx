'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

const KEY = 'bic_new_points_popup';
const CALCULATOR = '/migrate-to-australia/pr-point-calculator';

export default function NewPointsPopup() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const onHome = pathname === '/';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!onHome) {
      setShow(false);
      return;
    }
    if (sessionStorage.getItem(KEY)) return;

    let opened = false;
    const reveal = () => {
      if (opened) return;
      opened = true;
      setShow(true);
    };
    const onScroll = () => {
      if (window.scrollY > 64) reveal();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const afterLoad = () => {
      window.setTimeout(reveal, 12_000);
    };
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', afterLoad);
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
      className="fixed z-50 inset-x-3 sm:inset-x-auto sm:left-5 bottom-[5.75rem] lg:bottom-5 sm:w-[min(100vw-2rem,18rem)] rounded-xl border border-[#d9e3f0] bg-white p-3 shadow-[0_8px_24px_rgba(13,42,75,0.12)]"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d5fa6]"
        aria-label="Close new points popup"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
      <p id="new-points-popup-title" className="pr-8 text-sm font-bold text-[#0d2a4b]">
        New points system
      </p>
      <p id="new-points-popup-text" className="mt-1 pr-6 text-sm text-slate-700 leading-relaxed">
        Calculate new points as per new system today.
      </p>
      <Link
        href={`${CALCULATOR}#calculator`}
        onClick={rememberDismissed}
        className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-[10px] bg-[#f5a623] px-4 text-sm font-semibold text-[#3a2500] hover:bg-[#e8961a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d5fa6]"
      >
        Calculate now
      </Link>
    </div>
  );
}
