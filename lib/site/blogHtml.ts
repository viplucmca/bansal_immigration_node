/** CMS HTML sometimes repeats the article title as `<h1>`; keep a single page `<h1>`. */
export function demoteDuplicateArticleH1(html: string): string {
  if (!html) return html;
  return html.replace(/<\s*h1\b([^>]*)>/gi, '<h2$1>').replace(/<\s*\/\s*h1\s*>/gi, '</h2>');
}

const BROKEN_INTERNAL_HREFS: Array<[RegExp, string]> = [
  [
    /https?:\/\/(?:www\.)?bansalimmigration\.com\.au\/canada\/?(?=["'#?\s>])/gi,
    '/other-countries/canada',
  ],
  [/(["'])\/canada\/?\1/gi, '$1/other-countries/canada$1'],
  [
    /https?:\/\/(?:www\.)?bansalimmigration\.com\.au\/employer-nomination-scheme-subclass-186-trt\/?(?=["'#?\s>])/gi,
    '/employer-sponsored/ens-186-trt',
  ],
  [
    /(["'])\/employer-nomination-scheme-subclass-186-trt\/?\1/gi,
    '$1/employer-sponsored/ens-186-trt$1',
  ],
  [
    /https?:\/\/(?:www\.)?bansalimmigration\.com\.au\/public\/core-sol\.pdf\/?(?=["'#?\s>])/gi,
    'https://immi.homeaffairs.gov.au/Documents/core-sol.pdf',
  ],
  [
    /(["'])\/public\/core-sol\.pdf\/?\1/gi,
    '$1https://immi.homeaffairs.gov.au/Documents/core-sol.pdf$1',
  ],
];

/** Point leftover WordPress and root-level blog URLs at the current pages. */
export function rewriteBrokenInternalLinks(html: string): string {
  if (!html) return html;
  return BROKEN_INTERNAL_HREFS.reduce((next, [pattern, replacement]) => next.replace(pattern, replacement), html);
}

export function prepareBlogHtml(html: string): string {
  return rewriteBrokenInternalLinks(demoteDuplicateArticleH1(html));
}
