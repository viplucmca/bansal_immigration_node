import type React from 'react';
import Link from 'next/link';

const DEFAULT_LINK =
  'font-semibold text-brand-800 underline underline-offset-4 decoration-brand-600 decoration-2 hover:text-brand-950 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700';
const DEFAULT_STRONG = 'font-semibold text-slate-900';

function isInternalHref(url: string) {
  return url.startsWith('/') || url.startsWith('#');
}

function isSpecialHref(url: string) {
  return url.startsWith('tel:') || url.startsWith('mailto:');
}

/** Minimal inline renderer for **bold**, *italic* and [text](url). Nested bold/link markup is supported. */
function renderInline(
  text: string,
  linkClass: string,
  strongClass: string,
  keyBase: string,
): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const key = `${keyBase}-${k++}`;
    if (m[1] !== undefined) {
      parts.push(
        <strong key={key} className={strongClass}>
          {renderInline(m[1], linkClass, strongClass, key)}
        </strong>,
      );
    } else {
      const url = m[3];
      const label = renderInline(m[2], linkClass, strongClass, key);
      if (isInternalHref(url)) {
        parts.push(
          <Link key={key} href={url} className={linkClass}>
            {label}
          </Link>,
        );
      } else if (isSpecialHref(url)) {
        parts.push(
          <a key={key} href={url} className={linkClass}>
            {label}
          </a>,
        );
      } else {
        parts.push(
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {label}
          </a>,
        );
      }
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function RichText({
  text,
  linkClass,
  strongClass,
}: {
  text: string;
  linkClass?: string;
  strongClass?: string;
}) {
  return <>{renderInline(text, linkClass ?? DEFAULT_LINK, strongClass ?? DEFAULT_STRONG, 'rt')}</>;
}
