import { NextRequest, NextResponse } from 'next/server';
import { cancelAppointment, linkIsValid, loadActionAppointment } from '@/lib/appointment/clientActions';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const appointment = await loadActionAppointment(Number(body.id));
  if (!appointment || !linkIsValid(appointment, 'cancel', body)) {
    return NextResponse.json({ ok: false, message: 'This link is invalid or has expired.' }, { status: 403 });
  }

  const result = await cancelAppointment(appointment, String(body.reason || ''));
  return NextResponse.json(result, { status: result.ok ? 200 : 422 });
}
