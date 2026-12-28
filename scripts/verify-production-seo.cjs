/**
 * Block live deployments from shipping staging noindex (layout + X-Robots-Tag headers).
 * Pair SITE_URL=https://www.bansalimmigration.com.au with NEXT_PUBLIC_SITE_ENV=production on the server.
 */
const siteUrl = process.env.SITE_URL || '';
const siteEnv = process.env.NEXT_PUBLIC_SITE_ENV || '';

const isLiveHost =
  /(^|\/\/)(www\.)?bansalimmigration\.com\.au(\/|$)/i.test(siteUrl) ||
  siteUrl.replace(/\/$/, '') === 'https://www.bansalimmigration.com.au';

if (isLiveHost && siteEnv !== 'production') {
  console.error(
    [
      'Production SEO check failed.',
      `SITE_URL is the live site (${siteUrl}) but NEXT_PUBLIC_SITE_ENV is not "production".`,
      'Staging settings add noindex site-wide and caused Search Console de-indexing in December.',
      'Set NEXT_PUBLIC_SITE_ENV=production in the live server env before building.',
    ].join('\n'),
  );
  process.exit(1);
}

if (siteEnv === 'production') {
  console.log('Production SEO: NEXT_PUBLIC_SITE_ENV=production (indexing enabled).');
}