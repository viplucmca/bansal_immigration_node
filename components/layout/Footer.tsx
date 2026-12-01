'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight, Mail, Phone, Clock, ShieldCheck, ChevronDown } from 'lucide-react';
import { COMPANY, CONTACT, LEGAL, TOOLS, VISA_GROUPS } from '@/lib/nav';
import type { NavLink } from '@/lib/nav';
import { SOCIAL_ICONS } from '@/components/layout/socialIcons';
import { previewFooterEnabled } from '@/lib/site/homePreviewShell';

const MARNS = ['2418466', '2418571', '2418481', '2619683', '2619533', '2619664'];
const OMARA = 'https://portal.mara.gov.au/search-the-register-of-migration-agents/';
const CODE_OF_CONDUCT =
  'https://www.legislation.gov.au/F2021L01856/2026-04-01/2026-04-01/text/original/pdf';

const SOCIALS = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1HLkRjHfdu/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/bansalimmigrationconsultants?igsh=ZmZxNzA1ZW03OTRw' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/bansal-immigration-consultants/?viewAsMember=true' },
  { id: 'x', label: 'X', href: 'https://x.com/Bansalimmi' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com/@bansalimmigrationconsultants?si=HDryW37a5lffs4Qj' },
  { id: 'pinterest', label: 'Pinterest', href: 'https://pin.it/3G66spsLH' },
  { id: 'threads', label: 'Threads', href: 'https://www.threads.com/@bansalimmigrationconsultants?hl=en' },
];

const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700';
const focusHomeDark =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623]';
const linkCls = `inline-flex items-center min-h-8 py-1 text-sm text-slate-700 hover:text-brand-950 underline-offset-4 decoration-brand-600 decoration-2 hover:underline rounded transition-colors motion-reduce:transition-none ${focus}`;
const homeLinkCls = `inline-flex items-center min-h-8 py-1 text-sm text-[var(--hp-on-dark)] hover:text-[var(--hp-gold)] rounded transition-colors motion-reduce:transition-none ${focusHomeDark}`;
const headingCls = 'text-xs font-bold uppercase tracking-[0.14em] text-brand-900 mb-3';
const homeHeadingCls = 'text-base font-semibold text-white mb-4';

