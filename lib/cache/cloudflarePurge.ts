const ORIGIN = 'https://www.bansalimmigration.com.au';

function toUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Ask Cloudflare to drop cached HTML for updated public pages (optional env credentials). */
export async function purgeCloudflareUrls(paths: string[]): Promise<void> {
  const zoneId = process.env.CLOUDFLARE_ZONE_ID?.trim();
  const token = process.env.CLOUDFLARE_API_TOKEN?.trim();
  if (!zoneId || !token || paths.length === 0) return;

  const files = [...new Set(paths.map(toUrl))];
  try {
    await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ files }),
    });
  } catch {
    /* purge is best-effort */
  }
}