import { NextResponse } from 'next/server';
import { PR_POINT_CALC_LISTS } from '@/lib/crm/prPointCalcApi';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: PR_POINT_CALC_LISTS,
  });
}
