import { createReadStream } from 'fs';
import path from 'path';
import { Readable } from 'stream';
import { findBlogImageOnDisk, isSafeBlogImageName } from '@/lib/blogs/blogImageFiles';

const MIME: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

export function serveBlogImageResponse(fileParam: string): Response {
  let decoded = fileParam;
  try {
    decoded = decodeURIComponent(fileParam);
  } catch {
    return new Response('Not found', { status: 404 });
  }
  if (!isSafeBlogImageName(decoded)) {
    return new Response('Not found', { status: 404 });
  }

  const located = findBlogImageOnDisk(decoded);
  if (!located) {
    return new Response('Not found', { status: 404 });
  }

  const stream = Readable.toWeb(createReadStream(located.absolutePath)) as ReadableStream;
  const ext = path.extname(located.absolutePath).toLowerCase();
  return new Response(stream, {
    headers: {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}