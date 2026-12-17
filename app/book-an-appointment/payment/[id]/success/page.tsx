import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatBookingReference } from '@/lib/appointment/storeBooking';
import {
  formatAppointmentDisplayDatetime,
  getAppointmentForPayment,
} from '@/lib/appointment/appointmentPayment';
import { completeAppointmentPaymentIntent } from '@/lib/appointment/stripePayment';

export const metadata: Metadata = {
  title: 'Payment successful | Book an appointment',
  robots: { index: false, follow: false },
};

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string; payment_intent?: string }>;
};

export default async function AppointmentPaymentSuccessPage({ params, searchParams }: PageProps) {
  const { id: idRaw } = await params;
  const { token = '', payment_intent: paymentIntentId = '' } = await searchParams;
  const id = Number(idRaw);

  const appointment = await getAppointmentForPayment(id, token);
  if (!appointment) {
    notFound();
  }

  if (paymentIntentId.trim()) {
    await completeAppointmentPaymentIntent(appointment, paymentIntentId.trim());
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-lg rounded-xl bg-white p-8 text-center shadow-md">
        <h1 className="text-2xl font-bold text-slate-900">Payment successful</h1>
        <p className="mt-3 text-slate-600">
          Thank you, {appointment.fullName}. Your consultation on{' '}
          {formatAppointmentDisplayDatetime(appointment)} is confirmed.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Reference {formatBookingReference(appointment.id)}
        </p>
        <p className="mt-2 text-sm text-slate-500">A confirmation email will be sent to {appointment.email}.</p>
        <Link
          href="/book-an-appointment"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Back to booking page
        </Link>
      </div>
    </main>
  );
}