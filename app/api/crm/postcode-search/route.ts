import { NextRequest, NextResponse } from 'next/server';
import { parsePostcodeSearchQuery, searchCrmPostcodes } from '@/lib/crm/postcodeApi';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const parsed = parsePostcodeSearchQuery(request.nextUrl.searchParams);
    if (!parsed.ok) {
      return NextResponse.json(parsed.body, { status: parsed.status });
    }

    const payload = await searchCrmPostcodes(parsed.query, parsed.limit);
    return NextResponse.json(payload);
  } catch (error) {
    console.error('crm postcode search api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while searching postcodes', data: [], count: 0 },
      { status: 500 }
    );
  }
}
