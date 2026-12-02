'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

type Props = {
  children: React.ReactNode;
};

/**
 * Soft section-like enter + scroll-to-top on client navigations (preview sites).
 */
export default function PageTransition({ children }: Props) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      window.scrollTo(0, 0);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const isAdmin = pathname.startsWith('/admin');

  return (
    <div key={pathname} className={isAdmin ? undefined : 'page-transition'}>
      {children}
    </div>
  );
}