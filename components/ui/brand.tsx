import type React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Phone, Calendar } from 'lucide-react';

/**
 * Bansal Immigration design system (server-safe, no state).
 * Brand colours match the live site: navy (brand-900) and button blue (brand-700), defined in app/globals.css.
 * Rules: 8pt spacing, one card style, one primary action colour per background,
 * 48px minimum button height, visible keyboard focus, text contrast AA.
 * Primary buttons are blue with white text. Gold is only used for star ratings.
 */

/* ---------- Class tokens ---------- */
/** Site-wide content column (1200px max + fluid gutters). */
export const container = 'hp-wrap';
export const homeContainer = 'hp-wrap';
/** Cool off-white behind home hero, trust strip, and accreditations. */
export const homeSurfaceBg = 'bg-home-surface';
export const containerNarrow = 'hp-wrap hp-read';
export const sectionY = 'hp-sec';

export const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700';
export const focusRingDark =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300';

export const card =
  'bg-white rounded-2xl border border-[#d9e3f0] shadow-[0_1px_2px_rgba(16,38,64,0.06)] transition-[box-shadow,border-color,transform] duration-200 motion-reduce:transition-none';
export const cardPad = 'p-6 sm:p-7';
export const cardHover =
  'hover:border-[#bfcce0] hover:shadow-[0_12px_28px_-12px_rgba(16,38,64,0.28)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0';

/** Buttons: use on the background named in the suffix. */
export const btnPrimaryDark = `inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-[10px] font-semibold text-[#3a2500] bg-[#f5a623] hover:bg-[#e8961a] shadow-sm transition-colors text-base ${focusRingDark}`;
export const btnPrimaryLight = `inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-[10px] font-semibold text-[#3a2500] bg-[#f5a623] hover:bg-[#e8961a] shadow-sm transition-colors text-base ${focusRing}`;
/** Ghost button that inherits the text colour of its section, so it works on light and dark backgrounds. */
export const btnGhostDark = `inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-[10px] font-semibold text-white border border-white/45 hover:bg-white/10 transition-colors text-base ${focusRingDark}`;
export const btnGhostLight = `inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-[10px] font-semibold text-[#0d2a4b] bg-white border border-[#d9e3f0] hover:border-[#1d5fa6] hover:bg-[#f4f8fd] transition-colors text-base ${focusRing}`;
/** Amber CTA (preview-style visa hero). */
export const btnGold = `inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-[10px] font-semibold text-[#3A2500] bg-[#F5A623] hover:bg-[#E8961A] shadow-sm transition-colors text-base ${focusRing}`;
export const btnGhostOnNavy = `inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-[10px] font-semibold text-white border border-white/55 hover:bg-white hover:text-brand-900 transition-colors text-base ${focusRingDark}`;

/** Inline text link (on light backgrounds). */
export const linkText = `font-bold text-brand-800 hover:text-brand-950 underline underline-offset-4 decoration-brand-600 decoration-2 rounded ${focusRing}`;

/** Form controls (inputs, selects, textareas). */
export const fieldInput = `w-full min-h-12 px-4 py-3 rounded-xl border border-slate-300 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/25 transition`;
export const fieldLabel = 'block text-sm font-semibold text-slate-800 mb-1.5';
export const fieldHint = 'text-xs text-slate-500 mt-1.5 leading-relaxed';

