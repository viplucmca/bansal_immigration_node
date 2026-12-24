import fs from 'fs';
import path from 'path';

function storageRoot(): string | null {
  const explicit = process.env.LEGACY_BLOG_STORAGE?.trim();
  if (explicit) return explicit;
  const police = process.env.POLICE_CHECK_STORAGE?.trim();
  if (police) return path.join(police, 'public', 'blogs');
  return null;
}

function findInDir(dir: string, fileName: string): string | null {
  try {
    const match = fs
      .readdirSync(dir)
      .find((entry) => entry.toLowerCase() === fileName.toLowerCase());
    return match ?? null;
  } catch {
    return null;
  }
}

/** Filename on disk under Laravel `storage/app/public/blogs`, if configured. */
export function resolveLegacyBlogFile(relativeName: string): string | null {
  const root = storageRoot();
  if (!root || !relativeName || relativeName.includes('\0')) return null;
  const base = path.basename(relativeName.replace(/\\/g, '/'));
  if (!base || base.includes('..')) return null;
  const found = findInDir(root, base);
  return found ? path.join(root, found) : null;
}

export function legacyBlogWebPath(relativeName: string): string | null {
  const root = storageRoot();
  if (!root) return null;
  const base = path.basename(relativeName.replace(/\\/g, '/'));
  if (!base || base.includes('..')) return null;
  const found = findInDir(root, base);
  return found ? `/storage/blogs/${found}` : null;
}