import { NextRequest, NextResponse } from 'next/server';
import { PR_POINT_CALC_LISTS } from '@/lib/crm/prPointCalcApi';
import { requireCrmAuth } from '@/lib/crm/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const denied = await requireCrmAuth(request);
  if (denied) return denied;

  return NextResponse.json({
    success: true,
    data: PR_POINT_CALC_LISTS,
  });
}
