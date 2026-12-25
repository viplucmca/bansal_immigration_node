/** Shared robots.txt body for production (route handler + public file on deploy). */
export const ROBOTS_TXT_PRODUCTION = `User-agent: *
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

export const ROBOTS_TXT_NON_PRODUCTION = `User-agent: *
Disallow: /
`;