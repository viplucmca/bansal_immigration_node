'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const RVL = 'data-hp-rvl';
const RVL_IN = 'data-hp-rvl-in';
const SELECTOR =
  '.hp-shd, .hp-shd-left, .hp-card, .hp-chips, .hp-urg, .hp-fq, .hp-rate';

/**
 * Scroll reveal for `.home-preview` (preview HTML `.rvl` / `.in`).
 * Uses data attributes only — never `className` on React-managed nodes (avoids hydration errors).
 */
export default function HomeScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== '/') return;

    let cancelled = false;
    let io: IntersectionObserver | undefined;
    let onScroll: (() => void) | undefined;
    const touched = new Set<HTMLElement>();

    const teardown = () => {
      document.documentElement.classList.remove('hp-js');
      if (onScroll) window.removeEventListener('scroll', onScroll);
      io?.disconnect();
      for (const el of touched) {
        el.removeAttribute(RVL);
        el.removeAttribute(RVL_IN);
        el.style.removeProperty('--hp-rvl-delay');
      }
      touched.clear();
    };

    const timeoutId = window.setTimeout(() => {
      if (cancelled) return;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !('IntersectionObserver' in window)) return;

      const root = document.querySelector('.home-preview');
      if (!root) return;

      const items = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR));
      if (items.length === 0) return;

      document.documentElement.classList.add('hp-js');

      io = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            if (en.isIntersecting) {
              en.target.setAttribute(RVL_IN, '');
              io?.unobserve(en.target);
            }
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
      );

      for (const el of items) {
        touched.add(el);
        const host = el.parentElement?.tagName === 'LI' ? el.parentElement : el;
        const sib = host.parentElement
          ? Array.prototype.indexOf.call(host.parentElement.children, host)
          : 0;

        el.setAttribute(RVL, '');
        el.style.setProperty('--hp-rvl-delay', String(Math.min(sib, 5) * 60));

        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.setAttribute(RVL_IN, '');
        } else {
          io.observe(el);
        }
      }

      onScroll = () => {
        for (const el of items) {
          if (!el.hasAttribute(RVL_IN) && el.getBoundingClientRect().top < window.innerHeight) {
            el.setAttribute(RVL_IN, '');
            io?.unobserve(el);
          }
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      teardown();
    };
  }, [pathname]);

  return null;
}