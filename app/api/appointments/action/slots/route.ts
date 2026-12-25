import { NextRequest, NextResponse } from 'next/server';
import { canAct, linkIsValid, loadActionAppointment } from '@/lib/appointment/clientActions';
import { openSlotsForAppointment } from '@/lib/appointment/actionCalendar';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const appointment = await loadActionAppointment(Number(searchParams.get('id')));
  if (
    !appointment ||
    !linkIsValid(appointment, 'reschedule', {
      v: searchParams.get('v') || '',
      exp: searchParams.get('exp') || '',
      sig: searchParams.get('sig') || '',
    })
  ) {
    return NextResponse.json({ success: false, message: 'This link is invalid or has expired.', slots: [] }, { status: 403 });
  }
  if (!canAct(appointment)) {
    return NextResponse.json({ success: false, message: 'This appointment can no longer be changed.', slots: [] }, { status: 422 });
  }

  const date = searchParams.get('date') || '';
  const slots = await openSlotsForAppointment(appointment, date);
  return NextResponse.json({ success: true, slots });
}
