import type { NextRequest } from 'next/server';

/** Origin for redirects behind Apache/nginx (avoids localhost:3001 from internal req.url). */
export function resolvePublicOrigin(req: NextRequest): string {
  const forwardedHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const forwardedProto = req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https';
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }

  const host = req.headers.get('host')?.split(',')[0]?.trim();
  if (host && !/^localhost(:\d+)?$/i.test(host) && !host.startsWith('127.0.0.1')) {
    const proto = host.includes('localhost') ? 'http' : 'https';
    return `${proto}://${host}`;
  }

  const fromEnv = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) {
    return fromEnv.replace(/\/$/, '');
  }

  return 'https://www.bansalimmigration.com.au';
}

export function publicUrl(req: NextRequest, pathname: string, search?: string) {
  const url = new URL(pathname, resolvePublicOrigin(req));
  if (search) url.search = search;
  return url;
}