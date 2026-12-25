import { NextRequest, NextResponse } from 'next/server';
import { requireCrmAuth } from '@/lib/crm/auth';

export async function withCrmAuth(
  request: NextRequest,
  handler: () => Promise<NextResponse>
): Promise<NextResponse> {
  const denied = await requireCrmAuth(request);
  if (denied) return denied;
  try {
    return await handler();
  } catch (error) {
    console.error('crm appointments api', error);
    return NextResponse.json({ success: false, message: 'Could not complete that CRM request.' }, { status: 500 });
  }
}

export async function readJson(request: NextRequest) {
  return (await request.json().catch(() => ({}))) as Record<string, unknown>;
}
