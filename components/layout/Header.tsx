'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calculator,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Heart,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  MessageSquareQuote,
  Phone,
  Plane,
  PlayCircle,
  Scale,
  Search,
  ShieldCheck,
  Users,
  Building2,
  ClipboardList,
  Landmark,
  X,
} from 'lucide-react';
import { COMPANY, CONTACT, EXTRA_SEARCH_LINKS, TOOLS, VISA_GROUPS, type NavGroup } from '@/lib/nav';
import { homePreviewShellEnabled, previewGoldHeaderCta } from '@/lib/site/homePreviewShell';
import MobileActionBar from '@/components/layout/MobileActionBar';
import type { NavLink } from '@/lib/nav';

type MenuId = 'visa' | 'tools' | 'about';

const VISA_ICONS: Record<string, React.ElementType> = {
  skilled: Briefcase,
  assessment: ClipboardCheck,
  employer: Building2,
  family: Heart,
  study: GraduationCap,
  visitor: Plane,
  appeals: Scale,
  other: LayoutGrid,
};

const VISA_GRID_ORDER = [0, 3, 1, 5, 2, 6, 4, 7];

const ABOUT_LINKS: NavLink[] = COMPANY.filter((l) => l.href !== '/contact');

type Rich = NavLink & { icon: React.ElementType };

const TOOL_ICONS: Record<string, React.ElementType> = {
  '/migrate-to-australia/pr-point-calculator': Calculator,
  '/migrate-to-australia/victorian-points-test': Award,
  '/occupation-finder': Search,
  '/postcode-checker': MapPin,
  '/study-australia/student-visa-financial-calculator': GraduationCap,
  '/south-australia-state-nomination': Landmark,
  '/afp-national-police-check': ShieldCheck,
  '/office-visit-form': ClipboardList,
};
const TOOL_CALCULATORS = [
  '/migrate-to-australia/pr-point-calculator',
  '/migrate-to-australia/victorian-points-test',
  '/occupation-finder',
  '/postcode-checker',
  '/study-australia/student-visa-financial-calculator',
];
const toolsRich = (hrefs: string[]): Rich[] =>
  hrefs.map((h) => {
    const l = TOOLS.find((t) => t.href === h)!;
    return { ...l, icon: TOOL_ICONS[h] ?? FileText };
  });
const TOOLS_CALC = toolsRich(TOOL_CALCULATORS);
const TOOLS_FORMS = toolsRich(TOOLS.map((t) => t.href).filter((h) => !TOOL_CALCULATORS.includes(h)));

const ABOUT_CARDS: Rich[] = [
  { label: 'About us', href: '/about', desc: 'Who we are and how we work', icon: Building2 },
  { label: 'Our team', href: '/team', desc: 'Meet our registered migration agents', icon: Users },
  { label: 'Client reviews', href: '/testimonials', desc: 'What clients say about working with us', icon: MessageSquareQuote },
  { label: 'Success stories', href: '/success-stories', desc: 'Video stories from our clients', icon: PlayCircle },
  { label: 'Blogs and guides', href: '/blogs', desc: 'Migration news and how-to guides', icon: BookOpen },
  { label: 'Contact us', href: '/contact', desc: 'Call, email or visit our offices', icon: Mail },
];

const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700';
const focusDark =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300';

const logoImg = (
  <Image
    src="/img/logo/logo_transparent.avif"
    alt="Bansal Immigration Consultants"
    width={196}
    height={70}
    sizes="(max-width: 640px) 196px, 220px"
    priority
    fetchPriority="high"
    className="h-10 sm:h-11 w-auto object-contain"
  />
);

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + '/');
}

/** Flat, de-duplicated list of every page in the nav data for search. */
function buildSearchIndex() {
  const seen = new Set<string>();
  const out: { label: string; href: string; ctx: string }[] = [];
  const add = (l: NavLink, ctx: string) => {
    if (seen.has(l.href)) return;
    seen.add(l.href);
    out.push({ label: l.label, href: l.href, ctx });
  };
  VISA_GROUPS.forEach((g) => {
    add(g.hub, g.label);
    g.columns.forEach((c) => c.links.forEach((l) => add(l, g.label)));
  });
  TOOLS.forEach((l) => add(l, 'Tools'));
  COMPANY.forEach((l) => add(l, 'Company'));
  EXTRA_SEARCH_LINKS.forEach((l) => add({ label: l.label, href: l.href }, l.ctx));
  return out;
}

