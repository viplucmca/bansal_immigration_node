import { serveBlogImageResponse } from '@/lib/blogs/serveBlogImage';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> }
) {
  const { file } = await context.params;
  return serveBlogImageResponse(file);
}