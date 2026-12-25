import type { ReactNode } from 'react';

export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link
        rel="preload"
        href="/img/team/team-bansal-960.avif"
        as="image"
        type="image/avif"
        fetchPriority="high"
      />
      {children}
    </>
  );
}