/* ---------- Components ---------- */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = 'left',
  dark = false,
  preview = false,
  as: Tag = 'h2',
}: {
  eyebrow?: string;
  title: string;
  lede?: React.ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  /** Homepage preview: gold eyebrow rules + navy/muted typography. */
  preview?: boolean;
  as?: 'h1' | 'h2' | 'h3';
}) {
  if (preview) {
    return (
      <div className={align === 'center' ? 'hp-shd' : 'hp-shd-left'}>
        {eyebrow ? (
          <p className="hp-eyebrow">{eyebrow}</p>
        ) : align === 'center' ? (
          <div className="hp-rule" aria-hidden="true">
            <span />
          </div>
        ) : null}
        <Tag className="hp-h2">{title}</Tag>
        {lede ? <div className="hp-lede">{lede}</div> : null}
      </div>
    );
  }

  return (
    <div className={`max-w-[720px] ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow ? (
        <p
          className={`text-xs font-bold uppercase tracking-[0.14em] mb-3 ${
            dark ? 'text-[#f5a623]' : 'text-[#1d5fa6]'
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={`text-[28px] sm:text-[32px] font-bold tracking-[-0.01em] leading-[1.25] ${
          dark ? 'text-white' : 'text-[#0d2a4b]'
        }`}
      >
        {title}
      </Tag>
      {lede && (
        <p className={`mt-3 text-[18px] leading-[30px] ${dark ? 'text-[#bccbe0]' : 'text-[#5b6b80]'}`}>
          {lede}
        </p>
      )}
    </div>
  );
}

export function IconTile({ icon: Icon, dark = false }: { icon: React.ElementType; dark?: boolean }) {
  return (
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
        dark ? 'bg-white/10 text-brand-300' : 'bg-brand-50 text-brand-900 border border-brand-100'
      }`}
    >
      <Icon className="w-6 h-6" aria-hidden="true" />
    </div>
  );
}

/**
 * Page hero on navy. Put the breadcrumb ABOVE it (outside).
 * `actions` = buttons, `aside` = optional right column (photo, key facts card).
 * `below` = full-width content under the hero text (e.g. a search box).
 */
export function PageHero({
  badge,
  badgeIcon,
  title,
  intro,
  actions,
  aside,
  below,
  variant = 'navy',
}: {
  badge?: string;
  badgeIcon?: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  below?: React.ReactNode;
  variant?: 'light' | 'navy';
}) {
  const navy = variant === 'navy';
  const centeredNavy = navy && !aside;
  return (
    <section
      className={
        navy
          ? 'relative overflow-hidden bg-[radial-gradient(900px_420px_at_85%_10%,rgba(29,95,166,0.55),transparent_62%),linear-gradient(135deg,#0d2a4b,#12365f)] text-[#bccbe0] border-b border-[#12365f]'
          : 'relative bg-[#f4f8fd] text-[#0d2a4b] border-b border-[#d9e3f0]'
      }
    >
      {navy && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#F5A623]/70 to-transparent"
        />
      )}
      <div className={`${homeContainer} relative ${navy ? 'py-[clamp(4rem,8vw,6rem)]' : 'py-[clamp(3rem,6vw,4rem)]'}`}>
        <div className={aside ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start' : ''}>
          <div className={aside ? 'lg:col-span-7' : centeredNavy ? 'max-w-[820px] mx-auto text-center' : 'max-w-3xl'}>
            {badge && (
              <span
                className={
                  navy
                    ? 'inline-flex items-center gap-2 rounded-full bg-white border border-white px-4 py-2 text-[13px] leading-5 font-semibold uppercase tracking-[0.06em] text-[#0d2a4b] mb-6'
                    : 'inline-flex items-center gap-2 rounded-full border border-[#bfcce0] bg-white px-4 py-1.5 text-sm font-medium text-[#0d2a4b] mb-5'
                }
              >
                {badgeIcon}
                {badge}
              </span>
            )}
            <h1
              className={
                navy
                  ? `text-[32px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.02em] leading-[1.17] text-white ${centeredNavy ? '' : 'max-w-[22ch]'}`
                  : 'mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#0d2a4b]'
              }
            >
              {title}
            </h1>
            {intro && (
              <div
                className={
                  navy
                    ? `mt-6 text-[18px] leading-[30px] text-[#bccbe0] ${centeredNavy ? 'max-w-[56ch] mx-auto' : 'max-w-3xl'}`
                    : 'mt-5 text-lg leading-relaxed text-[#5b6b80] max-w-2xl'
                }
              >
                {intro}
              </div>
            )}
            {actions && (
              <div
                className={`mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 ${
                  centeredNavy ? 'justify-center' : ''
                }`}
              >
                {actions}
              </div>
            )}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
        {below}
      </div>
    </section>
  );
}

/** Closing call to action band on navy. */
export function CtaBand({
  title = 'Ready to talk about your visa?',
  text = 'Tell us where you are now and where you want to be. We will explain your options in plain English.',
  disclaimer = 'Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does not replace personal advice.',
}: {
  title?: string;
  text?: string;
  disclaimer?: string;
}) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24 bg-[#0d2a4b] text-white">
      <div className={`${container} relative text-center`}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight leading-tight text-white">{title}</h2>
          <p className="mt-5 text-lg text-[#bccbe0] leading-relaxed">{text}</p>
          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link href="/book-an-appointment" className={btnPrimaryDark}>
              <Calendar className="w-5 h-5" aria-hidden="true" />
              Book a Consultation
            </Link>
            <a href="tel:+61396021330" className={btnGhostDark}>
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call +61 3 9602 1330
            </a>
          </div>
          {disclaimer && (
            <p className="mt-8 text-xs text-[#9fb1c9] max-w-xl mx-auto leading-relaxed">{disclaimer}</p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Accessible FAQ list using native <details>. Server-safe. */
export function FaqList({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-[12px] border border-[#d9e3f0] bg-white open:border-[#1d5fa6] open:shadow-sm transition-colors"
        >
          <summary
            className={`list-none cursor-pointer min-h-14 py-4 px-5 sm:px-6 flex items-center justify-between gap-4 rounded-[12px] font-semibold text-[#0d2a4b] text-base sm:text-lg leading-snug [&::-webkit-details-marker]:hidden ${focusRing}`}
          >
            <span>{f.q}</span>
            <span className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-[#f4f8fd] text-[#0d2a4b] group-open:bg-[#1d5fa6] group-open:text-white transition-colors">
              <ChevronDown
                className="w-4 h-4 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </span>
          </summary>
          <div className="px-5 sm:px-6 pb-6 text-[#33445c] text-base leading-relaxed">{f.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Simple card link with arrow, used for lists of destinations. */
export function ArrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-800 group-hover:text-brand-950">
      {children}
      <ArrowRight
        className="w-4 h-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </span>
  );
}
