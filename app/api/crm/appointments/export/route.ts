import { NextRequest, NextResponse } from 'next/server';
import { exportCrmAppointments } from '@/lib/crm/appointmentsApi';
import { withCrmAuth } from '@/lib/crm/http';

export async function GET(request: NextRequest) {
  return withCrmAuth(request, async () => {
    const csv = await exportCrmAppointments(request.nextUrl.searchParams);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="appointments_${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  });
}
