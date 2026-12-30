export const BIC_COOKIE_CONSENT_KEY = 'bic_cookie_consent';

export const BIC_COOKIE_CONSENT_MAX_AGE_SEC = 60 * 60 * 24 * 365;

/** Client-readable cookie string (mirrors server action options). */
export function analyticsConsentCookieValue(): string {
  return `${BIC_COOKIE_CONSENT_KEY}=accepted;path=/;max-age=${BIC_COOKIE_CONSENT_MAX_AGE_SEC};samesite=lax`;
}

export function hasAnalyticsConsentCookie(cookieHeader?: string): boolean {
  const src =
    cookieHeader ??
    (typeof document !== 'undefined' ? document.cookie : '');
  if (!src) return false;
  return src.split(';').some((part) => {
    const [name, value] = part.trim().split('=');
    return name === BIC_COOKIE_CONSENT_KEY && value === 'accepted';
  });
}

/** Persist consent in the browser so the banner can dismiss without a full RSC refresh. */
export function setAnalyticsConsentCookie(): void {
  if (typeof document === 'undefined') return;
  document.cookie = analyticsConsentCookieValue();
  try {
    localStorage.removeItem(BIC_COOKIE_CONSENT_KEY);
  } catch {
    /* ignore */
  }
}