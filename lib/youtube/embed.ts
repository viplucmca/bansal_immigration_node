const ID_RE = /[A-Za-z0-9_-]{11}/;

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&#0*38;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/gi, "'")
    .trim();
}

/** Pull an 11-char YouTube video id from embed / watch / share URLs (and raw ids). */
export function extractYouTubeVideoId(input?: string | null): string | null {
  if (!input || typeof input !== 'string') return null;
  const decoded = decodeEntities(input);
  if (!decoded) return null;

  const embed = /embed\/([A-Za-z0-9_-]{11})/.exec(decoded);
  if (embed?.[1]) return embed[1];

  const short = /youtu\.be\/([A-Za-z0-9_-]{11})/.exec(decoded);
  if (short?.[1]) return short[1];

  const watch = /[?&]v=([A-Za-z0-9_-]{11})/.exec(decoded);
  if (watch?.[1]) return watch[1];

  const bare = /^([A-Za-z0-9_-]{11})$/.exec(decoded);
  if (bare?.[1]) return bare[1];

  const loose = ID_RE.exec(decoded);
  return loose?.[0] ?? null;
}

/** Clean embed URL for iframes (strips broken `&amp;` and aggressive autoplay params from legacy CMS data). */
export function youtubeNocookieEmbedSrc(input?: string | null): string | null {
  const id = extractYouTubeVideoId(input);
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}