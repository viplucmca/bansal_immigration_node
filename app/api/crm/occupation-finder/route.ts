import { NextRequest, NextResponse } from 'next/server';
import { parseOccupationFinderQuery, searchCrmOccupations } from '@/lib/crm/occupationApi';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const parsed = parseOccupationFinderQuery(request.nextUrl.searchParams);
    if (!parsed.ok) {
      return NextResponse.json(parsed.body, { status: parsed.status });
    }

    const payload = await searchCrmOccupations(parsed.query, parsed.limit, parsed.page);
    return NextResponse.json(payload);
  } catch (error) {
    console.error('crm occupation finder api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while searching occupations', data: [], count: 0 },
      { status: 500 }
    );
  }
}
