import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Height reserved until the content is first rendered, to limit layout shift */
  minHeight?: string;
  className?: string;
};

/**
 * Lets the browser skip layout and paint for off-screen content.
 * The children are always in the HTML, so search engines and AI crawlers can read them.
 */
export default function DeferUntilVisible({ children, minHeight = '1px', className }: Props) {
  return (
    <div
      className={className}
      style={{ contentVisibility: 'auto', containIntrinsicSize: `auto ${minHeight}` }}
    >
      {children}
    </div>
  );
}
