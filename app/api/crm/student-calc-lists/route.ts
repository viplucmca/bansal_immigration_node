import { NextResponse } from 'next/server';
import { STUDENT_CALC_LISTS } from '@/lib/crm/studentCalcApi';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: STUDENT_CALC_LISTS,
  });
}
