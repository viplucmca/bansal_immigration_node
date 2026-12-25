import { NextRequest, NextResponse } from 'next/server';
import { updateCrmAppointmentStatus } from '@/lib/crm/appointmentsApi';
import { readJson, withCrmAuth } from '@/lib/crm/http';

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  return withCrmAuth(request, async () => {
    const { id } = await context.params;
    const appointmentId = Number(id);
    if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
      return NextResponse.json({ success: false, message: 'Appointment not found' }, { status: 404 });
    }
    const result = await updateCrmAppointmentStatus(appointmentId, await readJson(request));
    return NextResponse.json(result.body, { status: result.status });
  });
}
