import { createReadStream } from 'fs';
import path from 'path';
import { Readable } from 'stream';
import { resolveLegacyBlogFile } from '@/lib/blogs/legacyBlogStorage';
import { resolvePublicWebPath } from '@/lib/site/publicFile';

const MIME: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string[] }> }
) {
  const { file } = await context.params;
  const joined = file.join('/');
  if (!joined || joined.includes('..')) {
    return new Response('Not found', { status: 404 });
  }

  const fromPublic = resolvePublicWebPath(`/storage/blogs/${joined}`);
  let absolute = fromPublic
    ? path.join(process.cwd(), 'public', fromPublic.replace(/^\/+/, ''))
    : null;
  if (!absolute) {
    absolute = resolveLegacyBlogFile(joined);
  }
  if (!absolute) {
    return new Response('Not found', { status: 404 });
  }

  const stream = Readable.toWeb(createReadStream(absolute)) as ReadableStream;
  const ext = path.extname(absolute).toLowerCase();
  return new Response(stream, {
    headers: {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}