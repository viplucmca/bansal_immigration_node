import { NextRequest, NextResponse } from 'next/server';
import { updateCrmAppointmentOtherDetails } from '@/lib/crm/appointmentsApi';
import { readJson, withCrmAuth } from '@/lib/crm/http';

export async function POST(request: NextRequest) {
  return withCrmAuth(request, async () => {
    const result = await updateCrmAppointmentOtherDetails(await readJson(request));
    return NextResponse.json(result.body, { status: result.status });
  });
}