/** Drop hub URLs duplicated in the link columns (M4). */
function columnsWithoutHubDuplicates(group: NavGroup) {
  return group.columns.map((c) => ({
    ...c,
    links: c.links.filter((l) => l.href !== group.hub.href),
  }));
}

function SearchBox({
  onNavigate,
  onQueryChange,
  autoFocus,
  className = '',
}: {
  onNavigate: () => void;
  onQueryChange?: (searching: boolean) => void;
  autoFocus?: boolean;
  className?: string;
}) {
  const [q, setQ] = useState('');
  const index = useMemo(buildSearchIndex, []);
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index
      .filter((r) => {
        const hay = `${r.label} ${r.ctx} ${r.href}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 8);
  }, [q, index]);

  useEffect(() => {
    onQueryChange?.(q.trim().length > 0);
  }, [q, onQueryChange]);

  return (
    <div className={className}>
      <label htmlFor={autoFocus ? 'site-search-desktop' : 'site-search-mobile'} className="sr-only">
        Search visas, tools and pages
      </label>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="w-5 h-5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        />
        <input
          id={autoFocus ? 'site-search-desktop' : 'site-search-mobile'}
          type="search"
          value={q}
          autoFocus={autoFocus}
          autoComplete="off"
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search visas, tools and pages"
          className="w-full min-h-12 pl-11 pr-4 rounded-xl border border-slate-300 bg-white text-base text-slate-900 placeholder:text-slate-500 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/25"
        />
      </div>
      {q.trim() && (
        <ul className="mt-2 max-h-72 overflow-y-auto" aria-live="polite">
          {results.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                onClick={onNavigate}
                className={`flex flex-col min-h-12 justify-center px-3 py-2 rounded-lg hover:bg-brand-50 ${focus}`}
              >
                <span className="text-sm font-semibold text-slate-900">{r.label}</span>
                <span className="text-xs text-slate-600">{r.ctx}</span>
              </Link>
            </li>
          ))}
          {!results.length && (
            <li className="px-3 py-3 text-sm text-slate-600">
              No pages match.{' '}
              <Link
                href={`/occupation-finder?q=${encodeURIComponent(q.trim())}`}
                onClick={onNavigate}
                className={`font-semibold text-brand-800 underline underline-offset-4 ${focus}`}
              >
                Search occupations
              </Link>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [activeGroup, setActiveGroup] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [mobileSearching, setMobileSearching] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAll = useCallback(() => {
    clearCloseTimer();
    setOpenMenu(null);
    setActiveGroup(null);
    setSearchOpen(false);
    setMobileOpen(false);
    setMobileSection(null);
    setMobileSearching(false);
  }, [clearCloseTimer]);

  const openHoverMenu = useCallback(
    (id: MenuId) => {
      clearCloseTimer();
      setSearchOpen(false);
      setOpenMenu((prev) => {
        if (prev !== id) {
          setActiveGroup(null);
        }
        return id;
      });
    },
    [clearCloseTimer],
  );

  const scheduleCloseMenu = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
      setActiveGroup(null);
    }, 150);
  }, [clearCloseTimer]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  // Close everything on route change.
  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  // Escape + outside click.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const hadMenu = openMenu !== null || searchOpen;
      setOpenMenu(null);
      setActiveGroup(null);
      setSearchOpen(false);
      setMobileOpen(false);
      if (hadMenu) {
        const el = headerRef.current?.querySelector<HTMLElement>('[aria-expanded="true"]');
        el?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setActiveGroup(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [openMenu, searchOpen]);

  // Drawer: lock scroll, focus, trap focus, restore focus.
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    const trigger = hamburgerRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const f = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [mobileOpen]);

  // Close drawer if resized to desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const h = () => mq.matches && setMobileOpen(false);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  const onMenuTriggerClick = (id: MenuId) => {
    setSearchOpen(false);
    setActiveGroup(null);
    setOpenMenu((m) => (m === id ? null : id));
  };

  const visaActive = VISA_GROUPS.some(
    (g) =>
      isActive(pathname, g.hub.href) ||
      g.columns.some((c) => c.links.some((l) => isActive(pathname, l.href))),
  );
  const toolsActive = TOOLS.some((l) => isActive(pathname, l.href));
  const aboutActive = ABOUT_LINKS.some((l) => isActive(pathname, l.href));

  const shellEnabled = homePreviewShellEnabled(pathname);
  const goldHeaderCta = previewGoldHeaderCta(pathname);
  const menuWrap = shellEnabled ? 'hp-mega-wrap' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

  const triggerCls = (active: boolean, open: boolean) =>
    shellEnabled
      ? 'hp-nav-link'
      : `inline-flex items-center gap-1 min-h-12 px-3 rounded-lg text-[15px] font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none ${focus} ${
          active || open ? 'text-brand-900 bg-brand-50' : 'text-slate-800 hover:text-brand-900 hover:bg-slate-50'
        }`;

  const headerCtaCls = goldHeaderCta
    ? 'hp-header-book-cta hp-btn-primary'
    : `hp-header-book-cta hidden lg:inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm whitespace-nowrap shadow-sm transition-colors motion-reduce:transition-none ${focus}`;

  /** M6: ArrowDown from a top-level menu button opens it and moves focus into the panel. */
  const onMenuTriggerKeyDown = (e: React.KeyboardEvent, id: MenuId) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    setSearchOpen(false);
    if (openMenu !== id) {
      setOpenMenu(id);
    }
    requestAnimationFrame(() => {
      const panel = document.getElementById(`menu-${id}`);
      panel?.querySelector<HTMLElement>('a[href], button:not([disabled])')?.focus();
    });
  };

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-3 focus:rounded-lg focus:bg-brand-700 focus:text-white focus:font-bold"
      >
        Skip to main content
      </a>
      <div className={`sticky top-0 z-50 ${shellEnabled || goldHeaderCta ? 'hp-shell' : ''}`}>
        <header
          ref={headerRef}
          className={shellEnabled ? 'hp-hdr relative z-10' : 'border-b border-slate-200 bg-white shadow-xs'}
        >
        <div className={shellEnabled ? 'hp-wrap' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
          <div className={`flex min-w-0 items-center justify-between gap-2 sm:gap-6 ${shellEnabled ? 'py-3' : 'h-[64px]'}`}>
            <Link href="/" className={`shrink-0 rounded-lg ${focus}`} aria-label="Bansal Immigration Consultants home">
              {shellEnabled ? (
                <Image
                  src="/img/logo/logo_transparent.avif"
                  alt="Bansal Immigration Consultants"
                  width={205}
                  height={73}
                  sizes="(max-width: 800px) 145px, 205px"
                  priority
                  fetchPriority="high"
                  className="w-[145px] sm:w-[205px] h-auto object-contain"
                />
              ) : (
                logoImg
              )}
            </Link>

            <nav
              className={`hidden lg:flex items-center flex-1 justify-center min-w-0 ${shellEnabled ? 'gap-[26px]' : 'gap-1'}`}
              aria-label="Primary"
            >
              <Link
                href="/"
                aria-current={pathname === '/' ? 'page' : undefined}
                data-active={shellEnabled && pathname === '/' ? 'true' : undefined}
                className={triggerCls(pathname === '/', false)}
              >
                Home
              </Link>
              <div
                onMouseEnter={() => openHoverMenu('visa')}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'visa'}
                  aria-controls="menu-visa"
                  aria-haspopup="true"
                  data-active={shellEnabled && visaActive ? 'true' : undefined}
                  data-open={shellEnabled && openMenu === 'visa' ? 'true' : undefined}
                  onClick={() => onMenuTriggerClick('visa')}
                  onKeyDown={(e) => onMenuTriggerKeyDown(e, 'visa')}
                  className={triggerCls(visaActive, openMenu === 'visa')}
                >
                  Visa Services
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 transition-transform motion-reduce:transition-none ${openMenu === 'visa' ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              <div
                className="relative"
                onMouseEnter={() => openHoverMenu('tools')}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'tools'}
                  aria-controls="menu-tools"
                  aria-haspopup="true"
                  data-active={shellEnabled && toolsActive ? 'true' : undefined}
                  data-open={shellEnabled && openMenu === 'tools' ? 'true' : undefined}
                  onClick={() => onMenuTriggerClick('tools')}
                  onKeyDown={(e) => onMenuTriggerKeyDown(e, 'tools')}
                  className={triggerCls(toolsActive, openMenu === 'tools')}
                >
                  Tools
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 transition-transform motion-reduce:transition-none ${openMenu === 'tools' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openMenu === 'tools' && (
                  <div
                    id="menu-tools"
                    role="region"
                    aria-label="Tools and calculators"
                    onMouseEnter={() => openHoverMenu('tools')}
                    className="absolute left-0 top-full mt-2.5 w-[290px] bg-white rounded-xl border border-[#D9E3F0] p-2 shadow-[0_20px_48px_-16px_rgba(13,42,75,0.24)] z-50"
                  >
                    {TOOLS.map((l) => {
                      const Icon = TOOL_ICONS[l.href] ?? FileText;
                      return (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={closeAll}
                          aria-current={isActive(pathname, l.href) ? 'page' : undefined}
                          className={`group flex items-center gap-2.5 px-3 py-2 rounded-lg text-[14px] font-semibold transition-colors ${focus} ${
                            isActive(pathname, l.href)
                              ? 'bg-[#E3EDF9] text-[#0D2A4B]'
                              : 'text-[#33445C] hover:bg-[#F4F8FD] hover:text-[#1D5FA6]'
                          }`}
                        >
                          <Icon
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 ${
                              isActive(pathname, l.href)
                                ? 'text-[#1D5FA6]'
                                : 'text-[#5B6B80] group-hover:text-[#1D5FA6]'
                            }`}
                          />
                          <span>{l.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <div
                className="relative"
                onMouseEnter={() => openHoverMenu('about')}
                onMouseLeave={scheduleCloseMenu}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'about'}
                  aria-controls="menu-about"
                  aria-haspopup="true"
                  data-active={shellEnabled && aboutActive ? 'true' : undefined}
                  data-open={shellEnabled && openMenu === 'about' ? 'true' : undefined}
                  onClick={() => onMenuTriggerClick('about')}
                  onKeyDown={(e) => onMenuTriggerKeyDown(e, 'about')}
                  className={triggerCls(aboutActive, openMenu === 'about')}
                >
                  About
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 transition-transform motion-reduce:transition-none ${openMenu === 'about' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openMenu === 'about' && (
                  <div
                    id="menu-about"
                    role="region"
                    aria-label="About Bansal Immigration"
                    onMouseEnter={() => openHoverMenu('about')}
                    className="absolute left-0 top-full mt-2.5 w-[235px] bg-white rounded-xl border border-[#D9E3F0] p-2 shadow-[0_20px_48px_-16px_rgba(13,42,75,0.24)] z-50"
                  >
                    {ABOUT_LINKS.map((l) => {
                      const Icon = ABOUT_CARDS.find((c) => c.href === l.href)?.icon ?? Building2;
                      return (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={closeAll}
                          aria-current={isActive(pathname, l.href) ? 'page' : undefined}
                          className={`group flex items-center gap-2.5 px-3 py-2 rounded-lg text-[14px] font-semibold transition-colors ${focus} ${
                            isActive(pathname, l.href)
                              ? 'bg-[#E3EDF9] text-[#0D2A4B]'
                              : 'text-[#33445C] hover:bg-[#F4F8FD] hover:text-[#1D5FA6]'
                          }`}
                        >
                          <Icon
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 ${
                              isActive(pathname, l.href)
                                ? 'text-[#1D5FA6]'
                                : 'text-[#5B6B80] group-hover:text-[#1D5FA6]'
                            }`}
                          />
                          <span>{l.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                aria-current={isActive(pathname, '/contact') ? 'page' : undefined}
                data-active={shellEnabled && isActive(pathname, '/contact') ? 'true' : undefined}
                className={triggerCls(isActive(pathname, '/contact'), false)}
              >
                Contact
              </Link>
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0">
              <Link href="/book-an-appointment" className={headerCtaCls}>
                Book a Consultation
                {goldHeaderCta ? <ArrowRight aria-hidden="true" className="hp-go w-4 h-4" /> : null}
              </Link>
              <button
                ref={hamburgerRef}
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-drawer"
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden inline-flex shrink-0 items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-lg border border-slate-200 bg-white shadow-sm ${
                  shellEnabled ? 'text-[var(--hp-navy)] hover:bg-[var(--hp-off)]' : 'text-brand-900 hover:bg-slate-50'
                } ${focus}`}
              >
                <Menu aria-hidden="true" className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {openMenu === 'visa' && (
          <div
            id="menu-visa"
            role="region"
            aria-label="Visa services"
            className="absolute inset-x-0 top-full z-40 hidden lg:block pointer-events-none"
          >
            <div className={`mx-auto px-6 ${activeGroup === null ? 'max-w-[600px]' : 'max-w-[1100px]'}`}>
              <div
                onMouseEnter={() => openHoverMenu('visa')}
                onMouseLeave={scheduleCloseMenu}
                className="pointer-events-auto bg-white rounded-b-2xl border border-t-0 border-[#D9E3F0] shadow-[0_20px_48px_-16px_rgba(13,42,75,0.22)] p-4 lg:p-5 max-h-[75vh] overflow-y-auto"
              >
                {activeGroup === null ? (
                  <>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                      {VISA_GRID_ORDER.map((idx) => {
                        const g = VISA_GROUPS[idx];
                        if (!g) return null;
                        const Icon = VISA_ICONS[g.id] ?? LayoutGrid;
                        return (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setActiveGroup(idx)}
                            onMouseEnter={() => setActiveGroup(idx)}
                            className={`group flex items-center justify-between gap-4 px-3.5 py-3 rounded-xl text-left cursor-pointer transition-colors hover:bg-[#F4F8FD] ${focus}`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Icon aria-hidden="true" className="w-[18px] h-[18px] shrink-0 text-[#33445C] group-hover:text-[#1D5FA6]" />
                              <span className="text-[15px] font-semibold text-[#0D2A4B] group-hover:text-[#1D5FA6] truncate">
                                {g.label}
                              </span>
                            </span>
                            <ChevronRight aria-hidden="true" className="w-4 h-4 shrink-0 text-[#5B6B80] group-hover:text-[#1D5FA6]" />
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#D9E3F0] text-center">
                      <Link
                        href="/migrate-to-australia"
                        onClick={closeAll}
                        className={`inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#0D2A4B] hover:text-[#1D5FA6] ${focus} rounded px-2 py-1`}
                      >
                        Explore All Visa Services
                        <ArrowRight aria-hidden="true" className="w-4 h-4" />
                      </Link>
                    </div>
                  </>
                ) : (() => {
                  const group = VISA_GROUPS[activeGroup] ?? VISA_GROUPS[0];
                  const groupCols = columnsWithoutHubDuplicates(group);
                  return (
                    <div className="flex gap-5">
                      <div className="w-[230px] shrink-0 border-r border-[#D9E3F0] pr-4 flex flex-col justify-between">
                        <div className="space-y-0.5">
                          {VISA_GROUPS.map((g, idx) => {
                            const Icon = VISA_ICONS[g.id] ?? LayoutGrid;
                            const isCurrent = idx === activeGroup;
                            return (
                              <button
                                key={g.id}
                                type="button"
                                onClick={() => setActiveGroup(idx)}
                                onMouseEnter={() => setActiveGroup(idx)}
                                className={`group w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left cursor-pointer transition-colors ${focus} ${
                                  isCurrent
                                    ? 'bg-[#E3EDF9] text-[#0D2A4B]'
                                    : 'text-[#33445C] hover:bg-[#F4F8FD] hover:text-[#1D5FA6]'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <Icon
                                    aria-hidden="true"
                                    className={`w-4 h-4 shrink-0 ${
                                      isCurrent ? 'text-[#1D5FA6]' : 'text-[#5B6B80] group-hover:text-[#1D5FA6]'
                                    }`}
                                  />
                                  <span className="text-[13.5px] font-semibold truncate">{g.label}</span>
                                </span>
                                <ChevronRight
                                  aria-hidden="true"
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isCurrent ? 'text-[#1D5FA6]' : 'text-[#5B6B80] group-hover:text-[#1D5FA6]'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-3 pt-3 border-t border-[#D9E3F0]">
                          <Link
                            href="/migrate-to-australia"
                            onClick={closeAll}
                            className={`inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D2A4B] hover:text-[#1D5FA6] ${focus} rounded px-2 py-1`}
                          >
                            Explore All Visa Services
                            <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-4 pb-3.5 mb-5 border-b border-[#D9E3F0]">
                          <button
                            type="button"
                            onClick={() => setActiveGroup(null)}
                            className={`inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5B6B80] hover:text-[#0D2A4B] cursor-pointer rounded px-2 py-1 -ml-2 ${focus}`}
                          >
                            <ArrowLeft aria-hidden="true" className="w-4 h-4" />
                            All Visa Services
                          </button>
                          <Link
                            href={group.hub.href}
                            onClick={closeAll}
                            className={`inline-flex items-center gap-1.5 text-[15px] font-bold text-[#0D2A4B] hover:text-[#1D5FA6] rounded ${focus}`}
                          >
                            {group.label}
                            <ArrowRight aria-hidden="true" className="w-4 h-4 text-[#1D5FA6]" />
                          </Link>
                        </div>
                        <div
                          className="grid gap-x-8 gap-y-5"
                          style={{
                            gridTemplateColumns: `repeat(${Math.min(groupCols.length, 4)}, minmax(0, 1fr))`,
                          }}
                        >
                        {groupCols.map((col) => (
                          <div key={col.heading}>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B80] mb-2">
                              {col.heading}
                            </p>
                            <ul className="space-y-0.5">
                              {col.links.map((l) => (
                                <li key={l.href}>
                                  <Link
                                    href={l.href}
                                    onClick={closeAll}
                                    aria-current={pathname === l.href ? 'page' : undefined}
                                    className={`block px-2 -mx-2 py-1.5 rounded-lg text-[13.5px] font-semibold leading-snug transition-colors ${focus} ${
                                      pathname === l.href
                                        ? 'bg-[#E3EDF9] text-[#0D2A4B]'
                                        : 'text-[#33445C] hover:bg-[#F4F8FD] hover:text-[#1D5FA6]'
                                    }`}
                                  >
                                    {l.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {searchOpen && (
        <div
          id="menu-search"
          role="search"
          aria-label="Search site"
          className="absolute inset-x-0 top-full z-40 hidden lg:block"
        >
          <div className={menuWrap}>
            <div className="bg-white rounded-b-2xl border border-t-0 border-slate-200 shadow-2xl p-4 sm:p-6">
              <SearchBox autoFocus onNavigate={closeAll} />
            </div>
          </div>
        </div>
        )}
      </header>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="lg:hidden fixed inset-0 z-[60] bg-white flex flex-col"
        >
          <div className="flex items-center justify-between h-[72px] px-4 sm:px-6 border-b border-slate-200 shrink-0">
            <Link href="/" onClick={closeAll} className={`rounded-lg ${focus}`} aria-label="Bansal Immigration Consultants home">
              {logoImg}
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className={`inline-flex items-center justify-center w-12 h-12 rounded-lg text-brand-900 hover:bg-slate-50 ${focus}`}
            >
              <X aria-hidden="true" className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4">
            <SearchBox
              onNavigate={closeAll}
              onQueryChange={setMobileSearching}
              className="mb-4"
            />

            <div
              className={`divide-y divide-slate-200 border-y border-slate-200 ${mobileSearching ? 'hidden' : ''}`}
            >
              <Link
                href="/"
                onClick={closeAll}
                aria-current={pathname === '/' ? 'page' : undefined}
                className={`flex items-center min-h-12 rounded-lg px-3 py-2 text-base font-bold text-brand-950 ${focus} ${pathname === '/' ? 'bg-brand-50 text-brand-900' : ''}`}
              >
                Home
              </Link>
              <div>
                <p className="px-1 pt-4 pb-1 text-xs font-bold uppercase tracking-wider text-slate-600">Visa services</p>
                {VISA_GROUPS.map((g) => {
                  const open = mobileSection === g.id;
                  return (
                    <div key={g.id}>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`m-${g.id}`}
                        onClick={() => setMobileSection(open ? null : g.id)}
                        className={`w-full flex items-center justify-between gap-3 min-h-12 px-1 py-2 text-left text-base font-semibold text-slate-900 ${focus}`}
                      >
                        {g.label}
                        <ChevronDown aria-hidden="true" className={`w-5 h-5 shrink-0 text-brand-800 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
                      </button>
                      <div id={`m-${g.id}`} hidden={!open} className="pb-3 pl-3 border-l-2 border-brand-700 ml-1">
                        <Link
                          href={g.hub.href}
                          onClick={closeAll}
                          className={`flex items-center justify-between min-h-12 px-3 rounded-lg bg-brand-50 text-sm font-bold text-brand-900 ${focus}`}
                        >
                          {g.hub.label}
                          <ArrowRight aria-hidden="true" className="w-4 h-4" />
                        </Link>
                        {columnsWithoutHubDuplicates(g).map((c) => (
                          <div key={c.heading} className="mt-3">
                            <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-600">{c.heading}</p>
                            <ul>
                              {c.links.map((l) => (
                                <li key={l.href}>
                                  <Link
                                    href={l.href}
                                    onClick={closeAll}
                                    aria-current={pathname === l.href ? 'page' : undefined}
                                    className={`flex flex-col justify-center min-h-12 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50 ${focus} ${pathname === l.href ? 'bg-brand-50 font-bold' : ''}`}
                                  >
                                    {l.label}
                                    {l.desc && <span className="text-xs text-slate-600 font-normal">{l.desc}</span>}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {[
                { id: 'tools', label: 'Tools', links: TOOLS },
                { id: 'about', label: 'About', links: ABOUT_LINKS },
              ].map((s) => {
                const open = mobileSection === s.id;
                return (
                  <div key={s.id}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`m-${s.id}`}
                      onClick={() => setMobileSection(open ? null : s.id)}
                      className={`w-full flex items-center justify-between gap-3 min-h-12 px-1 py-2 text-left text-base font-bold text-brand-950 ${focus}`}
                    >
                      {s.label}
                      <ChevronDown aria-hidden="true" className={`w-5 h-5 shrink-0 text-brand-800 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <ul id={`m-${s.id}`} hidden={!open} className="pb-3 pl-3 border-l-2 border-brand-700 ml-1">
                      {s.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={closeAll}
                            aria-current={pathname === l.href ? 'page' : undefined}
                            className={`flex flex-col justify-center min-h-12 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50 ${focus} ${pathname === l.href ? 'bg-brand-50 font-bold' : ''}`}
                          >
                            {l.label}
                            {l.desc && <span className="text-xs text-slate-600 font-normal">{l.desc}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              <Link
                href="/contact"
                onClick={closeAll}
                className={`flex items-center min-h-12 px-1 py-2 text-base font-bold text-brand-950 ${focus}`}
              >
                Contact
              </Link>
            </div>
          </div>

          <div
            className={`shrink-0 border-t border-slate-200 bg-white px-4 sm:px-6 py-4 grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 pb-[max(1rem,env(safe-area-inset-bottom))] ${
              shellEnabled || goldHeaderCta ? 'hp-shell' : ''
            }`}
          >
            <a
              href={CONTACT.phoneHref}
              className={
                shellEnabled
                  ? `inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-[10px] border-[1.5px] border-[var(--hp-line-strong)] text-[var(--hp-navy)] font-semibold text-base hover:bg-[var(--hp-navy)] hover:text-white transition-colors ${focus}`
                  : `inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl border border-slate-300 text-brand-900 font-bold text-base hover:bg-brand-50 ${focus}`
              }
            >
              <Phone aria-hidden="true" className="w-5 h-5" />
              Call us
            </a>
            <Link
              href="/book-an-appointment"
              onClick={closeAll}
              className={
                goldHeaderCta
                  ? 'hp-btn-primary !px-4 !text-base'
                  : `inline-flex items-center justify-center min-h-12 px-4 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-base ${focus}`
              }
            >
              Book a Consultation
              {goldHeaderCta ? <ArrowRight aria-hidden="true" className="hp-go w-4 h-4" /> : null}
            </Link>
          </div>
        </div>
      )}
      <MobileActionBar />
    </>
  );
}
