/** A route rather than robots.ts, because the metadata file cannot output the comment line. */
/** Do not add public/robots.txt — Next serves it before this route (live site once had only "temp"). */
export const dynamic = 'force-static';

const PRODUCTION = `User-agent: *
Disallow: /office-visit-form/thank-you
Disallow: /checkout
Allow: /

# AI search and assistant crawlers: allowed everywhere except the two pages above
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: Amazonbot
User-agent: meta-externalagent
User-agent: DuckAssistBot
User-agent: MistralAI-User
User-agent: CCBot
Disallow: /office-visit-form/thank-you
Disallow: /checkout
Allow: /

Sitemap: https://www.bansalimmigration.com.au/sitemap.xml
`;

const NON_PRODUCTION = `User-agent: *
Disallow: /
`;

export function GET() {
  const body = process.env.NEXT_PUBLIC_SITE_ENV === 'production' ? PRODUCTION : NON_PRODUCTION;
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      // Short TTL so Cloudflare does not keep an old robots.txt for years (audit item 8).
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
