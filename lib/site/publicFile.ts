import fs from 'fs';
import path from 'path';

function relativeFromWebPath(webPath: string): string | null {
  try {
    return decodeURIComponent(webPath.split('?')[0]).replace(/^\/+/, '');
  } catch {
    return null;
  }
}

/**
 * Resolves a `/img/...` (or other `public/`) URL to the path that exists on disk.
 * File names are matched case-insensitively so DB values like `Blog.jpg` still find `BLOG.jpg`.
 */
export function resolvePublicWebPath(webPath: string): string | null {
  const relative = relativeFromWebPath(webPath);
  if (!relative) return null;
  const fileName = path.basename(relative);
  const dirRelative = path.dirname(relative);
  const absoluteDir = path.join(process.cwd(), 'public', dirRelative);
  let found: string | undefined;
  try {
    found = fs
      .readdirSync(absoluteDir)
      .find((entry) => entry.toLowerCase() === fileName.toLowerCase());
  } catch {
    return null;
  }
  if (!found) return null;
  const resolvedRelative = path.join(dirRelative, found).split(path.sep).join('/');
  return `/${resolvedRelative}`;
}

/** True when the file exists under `public/` (case-insensitive file name). */
export function publicFileExists(webPath: string): boolean {
  return resolvePublicWebPath(webPath) !== null;
}
