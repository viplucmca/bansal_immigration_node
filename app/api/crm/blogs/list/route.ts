import { NextRequest, NextResponse } from 'next/server';
import { listCrmBlogs } from '@/lib/crm/blogsApi';
import { resolvePublicOrigin } from '@/lib/http/publicOrigin';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const payload = await listCrmBlogs(request.nextUrl.searchParams, resolvePublicOrigin(request));
    return NextResponse.json(payload);
  } catch (error) {
    console.error('crm blogs list api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while fetching blogs' },
      { status: 500 }
    );
  }
}
