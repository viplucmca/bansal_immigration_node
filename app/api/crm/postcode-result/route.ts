import { NextRequest, NextResponse } from 'next/server';
import { getCrmPostcodeResult, validatePostcodeResultQuery } from '@/lib/crm/postcodeApi';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const parsed = validatePostcodeResultQuery(request.nextUrl.searchParams);
    if (!parsed.ok) {
      return NextResponse.json(parsed.body, { status: parsed.status });
    }

    const result = await getCrmPostcodeResult(parsed.postcode, parsed.suburb);
    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    console.error('crm postcode result api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while fetching postcode details', data: null },
      { status: 500 }
    );
  }
}
