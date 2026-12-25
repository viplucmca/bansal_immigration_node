import { NextRequest, NextResponse } from 'next/server';
import { canAct, linkIsValid, loadActionAppointment } from '@/lib/appointment/clientActions';
import { blockedDatesForAppointment } from '@/lib/appointment/actionCalendar';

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
    return NextResponse.json({ success: false, message: 'This link is invalid or has expired.' }, { status: 403 });
  }
  if (!canAct(appointment)) {
    return NextResponse.json({ success: false, message: 'This appointment can no longer be changed.' }, { status: 422 });
  }

  const startDate = searchParams.get('start_date') || '';
  const endDate = searchParams.get('end_date') || '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate) || endDate < startDate) {
    return NextResponse.json({ success: false, message: 'Please choose a valid date range.' }, { status: 422 });
  }

  const blocked = await blockedDatesForAppointment(appointment, startDate, endDate);
  return NextResponse.json({ success: true, blocked_dates: blocked });
}
