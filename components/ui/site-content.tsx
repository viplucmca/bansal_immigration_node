import type React from 'react';
import { SectionHeader } from '@/components/ui/brand';

/** T1 — marketing / hub section block */
export function SiteSection({
  id,
  alt,
  className = '',
  children,
}: {
  id?: string;
  alt?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`hp-sec${alt ? ' hp-sec-alt' : ''} ${className}`.trim()}>
      {children}
    </section>
  );
}

export function SiteContainer({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`hp-wrap ${className}`.trim()}>{children}</div>;
}

export function SiteSectionHeader(props: React.ComponentProps<typeof SectionHeader>) {
  return <SectionHeader preview align="left" {...props} />;
}

export function SiteNote({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <aside className={`site-note ${className}`.trim()}>{children}</aside>;
}

export function SiteTableScroll({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="hp-table-scroll" tabIndex={0} role="region" aria-label={label}>
      {children}
    </div>
  );
}

export function SiteProse({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`site-prose hp-read ${className}`.trim()}>{children}</div>;
}