/**
 * Preview header/chrome on `/` and `/about` — matches Bansal-Homepage-Preview (gold CTA, nav, util bar).
 * Staging homepage only: shell off by default (heavy SSR). Override with NEXT_PUBLIC_HOME_PREVIEW_SHELL.
 */
export function homePreviewShellEnabled(pathname: string): boolean {
  if (pathname === '/about') return true;
  if (pathname !== '/') return false;
  const forced = process.env.NEXT_PUBLIC_HOME_PREVIEW_SHELL;
  if (forced === '1') return true;
  if (forced === '0') return false;
  if (process.env.NEXT_PUBLIC_SITE_ENV === 'staging') return false;
  return true;
}

/** Amber header “Book a Consultation” (preview `.btn-primary`) on preview-aligned routes. */
export function previewGoldHeaderCta(pathname: string): boolean {
  return pathname === '/' || pathname === '/about' || pathname === '/team';
}

/** Navy preview footer (`.ft`) on all public routes — styling only; header gating unchanged. */
export function previewFooterEnabled(pathname: string): boolean {
  return !pathname.startsWith('/admin');
}