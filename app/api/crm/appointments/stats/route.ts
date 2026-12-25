import { NextRequest, NextResponse } from 'next/server';
import { crmAppointmentStats } from '@/lib/crm/appointmentsApi';
import { withCrmAuth } from '@/lib/crm/http';

export async function GET(request: NextRequest) {
  return withCrmAuth(request, async () => NextResponse.json(await crmAppointmentStats(request.nextUrl.searchParams)));
}