function Column({
  title,
  links,
  isPreviewFooter = false,
}: {
  title: string;
  links: NavLink[];
  isPreviewFooter?: boolean;
}) {
  return (
    <nav aria-label={title}>
      <p className={isPreviewFooter ? homeHeadingCls : headingCls}>{title}</p>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={isPreviewFooter ? homeLinkCls : linkCls}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const isPreviewFooter = previewFooterEnabled(pathname);
  const [iasHtml, setIasHtml] = useState<{ href: string; src: string } | null>(null);
  // Visa list: open on larger screens, folded on phones (open by default so it works without JavaScript).
  const [wide, setWide] = useState(true);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // ICEF IAS accreditation badge (same account as the live site). Nothing is shown unless it loads.
  useEffect(() => {
    let cancelled = false;
    fetch('https://api2.icef.com/public/account/certificate/7064')
      .then((r) => r.json())
      .then((data) => {
        const rec = data?.records?.[0];
        if (cancelled || !rec?.CDN_link_to_IAS_logo__c) return;
        setIasHtml({
          href: `https://www.icef.com/agency/${rec.Master_Account__c}`,
          src: rec.CDN_link_to_IAS_logo__c,
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (pathname.startsWith('/admin')) return null;

  const activeLink = isPreviewFooter ? homeLinkCls : linkCls;
  const activeHeading = isPreviewFooter ? homeHeadingCls : headingCls;
  const activeFocus = isPreviewFooter ? focusHomeDark : focus;
  const dividerBorder = isPreviewFooter ? 'border-white/15' : 'border-slate-300';

  return (
    <footer
      className={
        isPreviewFooter
          ? 'hp-shell hp-ft text-sm leading-[22px]'
          : 'bg-slate-100 text-slate-700 border-t-4 border-brand-700'
      }
    >
      <div className={isPreviewFooter ? 'hp-wrap pt-16 pb-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8'}>
        {/* Brand, contact and registration */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b ${dividerBorder}`}>
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Bansal Immigration Consultants home"
              className={isPreviewFooter ? `hp-ft-logo ${activeFocus}` : `inline-block rounded-lg ${activeFocus}`}
            >
              <Image
                src="/img/logo/logo_transparent.png"
                alt="Bansal Immigration Consultants"
                width={220}
                height={80}
                className={isPreviewFooter ? 'h-14 w-auto object-contain' : 'h-12 w-auto object-contain'}
              />
            </Link>
            <p
              className={
                isPreviewFooter
                  ? 'mt-5 text-sm leading-[22px] text-[var(--hp-on-dark)] max-w-sm'
                  : 'mt-5 text-sm leading-relaxed text-slate-700 max-w-sm'
              }
            >
              Registered migration agents helping individuals, families and employers with Australian visas.
              Offices in Melbourne and Adelaide.
            </p>
            <Link
              href="/book-an-appointment"
              className={
                isPreviewFooter
                  ? 'mt-6 hp-btn-primary hp-ft-btn'
                  : `mt-5 inline-flex items-center justify-center min-h-12 px-6 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition-colors motion-reduce:transition-none ${focus}`
              }
            >
              Book a Consultation
              {isPreviewFooter && <ArrowRight aria-hidden="true" className="hp-go w-4 h-4" />}
            </Link>
          </div>

          <div className="lg:col-span-4">
            <p className={activeHeading}>Contact us</p>
            <ul className="space-y-1.5">
              <li>
                <a href={CONTACT.phoneHref} className={`${activeLink} gap-2.5 font-semibold`}>
                  <Phone
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 ${isPreviewFooter ? 'text-[var(--hp-gold)]' : 'text-brand-800'}`}
                  />
                  Melbourne {CONTACT.phone}
                </a>
              </li>
              {CONTACT.offices
                .filter((o) => o.phone)
                .map((o) => (
                  <li key={o.name}>
                    <a href={o.phoneHref} className={`${activeLink} gap-2.5 font-semibold`}>
                      <Phone
                        aria-hidden="true"
                        className={`w-4 h-4 shrink-0 ${isPreviewFooter ? 'text-[var(--hp-gold)]' : 'text-brand-800'}`}
                      />
                      Adelaide {o.phone}
                    </a>
                  </li>
                ))}
              <li>
                <a href={`mailto:${CONTACT.email}`} className={`${activeLink} gap-2.5 font-semibold break-all`}>
                  <Mail
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 ${isPreviewFooter ? 'text-[var(--hp-gold)]' : 'text-brand-800'}`}
                  />
                  {CONTACT.email}
                </a>
              </li>
              <li
                className={`flex items-start gap-2.5 pt-1 text-sm ${
                  isPreviewFooter ? 'text-[var(--hp-on-dark)]' : 'text-slate-700'
                }`}
              >
                <Clock
                  aria-hidden="true"
                  className={`w-4 h-4 mt-0.5 shrink-0 ${isPreviewFooter ? 'text-[var(--hp-gold)]' : 'text-brand-800'}`}
                />
                {CONTACT.hours}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className={activeHeading}>Registered migration agents</p>
            <p
              className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                isPreviewFooter ? 'text-[var(--hp-on-dark)]' : 'text-slate-700'
              }`}
            >
              <ShieldCheck
                aria-hidden="true"
                className={`w-4 h-4 mt-0.5 shrink-0 ${isPreviewFooter ? 'text-[var(--hp-gold)]' : 'text-brand-800'}`}
              />
              MARN {MARNS.join(', ')}
            </p>
            <a
              href={OMARA}
              target="_blank"
              rel="noopener noreferrer"
              className={`${activeLink} mt-1 font-semibold underline underline-offset-4 ${
                isPreviewFooter ? 'text-white decoration-[var(--hp-gold)]' : ''
              }`}
            >
              Check the OMARA register
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {iasHtml && (
              <a
                href={iasHtml.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 block w-fit rounded-lg ${activeFocus} ${isPreviewFooter ? 'bg-white p-2' : ''}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={iasHtml.src} alt="ICEF IAS Accredited" width={120} height={40} loading="lazy" decoding="async" style={{ width: 120, height: 'auto' }} />
              </a>
            )}
          </div>
        </div>

        {/* Full visa catalogue */}
        <div className={`py-12 border-b ${dividerBorder}`}>
          <p className={isPreviewFooter ? 'text-xl font-bold text-white' : 'text-xl font-extrabold text-brand-950'}>
            All visa services
          </p>
          <p className={isPreviewFooter ? 'mt-1 text-sm text-[var(--hp-on-dark)]' : 'mt-1 text-sm text-slate-600'}>
            Every visa and service we help with, by category.
          </p>
          <div className="mt-8 sm:columns-2 lg:columns-4 gap-x-8 space-y-3 sm:space-y-0">
            {VISA_GROUPS.map((g) => {
              const isOpen = wide || !!openGroups[g.id];
              return (
                <section
                  key={g.id}
                  aria-labelledby={`f-${g.id}`}
                  className={
                    isPreviewFooter
                      ? 'break-inside-avoid sm:mb-10 rounded-xl border border-white/15 bg-white/5 sm:border-0 sm:bg-transparent'
                      : 'break-inside-avoid sm:mb-10 rounded-xl border border-slate-300 bg-white sm:border-0 sm:bg-transparent'
                  }
                >
                  <div className="flex items-center justify-between gap-2 px-4 py-1 sm:p-0">
                    <p id={`f-${g.id}`} className="sm:mb-2">
                      <Link
                        href={g.hub.href}
                        className={
                          isPreviewFooter
                            ? `inline-flex items-center min-h-11 sm:min-h-0 text-sm font-bold text-white hover:text-[var(--hp-gold)] underline underline-offset-4 decoration-[var(--hp-gold)]/70 decoration-2 rounded ${activeFocus}`
                            : `inline-flex items-center min-h-11 sm:min-h-0 text-sm font-bold text-brand-900 underline underline-offset-4 decoration-brand-600 decoration-2 hover:text-brand-950 rounded ${focus}`
                        }
                      >
                        {g.label}
                      </Link>
                    </p>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`f-panel-${g.id}`}
                      aria-label={`${isOpen ? 'Hide' : 'Show'} ${g.label} links`}
                      onClick={() => setOpenGroups((o) => ({ ...o, [g.id]: !o[g.id] }))}
                      className={`sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg ${
                        isPreviewFooter ? 'text-white' : 'text-brand-900'
                      } ${activeFocus}`}
                    >
                      <ChevronDown aria-hidden="true" className={`w-5 h-5 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  <div id={`f-panel-${g.id}`} hidden={!isOpen} className="px-4 pb-4 sm:p-0">
                    {g.columns.map((c, ci) => (
                      <div
                        key={c.heading}
                        className={`mt-2 sm:mt-4 pt-4 ${
                          ci === 0 && g.columns.length === 1 ? 'sm:pt-0 pt-0' : `border-t ${dividerBorder}`
                        }`}
                      >
                        <p
                          className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1.5 ${
                            isPreviewFooter ? 'text-white/90' : 'text-brand-800'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              isPreviewFooter ? 'bg-[var(--hp-gold)]' : 'bg-brand-600'
                            }`}
                          />
                          {c.heading}
                        </p>
                        <ul>
                          {c.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className={activeLink}>
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {/* Tools, company, registration */}
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-10 py-12 border-b ${dividerBorder}`}>
          <Column title="Tools and forms" links={TOOLS} isPreviewFooter={isPreviewFooter} />
          <Column title="Company" links={COMPANY} isPreviewFooter={isPreviewFooter} />
          <nav aria-label="Standards and guides">
            <p className={activeHeading}>Standards and guides</p>
            <ul>
              <li>
                <a href={CODE_OF_CONDUCT} target="_blank" rel="noopener noreferrer" className={activeLink}>
                  Code of Conduct<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href="/consumer_guide_english.pdf" target="_blank" rel="noopener noreferrer" className={activeLink}>
                  Consumer Guide<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* ABN and social */}
        <div className={`flex flex-col lg:flex-row items-center justify-between gap-5 py-6 border-b ${dividerBorder}`}>
          <p className={`text-sm text-center lg:text-left ${isPreviewFooter ? 'text-[var(--hp-on-dark)]' : 'text-slate-700'}`}>
            ABN: 70 958 120 428 | The Trustee for EASYVISA TRUST
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2" aria-label="Follow us">
            {SOCIALS.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel={s.id === 'threads' ? 'noopener noreferrer nofollow' : 'noopener noreferrer'}
                  aria-label={`${s.label} (opens in a new tab)`}
                  className={
                    isPreviewFooter
                      ? `inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[var(--hp-gold)] hover:text-[var(--hp-gold-text)] transition-colors motion-reduce:transition-none ${activeFocus}`
                      : `inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand-900 text-white hover:bg-brand-700 hover:text-white transition-colors motion-reduce:transition-none ${focus}`
                  }
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-[18px] h-[18px]">
                    {SOCIAL_ICONS[s.id]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className={`text-sm text-center lg:text-left ${isPreviewFooter ? 'text-[var(--hp-on-dark)]' : 'text-slate-700'}`}>
            &copy; {new Date().getFullYear()} Bansal Immigration. All rights reserved. | MARN Registered Migration Agents
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={activeLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p
          className={`mt-4 text-xs text-center lg:text-left max-w-3xl ${
            isPreviewFooter ? 'text-[var(--hp-on-dark)]/85' : 'text-slate-600'
          }`}
        >
          Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does not replace personal advice.
        </p>
      </div>
    </footer>
  );
}
