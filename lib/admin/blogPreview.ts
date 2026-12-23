import { createHmac, timingSafeEqual } from 'crypto';

const TTL_MS = 60 * 60 * 2;

function previewSecret(): string | null {
  const value = process.env.ADMIN_SESSION_SECRET;
  return value && value.length >= 16 ? value : null;
}

function sign(payload: string, secret: string) {
  return createHmac('sha256', secret).update(payload).digest('base64url');
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

/** Short-lived token so admins can preview unpublished posts (not for sitemap/indexing). */
export function createBlogPreviewToken(blogId: number): string | null {
  const secret = previewSecret();
  if (!secret || !Number.isInteger(blogId) || blogId <= 0) return null;
  const payload = Buffer.from(JSON.stringify({ bid: blogId, exp: Date.now() + TTL_MS })).toString(
    'base64url'
  );
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyBlogPreviewToken(blogId: number, token: string | null | undefined): boolean {
  if (!token || !Number.isInteger(blogId) || blogId <= 0) return false;
  const secret = previewSecret();
  if (!secret) return false;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return false;
  const payload = token.slice(0, dot);
  const mac = token.slice(dot + 1);
  if (!safeEqual(mac, sign(payload, secret))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (Number(data?.bid) !== blogId) return false;
    if (!data?.exp || Number(data.exp) < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}