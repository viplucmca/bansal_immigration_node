import { NextResponse } from 'next/server';
import { listAllCrmOccupations } from '@/lib/crm/occupationApi';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const payload = await listAllCrmOccupations();
    return NextResponse.json(payload);
  } catch (error) {
    console.error('crm occupation all api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while fetching occupations', data: [], count: 0 },
      { status: 500 }
    );
  }
}
