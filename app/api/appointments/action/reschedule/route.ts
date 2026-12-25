import { NextRequest, NextResponse } from 'next/server';
import { linkIsValid, loadActionAppointment, rescheduleAppointment } from '@/lib/appointment/clientActions';
import { normalizeAppointmentTime } from '@/lib/appointment/timeFormat';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const appointment = await loadActionAppointment(Number(body.id));
  if (!appointment || !linkIsValid(appointment, 'reschedule', body)) {
    return NextResponse.json({ ok: false, message: 'This link is invalid or has expired.' }, { status: 403 });
  }

  const date = String(body.date || '');
  const time = normalizeAppointmentTime(String(body.time || '')) || '';
  const result = await rescheduleAppointment(appointment, date, time);
  return NextResponse.json(result, { status: result.ok ? 200 : 422 });
}
