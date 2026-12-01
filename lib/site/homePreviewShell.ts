/**
 * Preview header/footer chrome on `/` only where it is safe to render.
 * Staging builds use NEXT_PUBLIC_SITE_ENV !== 'production' (noindex) — preview
 * layout chrome is disabled there to avoid Linux SSR failures on the heavy home route.
 */
export function homePreviewShellEnabled(pathname: string): boolean {
  if (pathname !== '/') return false;
  const forced = process.env.NEXT_PUBLIC_HOME_PREVIEW_SHELL;
  if (forced === '1') return true;
  if (forced === '0') return false;
  return process.env.NEXT_PUBLIC_SITE_ENV === 'production';
}