'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Calendar, Phone } from 'lucide-react';
import { CONTACT } from '@/lib/nav';
import { homePreviewShellEnabled } from '@/lib/site/homePreviewShell';
import { isOnlineBookingPaused } from '@/lib/appointment/bookingPause';

export default function StickyMobileBar() {
  const pathname = usePathname();
  const shellEnabled = homePreviewShellEnabled(pathname);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const form = document.getElementById('hero-lead');
    if (!form) {
      setCovered(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setCovered(entry.isIntersecting), { threshold: 0 });
    observer.observe(form);
    return () => observer.disconnect();
  }, [pathname]);

  const bookingPaused = isOnlineBookingPaused();
  const homeCallback = pathname === '/' || bookingPaused;
  const primaryHref = homeCallback ? (pathname === '/' ? '#hero-lead' : '/#hero-lead') : '/book-an-appointment';
  const primaryLabel = homeCallback ? 'Request a call back' : 'Book consultation';

  if (shellEnabled) {
    return (
      <div
        className={`hp-shell fixed inset-x-0 bottom-0 z-40 border-t border-[#d9e3f0] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(16,38,64,0.12)] transition-transform motion-reduce:transition-none lg:hidden ${
          covered ? 'translate-y-full' : ''
        }`}
      >
        <div className="flex gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
          <Link
            href={primaryHref}
            className="inline-flex min-h-11 sm:min-h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-[#f5a623] px-3 sm:px-4 text-[13px] sm:text-sm font-semibold text-[#3a2500] shadow-sm transition-colors hover:bg-[#e8961a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d2a4b]"
          >
            <span className="truncate">{primaryLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex min-h-11 sm:min-h-12 w-[4.25rem] sm:w-auto shrink-0 items-center justify-center gap-1.5 rounded-[10px] border-[1.5px] border-[#bfcce0] bg-white px-3 sm:px-4 text-[13px] sm:text-sm font-semibold text-[#0d2a4b] transition-colors hover:bg-[#0d2a4b] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d2a4b]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only sm:inline">Call</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 pb-[env(safe-area-inset-bottom)] transition-transform motion-reduce:transition-none lg:hidden ${
        covered ? 'translate-y-full' : ''
      }`}
    >
      <div className="grid grid-cols-2 gap-2 p-2">
        <Link
          href={primaryHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-700 px-3 text-sm font-bold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          {homeCallback ? 'Request a call back' : 'Book a Consultation'}
        </Link>
        <a
          href={CONTACT.phoneHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold text-brand-900 hover:border-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call
        </a>
      </div>
    </div>
  );
}
