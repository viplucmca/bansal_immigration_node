'use client';

import { useEffect } from 'react';
import { elementFromHashHref } from '@/lib/dom/elementFromHashHref';

export function MigrateV3Tracker() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.migrate-v3 .v-toc a'));
    const secs = links.map((a) => {
      const href = a.getAttribute('href');
      return href ? elementFromHashHref(href) : null;
    });
    const bar = document.getElementById('v-progress');
    const art = document.querySelector<HTMLElement>('.migrate-v3 .v-art');
    const toc = document.querySelector<HTMLDetailsElement>('.migrate-v3 .v-toc details');

    let mobileInitialized = false;

    function fit() {
      if (!toc) return;
      if (window.innerWidth <= 760) {
        if (!mobileInitialized) {
          toc.open = false;
          mobileInitialized = true;
        }
      } else {
        toc.open = true;
        mobileInitialized = false;
      }
    }

    function upd() {
      let cur = 0;
      secs.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top < window.innerHeight * 0.35) {
          cur = i;
        }
      });
      links.forEach((a, i) => {
        a.classList.toggle('on', i === cur);
      });
      if (bar && art) {
        const r = art.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / r.height));
        bar.style.width = `${p * 100}%`;
      }
    }

    function onLinkClick() {
      if (window.innerWidth <= 760 && toc) {
        toc.open = false;
      }
    }

    function onResize() {
      fit();
      upd();
    }

    links.forEach((a) => a.addEventListener('click', onLinkClick));
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', onResize);

    fit();
    upd();

    return () => {
      links.forEach((a) => a.removeEventListener('click', onLinkClick));
      window.removeEventListener('scroll', upd);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <div className="v-progress" id="v-progress" aria-hidden="true" />;
}
