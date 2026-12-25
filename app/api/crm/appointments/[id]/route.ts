import { NextRequest, NextResponse } from 'next/server';
import { formatAppointmentById } from '@/lib/crm/formatAppointment';
import { withCrmAuth } from '@/lib/crm/http';

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  return withCrmAuth(request, async () => {
    const { id } = await context.params;
    const appointmentId = Number(id);
    if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
      return NextResponse.json({ success: false, message: 'Appointment not found' }, { status: 404 });
    }
    const data = await formatAppointmentById(appointmentId);
    if (!data) {
      return NextResponse.json({ success: false, message: 'Appointment not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data });
  });
}
