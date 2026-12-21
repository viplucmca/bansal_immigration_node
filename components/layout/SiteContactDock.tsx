'use client';

import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Headset, MessageCircle, PhoneCall, Plus } from 'lucide-react';
import { QUICK_CONTACT } from '@/lib/contact/quickContact';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const HIDE_DOCK_PREFIXES = ['/assistant', '/whatsapp'];

const FORM_FOCUS =
  'input:not([type="hidden"]), textarea, select, [contenteditable="true"]';

export default function SiteContactDock() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [formActive, setFormActive] = useState(false);
  const [dockPosition, setDockPosition] = useState<CSSProperties | undefined>(undefined);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hideDock = HIDE_DOCK_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );

  const syncFormFocus = useCallback(() => {
    if (typeof document === 'undefined') return;
    const el = document.activeElement;
    if (!el || !(el instanceof HTMLElement)) {
      setFormActive(false);
      return;
    }
    setFormActive(Boolean(el.closest(FORM_FOCUS)));
  }, []);

  useEffect(() => {
    document.addEventListener('focusin', syncFormFocus);
    document.addEventListener('focusout', syncFormFocus);
    return () => {
      document.removeEventListener('focusin', syncFormFocus);
      document.removeEventListener('focusout', syncFormFocus);
    };
  }, [syncFormFocus]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  /** On narrow viewports, keep the FAB to the right of / below the home hero form (not on fields). */
  useEffect(() => {
    const heroForm = document.getElementById('hero-lead');
    if (!heroForm) {
      setDockPosition(undefined);
      return;
    }

    const lg = window.matchMedia('(min-width: 1024px)');

    const sync = () => {
      if (lg.matches) {
        setDockPosition(undefined);
        return;
      }
      const rect = heroForm.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!visible) {
        setDockPosition({
          bottom: 'calc(5.25rem + env(safe-area-inset-bottom, 0px))',
          top: 'auto',
        });
        return;
      }
      const gap = 16;
      const belowForm = window.innerHeight - rect.bottom + gap;
      setDockPosition({
        bottom: `calc(${Math.max(belowForm, 0)}px + env(safe-area-inset-bottom, 0px))`,
        top: 'auto',
      });
    };

    sync();
    const obs = new IntersectionObserver(sync, { threshold: [0, 0.1, 0.5, 1] });
    obs.observe(heroForm);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    lg.addEventListener('change', sync);
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      lg.removeEventListener('change', sync);
    };
  }, [pathname]);

  if (!mounted || hideDock) return null;

  const dockClass = [
    'hp-contact-dock',
    open ? 'hp-contact-dock--open' : '',
    formActive ? 'hp-contact-dock--hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const dock = (
    <div className={dockClass} style={dockPosition} aria-label="Quick contact">
      <div className="hp-fab-stack">
        <button
          type="button"
          className="hp-fab hp-fab--toggle hp-fab--ai"
          aria-label={open ? 'Close contact menu' : 'Open contact menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Plus className="h-[22px] w-[22px]" aria-hidden="true" /> : <MessageCircle className="h-[22px] w-[22px]" aria-hidden="true" />}
        </button>
        <Link
          href={QUICK_CONTACT.assistantPageHref}
          className="hp-fab hp-fab--ai"
          aria-label="Open assistant"
          data-analytics-event="assistant_open"
          data-analytics-location="site_contact_rail"
          onClick={() => setOpen(false)}
        >
          <Headset className="h-[22px] w-[22px]" strokeWidth={2.2} aria-hidden="true" />
        </Link>
        <Link
          href={QUICK_CONTACT.contactPageHref}
          className="hp-fab hp-fab--call"
          aria-label={`Contact us — ${QUICK_CONTACT.phoneLabel}`}
          data-analytics-event="contact_page_click"
          data-analytics-location="site_contact_rail"
          onClick={() => setOpen(false)}
        >
          <PhoneCall className="h-[22px] w-[22px]" strokeWidth={2.2} aria-hidden="true" />
        </Link>
        <Link
          href={QUICK_CONTACT.whatsappPageHref}
          className="hp-fab hp-fab--wa"
          aria-label="Message us on WhatsApp"
          data-analytics-event="whatsapp_page_click"
          data-analytics-location="site_contact_rail"
          onClick={() => setOpen(false)}
        >
          <WhatsAppIcon />
        </Link>
      </div>
    </div>
  );

  return createPortal(dock, document.body);
}