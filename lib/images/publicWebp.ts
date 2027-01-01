import fs from 'fs';
import path from 'path';

export function publicFileExists(webPath: string): boolean {
  if (!webPath.startsWith('/')) return false;
  const absolute = path.join(process.cwd(), 'public', webPath.replace(/^\/+/, ''));
  try {
    return fs.statSync(absolute).isFile();
  } catch {
    return false;
  }
}

/** Prefer a same-name WebP sibling when that public file exists. */
export function preferPublicWebp(webPath: string | null): string | null {
  if (!webPath || !webPath.startsWith('/')) return webPath;
  if (/\.webp$/i.test(webPath)) return webPath;
  const webpPath = webPath.replace(/\.[^.]+$/, '.webp');
  return publicFileExists(webpPath) ? webpPath : webPath;
}
