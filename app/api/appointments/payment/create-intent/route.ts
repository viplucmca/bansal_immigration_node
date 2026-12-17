import { NextRequest, NextResponse } from 'next/server';
import {
  canProcessPayment,
  getAppointmentForPayment,
} from '@/lib/appointment/appointmentPayment';
import { createAppointmentPaymentIntent } from '@/lib/appointment/stripePayment';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const appointmentId = Number(body.appointment_id);
    const token = typeof body.token === 'string' ? body.token : '';

    const appointment = await getAppointmentForPayment(appointmentId, token);
    if (!appointment) {
      return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 403 });
    }

    if (!(await canProcessPayment(appointment))) {
      return NextResponse.json(
        { success: false, error: 'Payment for this appointment is not required or was already completed.' },
        { status: 422 }
      );
    }

    const result = await createAppointmentPaymentIntent(appointment);
    if ('error' in result) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 });
    }

    return NextResponse.json({ success: true, client_secret: result.clientSecret });
  } catch (error) {
    console.error('payment create-intent', error);
    return NextResponse.json(
      { success: false, error: 'Error creating payment. Please try again.' },
      { status: 500 }
    );
  }
}