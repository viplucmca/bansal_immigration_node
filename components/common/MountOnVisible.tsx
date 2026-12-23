'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  minHeight?: string;
  rootMargin?: string;
  className?: string;
};

/** Renders children only after the placeholder scrolls near the viewport (keeps heavy blocks out of first HTML). */
export default function MountOnVisible({
  children,
  minHeight = '480px',
  rootMargin = '320px 0px',
  className,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const el = rootRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShow(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [show, rootMargin]);

  return (
    <div ref={rootRef} className={className} style={{ minHeight: show ? undefined : minHeight }}>
      {show ? children : null}
    </div>
  );
}