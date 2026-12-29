import { NextResponse } from 'next/server';
import { listAllCrmPostcodes } from '@/lib/crm/postcodeApi';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const payload = await listAllCrmPostcodes();
    return NextResponse.json(payload);
  } catch (error) {
    console.error('crm postcode all api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while fetching postcodes', data: [], count: 0 },
      { status: 500 }
    );
  }
}
