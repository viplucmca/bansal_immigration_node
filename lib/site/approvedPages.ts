/**
 * Routes with signed-off page-level preview CSS/markup. Do not change their `page.tsx` or `*-preview.css`.
 * Shared chrome (header, footer, tokens) may still apply site-wide.
 */
const APPROVED_EXACT = new Set([
  '/',
  '/about',
  '/contact',
  '/team',
  '/book-an-appointment',
  '/blogs',
  '/testimonials',
  '/success-stories',
  '/migrate-to-australia/skilled-independent-visa-subclass-189',
  '/employer-sponsored/sid-visa-482',
  '/employer-sponsored/employer-nomination-scheme-visa-subclass-186',
  '/study-australia/student-dependent-visa-500',
]);

export function isApprovedPagePath(pathname: string): boolean {
  const path = pathname.split('?')[0].replace(/\/$/, '') || '/';
  return APPROVED_EXACT.has(path);
}