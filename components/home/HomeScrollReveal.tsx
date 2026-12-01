'use client';

import { useEffect } from 'react';

/**
 * Mirrors Bansal-Homepage-Preview.html IntersectionObserver scroll reveal (.rvl / .in)
 * strictly inside `.home-preview`.
 */
export default function HomeScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    const root = document.querySelector('.home-preview');
    if (!root) return;

    const items = Array.from(
      root.querySelectorAll<HTMLElement>(
        '.hp-shd, .hp-shd-left, .hp-card, .hp-chips, .hp-urg, .hp-fq, .hp-rate'
      )
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((el) => {
      const host = el.parentElement?.tagName === 'LI' ? el.parentElement : el;
      const sib = host.parentElement
        ? Array.prototype.indexOf.call(host.parentElement.children, host)
        : 0;
      const alreadyVisible = el.getBoundingClientRect().top < window.innerHeight;
      if (alreadyVisible) {
        el.classList.add('hp-rvl', 'in');
      } else {
        el.style.transitionDelay = `${Math.min(sib, 5) * 60}ms`;
        el.classList.add('hp-rvl');
        io.observe(el);
      }
    });

    document.documentElement.classList.add('hp-js');

    const sweep = () => {
      items.forEach((el) => {
        if (!el.classList.contains('in') && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    };

    window.addEventListener('scroll', sweep, { passive: true });

    return () => {
      window.removeEventListener('scroll', sweep);
      io.disconnect();
      document.documentElement.classList.remove('hp-js');
    };
  }, []);

  return null;
}
