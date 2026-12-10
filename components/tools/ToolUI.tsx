import React from 'react';

/**
 * Shared presentational pieces for the Tools & Calculators pages.
 * Visual only: these hold no state and no business logic. They reuse the same
 * look as the rest of the site (light hero, navy headings, solid blue buttons,
 * plain white cards) so the tools feel native to the website.
 */

export const toolCard = 'bg-white rounded-2xl border border-[#d9e3f0] shadow-[0_1px_2px_rgba(16,38,64,0.06)]';

export const toolInput =
  'w-full px-4 py-3 min-h-12 rounded-xl border border-[#bfcce0] bg-white text-sm text-[#0d2a4b] placeholder:text-[#66768d] focus:border-[#1d5fa6] focus:outline-none focus:ring-2 focus:ring-[#1d5fa6]/25 transition';

export const toolLabel = 'block text-sm font-semibold text-[#0d2a4b] mb-1.5';

export const toolHint = 'text-xs text-[#5b6b80] mt-1.5 leading-relaxed';

export const toolPrimaryBtn =
  'inline-flex items-center justify-center gap-2 px-6 min-h-12 rounded-[10px] font-semibold text-[#3a2500] bg-[#f5a623] hover:bg-[#e8961a] shadow-sm transition-colors text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d5fa6]';

export const toolSecondaryBtn =
  'inline-flex items-center justify-center gap-2 px-6 min-h-12 rounded-[10px] font-semibold text-[#0d2a4b] bg-white hover:bg-[#f4f8fd] border border-[#d9e3f0] hover:border-[#1d5fa6] transition-colors text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d5fa6]';

export const toolCheckbox =
  'mt-0.5 w-4 h-4 rounded border-[#bfcce0] text-[#1d5fa6] focus:ring-[#1d5fa6] cursor-pointer shrink-0';

/** Page hero: navy, left aligned, badge + heading. Same look as the home page hero. */
export function ToolHero({
  badge,
  badgeIcon,
  title,
  children,
  below,
}: {
  badge: string;
  badgeIcon?: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  /** Extra content under the intro (e.g. a search box). Not clipped, so dropdowns can overflow. */
  below?: React.ReactNode;
}) {
  return (
    <section className="relative bg-gradient-to-br from-[#0d2a4b] via-[#0d2a4b] to-[#12365f] text-[#bccbe0] border-b border-[#12365f]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#F5A623]/70 to-transparent"
      />
      <div className="relative max-w-[1248px] mx-auto px-4 sm:px-6 lg:px-6 py-16 lg:py-20">
        <div className="max-w-3xl">
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white mb-5">
              {badgeIcon}
              {badge}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight leading-[1.15] text-white">
            {title}
          </h1>
          {children && (
            <div className="mt-5 text-lg text-[#bccbe0] leading-[1.65]">{children}</div>
          )}
        </div>
        {below}
      </div>
    </section>
  );
}

/** Numbered section header used inside a form card: number, title, optional live points chip. */
export function StepHeader({
  step,
  title,
  chip,
  chipNote,
  icon,
}: {
  step: number | string;
  title: React.ReactNode;
  chip?: React.ReactNode;
  chipNote?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-8 h-8 rounded-full bg-[#0d2a4b] text-white text-sm font-bold flex items-center justify-center shrink-0">
          {step}
        </span>
        <h2 className="text-base font-bold text-[#0d2a4b] flex items-center gap-2">
          {icon}
          {title}
        </h2>
      </div>
      {chip !== undefined && (
        <div className="text-right shrink-0">
          <span className="inline-block text-xs font-bold text-[#0d2a4b] bg-[#e3edf9] border border-[#bfcce0] px-2.5 py-1 rounded-full whitespace-nowrap">
            {chip}
          </span>
          {chipNote && <span className="block text-[10px] text-slate-400 mt-0.5">{chipNote}</span>}
        </div>
      )}
    </div>
  );
}

/** Header strip for the results / scorecard panel. */
export function ResultHeader({
  label,
  right,
}: {
  label: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-6 py-3.5 bg-[#0d2a4b] text-white rounded-t-2xl">
      <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
      {right}
    </div>
  );
}

/** Label / value row used in score breakdowns. */
export function Row({
  label,
  value,
  strong,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex justify-between items-center gap-3 py-2 border-b border-slate-100 last:border-0 text-sm ${
        strong ? 'font-bold text-slate-900' : 'text-slate-600'
      }`}
    >
      <span>{label}</span>
      <span className="font-bold text-slate-900 tabular-nums">{value}</span>
    </div>
  );
}
