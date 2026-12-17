import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  appointmentRequiresPayment,
  canProcessPayment,
  formatAppointmentDisplayDatetime,
  getAppointmentForPayment,
} from '@/lib/appointment/appointmentPayment';
import { getStripePublishableKey } from '@/lib/appointment/stripePayment';
import { PaymentCheckoutClient } from './PaymentCheckoutClient';

export const metadata: Metadata = {
  title: 'Complete payment | Book an appointment',
  robots: { index: false, follow: false },
};

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string }>;
};

export default async function AppointmentPaymentPage({ params, searchParams }: PageProps) {
  const { id: idRaw } = await params;
  const { token = '' } = await searchParams;
  const id = Number(idRaw);

  const appointment = await getAppointmentForPayment(id, token);
  if (!appointment) {
    notFound();
  }

  if (!appointmentRequiresPayment(appointment)) {
    notFound();
  }

  if (!(await canProcessPayment(appointment))) {
    notFound();
  }

  const amount = appointment.finalAmount > 0 ? appointment.finalAmount : appointment.amount;
  const publishableKey = getStripePublishableKey() || '';

  return (
    <main className="min-h-screen bg-slate-50">
      <PaymentCheckoutClient
        summary={{
          id: appointment.id,
          fullName: appointment.fullName,
          email: appointment.email,
          enquiryType: appointment.enquiryType,
          displayWhen: formatAppointmentDisplayDatetime(appointment),
          amount,
          token,
          stripePublishableKey: publishableKey,
        }}
      />
    </main>
  );
}