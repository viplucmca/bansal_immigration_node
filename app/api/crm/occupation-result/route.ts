import { NextRequest, NextResponse } from 'next/server';
import { getCrmOccupationResult } from '@/lib/crm/occupationApi';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const occupationCode = (request.nextUrl.searchParams.get('occupation_code') ?? '').trim();
    if (!occupationCode) {
      return NextResponse.json(
        {
          success: false,
          message: 'The occupation_code parameter is required.',
          data: [],
          count: 0,
        },
        { status: 400 }
      );
    }

    const payload = await getCrmOccupationResult(occupationCode);
    return NextResponse.json(payload);
  } catch (error) {
    console.error('crm occupation result api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while fetching occupation details', data: [], count: 0 },
      { status: 500 }
    );
  }
}
