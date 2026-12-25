import { ROBOTS_TXT_NON_PRODUCTION, ROBOTS_TXT_PRODUCTION } from '@/lib/site/robotsTxt';

/** A route rather than robots.ts, because the metadata file cannot output the comment line. */
export const dynamic = 'force-static';

export function GET() {
  const body =
    process.env.NEXT_PUBLIC_SITE_ENV === 'production' ? ROBOTS_TXT_PRODUCTION : ROBOTS_TXT_NON_PRODUCTION;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}