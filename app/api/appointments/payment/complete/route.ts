import { NextRequest, NextResponse } from 'next/server';
import { getAppointmentForPayment } from '@/lib/appointment/appointmentPayment';
import { completeAppointmentPaymentIntent } from '@/lib/appointment/stripePayment';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const appointmentId = Number(body.appointment_id);
    const token = typeof body.token === 'string' ? body.token : '';
    const paymentIntentId =
      typeof body.payment_intent_id === 'string' ? body.payment_intent_id.trim() : '';

    if (!paymentIntentId) {
      return NextResponse.json({ success: false, error: 'Missing payment reference.' }, { status: 422 });
    }

    const appointment = await getAppointmentForPayment(appointmentId, token);
    if (!appointment) {
      return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 403 });
    }

    const result = await completeAppointmentPaymentIntent(appointment, paymentIntentId);
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 422 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('payment complete', error);
    return NextResponse.json(
      { success: false, error: 'Payment verification failed.' },
      { status: 500 }
    );
  }
}