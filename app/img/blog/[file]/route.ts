import { serveBlogImageResponse } from '@/lib/blogs/serveBlogImage';

/** Fallback when Apache/proxy does not see new files under `public/img/blog` yet. */
export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> }
) {
  const { file } = await context.params;
  return serveBlogImageResponse(file);
}