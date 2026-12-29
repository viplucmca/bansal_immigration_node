import { NextRequest, NextResponse } from 'next/server';
import { getCrmBlogDetail } from '@/lib/crm/blogsApi';
import { resolvePublicOrigin } from '@/lib/http/publicOrigin';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const blogId = Number(id);
    if (!Number.isInteger(blogId) || blogId <= 0) {
      return NextResponse.json({ success: false, message: 'Blog not found' }, { status: 404 });
    }

    const data = await getCrmBlogDetail(blogId, resolvePublicOrigin(request));
    if (!data) {
      return NextResponse.json({ success: false, message: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('crm blog detail api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while fetching blog details' },
      { status: 500 }
    );
  }
}
