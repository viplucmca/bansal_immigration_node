'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const NewPointsPopup = dynamic(() => import('@/components/layout/NewPointsPopup'), { ssr: false });
const StickyMobileBar = dynamic(() => import('@/components/home/StickyMobileBar'), { ssr: false });
const SiteContactDock = dynamic(() => import('@/components/layout/SiteContactDock'), { ssr: false });

/** Defers floating chrome until idle so first paint carries less client JS. */
export default function LazyPublicChromeWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = () => setReady(true);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(mount, { timeout: 5000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = window.setTimeout(mount, 2500);
    return () => window.clearTimeout(t);
  }, []);

  if (!ready) return null;

  return (
    <>
      <NewPointsPopup />
      <StickyMobileBar />
      <SiteContactDock />
    </>
  );
}