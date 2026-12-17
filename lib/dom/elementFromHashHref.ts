/** Resolve in-page TOC targets. IDs that start with a digit are invalid CSS selectors for querySelector. */
export function elementFromHashHref(href: string): HTMLElement | null {
  if (href.startsWith('#')) {
    return document.getElementById(decodeURIComponent(href.slice(1)));
  }
  return document.querySelector<HTMLElement>(href);
}