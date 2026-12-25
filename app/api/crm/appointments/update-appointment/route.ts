import { NextRequest, NextResponse } from 'next/server';
import { updateCrmAppointment } from '@/lib/crm/appointmentsApi';
import { readJson, withCrmAuth } from '@/lib/crm/http';

export async function POST(request: NextRequest) {
  return withCrmAuth(request, async () => {
    const result = await updateCrmAppointment(await readJson(request));
    return NextResponse.json(result.body, { status: result.status });
  });
}
