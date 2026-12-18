/**
 * Preview header/chrome on all public routes — matches the homepage (gold "Book a Consultation" CTA, nav, util bar).
 * Override homepage with NEXT_PUBLIC_HOME_PREVIEW_SHELL=0 if needed on staging.
 */
export function homePreviewShellEnabled(pathname: string): boolean {
  if (pathname.startsWith('/admin')) return false;
  if (pathname === '/landing' || pathname === '/google-ads-landing') return false;
  if (pathname === '/') {
    const forced = process.env.NEXT_PUBLIC_HOME_PREVIEW_SHELL;
    if (forced === '1') return true;
    if (forced === '0') return false;
    if (process.env.NEXT_PUBLIC_SITE_ENV === 'staging') return false;
  }
  return true;
}

/** Amber header “Book a Consultation” (preview `.hp-btn-primary`) on all public routes. */
export function previewGoldHeaderCta(pathname: string): boolean {
  return !pathname.startsWith('/admin');
}

/** Navy preview footer (`.ft`) on all public routes. */
export function previewFooterEnabled(pathname: string): boolean {
  return !pathname.startsWith('/admin');
}
