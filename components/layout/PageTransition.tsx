'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';

type Props = {
  children: React.ReactNode;
};

/**
 * Fade between routes after an instant scroll reset (no smooth-scroll “section” effect).
 */
export default function PageTransition({ children }: Props) {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  const isAdmin = pathname.startsWith('/admin');

  return (
    <div key={pathname} className={isAdmin ? undefined : 'page-transition'}>
      {children}
    </div>
  );
}