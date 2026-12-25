import type { ReactNode } from 'react';

/** Hero team photo is LCP on mobile — start fetch with the document. */
export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link
        rel="preload"
        href="/img/team/team-bansal-960.jpg"
        as="image"
        fetchPriority="high"
      />
      {children}
    </>
  );
}