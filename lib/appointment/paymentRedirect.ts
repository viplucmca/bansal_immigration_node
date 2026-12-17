import { appointmentApiBase } from '@/lib/appointment/laravelApi';

/** Where paid bookings go after `/api/appointments/book` (matches Laravel `payments.show` redirect). */
export function buildPaymentRedirectUrl(appointmentId: number, confirmationToken: string): string {
  const target = (process.env.APPOINTMENT_PAYMENT_TARGET || 'next').toLowerCase();
  const token = encodeURIComponent(confirmationToken);

  if (target === 'laravel') {
    return `${appointmentApiBase()}/payments/${appointmentId}?token=${token}`;
  }

  return `/book-an-appointment/payment/${appointmentId}?token=${token}`;
}