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
  [
    /https?:\/\/(?:www\.)?bansalimmigration\.com\.au\/skilled-migration\/skilled-nominated-visa-subclass-190\/?(?=["'#?\s>])/gi,
    '/migrate-to-australia/skilled-nominated-visa-subclass-190',
  ],
  [
    /https?:\/\/(?:www\.)?bansalimmigration\.com\.au\/skilled-migration\/skilled-work-regional-provisional-491\/?(?=["'#?\s>])/gi,
    '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491',
  ],
];

/** Point leftover WordPress and root-level blog URLs at the current pages. */
export function rewriteBrokenInternalLinks(html: string): string {
  if (!html) return html;
  return BROKEN_INTERNAL_HREFS.reduce((next, [pattern, replacement]) => next.replace(pattern, replacement), html);
}

/** WordPress exports sometimes embed broken `<link rel="preload">` image hints in article HTML. */
export function stripLegacyImagePreloads(html: string): string {
  if (!html) return html;
  return html.replace(/<link\b[^>]*\brel=["']?preload["']?[^>]*>/gi, (tag) => {
    if (/img\/blog\/blogs\//i.test(tag)) return '';
    if (/img\/blog\/Blog\.jpg/i.test(tag)) return '';
    return tag;
  });
}

/** Old root-level addresses used in articles, and the page each one now lives at. */
const MOVED_PATHS: Record<string, string> = {
  '/australian-immigration-changes-july-2025': '/blogs/how-australian-immigration-is-changing-from-july-2025',
  '/australia-immigration-changes-july-2025': '/blogs/how-australian-immigration-is-changing-from-july-2025',
  '/student-visa-work-hours-increased-australia-july-2026-update':
    '/blogs/may-be-work-hours-increased-for-students-in-australia-from-july-2026',
  '/how-to-apply-second-working-holiday-visa-subclass-417-australia-2025':
    '/blogs/how-to-apply-for-second-working-holiday-visa-subclass-417-australia-2025-step-by-step-guide',
  '/course-change-in-australia': '/study-australia/course-change-in-australia',
  '/post-study-work-visa-subclass-485': '/migrate-to-australia/temporary-graduate-visa-subclass-485',
  '/temporary-graduate-visa-subclass-485': '/migrate-to-australia/temporary-graduate-visa-subclass-485',
  '/contact-us': '/contact',
  '/partner-visas': '/family-visa/partner-visa',
  '/registered-migration-agents-australia-peter-dutton-migration-plan': '/migrate-to-australia',
  '/how-to-get-australian-pr-from-home-country': '/migrate-to-australia/skilled-independent-visa-subclass-189',
  '/skilled-independent-visa-subclass-189': '/migrate-to-australia/skilled-independent-visa-subclass-189',
  '/skilled-nominated-visa-subclass-190': '/migrate-to-australia/skilled-nominated-visa-subclass-190',
  '/skilled-migration/skilled-nominated-visa-subclass-190':
    '/migrate-to-australia/skilled-nominated-visa-subclass-190',
  '/skilled-migration/skilled-work-regional-provisional-491':
    '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491',
  '/sponsored-family-stream': '/visitor-visa/sponsored-family',
  '/sponsored-parent-temporary-visa-subclass-870': '/family-visa/sponsored-parent-temporary-visa-subclass-870',
  '/temporary-skill-shortage-visa-subclass-482': '/employer-sponsored/sid-visa-482',
  '/training-visa-subclass-407': '/employer-sponsored/training-visa-407',
  '/notice-of-intention-to-consider-cancellation': '/appeals/notice-of-intention-to-consider-cancellation',
  '/visa-refusal': '/appeals/visa-refusal',
  '/temporary-work-short-stay-specialist-visa-subclass-400': '/employer-sponsored/short-stay-400',
};

/** Linked pages that no longer exist and have no replacement. The words stay, the link goes. */
const REMOVED_PATHS = new Set([
  '/what-is-a-462-working-and-holiday-visa-guide',
  '/new-immigration-rules-australia-2025-labor-election-win',
  '/working-hours-extended-of-students-in-aged-care',
]);

function internalPath(href: string): string | null {
  const path = href.trim().replace(/^https?:\/\/(?:www\.)?bansalimmigration\.com\.au(?=\/|$)/i, '');
  if (path === '') return '/';
  return path.startsWith('/') ? path.replace(/(?!^)\/+$/, '') : null;
}

/** Send moved links straight to their page, and unlink dead links and links from a post to itself. */
export function fixArticleLinks(html: string, slug?: string): string {
  return html.replace(
    /<a\b[^>]*?\bhref\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi,
    (tag: string, _quote: string, href: string, inner: string) => {
      const path = internalPath(href);
      if (!path) return tag;
      if (REMOVED_PATHS.has(path)) return inner;
      const target = MOVED_PATHS[path];
      if (slug && (target ?? path) === `/blogs/${slug}`) return inner;
      return target ? tag.replace(href, target) : tag;
    }
  );
}

/** Images that were hot-linked from old sites. The taxi photo has no surviving copy. */
function fixArticleImages(html: string): string {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/ckeditor\/files\/TAXI(?:%20|\s)dRIVER\.jpg/i.test(tag)) return '';
    if (/ckeditor\/files\/Temporary-Work-Short-Specialist-400-Visa-Bansal-Immigration\.jpg/i.test(tag)) {
      return '<img src="/img/blog/Temporary-Work-Short-Specialist-400-Visa-Bansal-Immigration.jpg" alt="Temporary Work (Short Stay Specialist) visa subclass 400" style="max-width:100%;height:auto" />';
    }
    return tag;
  });
}

const SECOND_417_GUIDE =
  'how-to-apply-for-second-working-holiday-visa-subclass-417-australia-2025-step-by-step-guide';

function fixContactLine(html: string, slug?: string): string {
  if (slug !== SECOND_417_GUIDE) return html;
  return html
    .replace(/\+61 1234 567 890/g, '+61 3 9602 1330')
    .replace(
      /<strong>(?:&nbsp;|\s)*Visit our website<\/strong>\s*at\s*<a\b[^>]*>\s*www\.bansalimmigration\.com\.au\s*<\/a>/i,
      '<a href="/contact">Visit our contact page</a> '
    );
}

/** Two pale blues pasted into articles are too light to read on white (under 4.5:1). */
function fixPaleTextColours(html: string): string {
  return html.replace(
    /(?<![\w-])color\s*:\s*(?:#4f81bd|#2980b9|rgb\(\s*79\s*,\s*129\s*,\s*189\s*\)|rgb\(\s*41\s*,\s*128\s*,\s*185\s*\))/gi,
    'color:#1d5fa6'
  );
}

function wrapTablesForMobile(html: string): string {
  if (!html || !/<table\b/i.test(html)) return html;
  return html.replace(
    /<table\b[\s\S]*?<\/table>/gi,
    (table) => `<div class="cms-table-scroll">${table}</div>`
  );
}

/** Word/Calibri font declarations that override the article stylesheet and inflate HTML. */
const DROP_STYLE_PROP =
  /^(?:font-family|font-size|line-height|font-variant(?:-[\w-]+)?|letter-spacing|word-spacing|mso-[\w-]+)$/i;

function decodeStyleEntities(style: string): string {
  return style
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&');
}

function splitStyleDeclarations(style: string): string[] {
  const decoded = decodeStyleEntities(style);
  const parts: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;
  for (const char of decoded) {
    if (quote) {
      current += char;
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      current += char;
      continue;
    }
    if (char === ';') {
      if (current.trim()) parts.push(current.trim());
      current = '';
      continue;
    }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function keepLayoutStyles(style: string): string {
  return splitStyleDeclarations(style)
    .filter((decl) => {
      const prop = decl.split(':')[0]?.trim() || '';
      return prop.length > 0 && !DROP_STYLE_PROP.test(prop);
    })
    .join('; ');
}

function stripDroppedStyleAttributes(html: string): string {
  return html.replace(/\sstyle\s*=\s*(["'])([\s\S]*?)\1/gi, (_full, quote: string, style: string) => {
    const kept = keepLayoutStyles(style);
    return kept ? ` style=${quote}${kept}${quote}` : '';
  });
}

function unwrapBareInlineTags(html: string): string {
  let next = html;
  let prev = '';
  while (next !== prev) {
    prev = next;
    next = next
      .replace(/<span\s*>([\s\S]*?)<\/span>/gi, '$1')
      .replace(/<font\s*>([\s\S]*?)<\/font>/gi, '$1');
  }
  return next;
}

/**
 * Remove Word font wrappers from CMS HTML.
 * Keeps alignment, colours, list markers, table widths, image sizing, links, and emphasis tags.
 */
export function stripWordFontMarkup(html: string): string {
  if (!html) return html;
  return unwrapBareInlineTags(stripDroppedStyleAttributes(html));
}

export function prepareBlogHtml(html: string, slug?: string): string {
  const linked = fixArticleLinks(rewriteBrokenInternalLinks(demoteDuplicateArticleH1(html)), slug);
  const cleaned = stripWordFontMarkup(
    fixPaleTextColours(stripLegacyImagePreloads(fixArticleImages(fixContactLine(linked, slug))))
  );
  return wrapTablesForMobile(cleaned);
}
