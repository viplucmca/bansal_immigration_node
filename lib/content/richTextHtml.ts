/** Keep in sync with components/content/RichText.tsx default classes. */
export const RICHTEXT_DEFAULT_LINK =
  'font-semibold text-brand-800 underline underline-offset-4 decoration-brand-600 decoration-2 hover:text-brand-950 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700';
export const RICHTEXT_DEFAULT_STRONG = 'font-semibold text-slate-900';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isInternalHref(url: string) {
  return url.startsWith('/') || url.startsWith('#');
}

function isSpecialHref(url: string) {
  return url.startsWith('tel:') || url.startsWith('mailto:');
}

/** HTML equivalent of RichText: **bold**, [text](url), nested bold/link markup. */
export function richTextHtml(
  text: string,
  linkClass = RICHTEXT_DEFAULT_LINK,
  strongClass = RICHTEXT_DEFAULT_STRONG,
): string {
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let html = '';
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) html += escapeHtml(text.slice(last, m.index));
    if (m[1] !== undefined) {
      html += `<strong class="${escapeHtml(strongClass)}">${richTextHtml(m[1], linkClass, strongClass)}</strong>`;
    } else {
      const url = m[3];
      const label = richTextHtml(m[2], linkClass, strongClass);
      const href = escapeHtml(url);
      const cls = escapeHtml(linkClass);
      if (isInternalHref(url) || isSpecialHref(url)) {
        html += `<a href="${href}" class="${cls}">${label}</a>`;
      } else {
        html += `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${cls}">${label}</a>`;
      }
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) html += escapeHtml(text.slice(last));
  return html;
}
