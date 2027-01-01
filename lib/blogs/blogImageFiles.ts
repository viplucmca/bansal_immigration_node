import fs from 'fs';
import path from 'path';

const SAFE_BASENAME = /^[\w.\- ()]+$/i;

export function blogUploadDirectory(): string {
  const fromEnv = process.env.BLOG_UPLOAD_DIR?.trim();
  if (fromEnv) return path.resolve(fromEnv);
  return path.join(process.cwd(), 'public', 'img', 'blog');
}

/** Directories checked for featured blog images (upload dir first, then committed assets). */
export function blogImageSearchDirectories(): string[] {
  const upload = blogUploadDirectory();
  const committed = path.join(process.cwd(), 'public', 'img', 'blog');
  return upload === committed ? [upload] : [upload, committed];
}

export function isSafeBlogImageName(fileName: string): boolean {
  const base = path.basename(fileName.replace(/\\/g, '/'));
  if (!base || base.includes('..')) return false;
  return SAFE_BASENAME.test(base);
}

export function findBlogImageOnDisk(
  fileName: string
): { absolutePath: string; fileName: string } | null {
  if (!isSafeBlogImageName(fileName)) return null;
  const wanted = path.basename(fileName.replace(/\\/g, '/'));
  for (const dir of blogImageSearchDirectories()) {
    try {
      const match = fs
        .readdirSync(dir)
        .find((entry) => entry.toLowerCase() === wanted.toLowerCase());
      if (match) {
        return { absolutePath: path.join(dir, match), fileName: match };
      }
    } catch {
      /* missing dir */
    }
  }
  return null;
}

export function findBlogWebpSibling(
  fileName: string
): { absolutePath: string; fileName: string } | null {
  const stem = path.basename(fileName.replace(/\\/g, '/')).replace(/\.[^.]+$/, '');
  if (!stem) return null;
  return findBlogImageOnDisk(`${stem}.webp`);
}

/** Always served by the app route (not static Apache/CDN) so post-upload files work. */
export function blogImageMediaUrl(fileName: string): string {
  return `/media/blog/${encodeURIComponent(fileName)}`;
}