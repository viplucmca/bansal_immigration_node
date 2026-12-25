import Stripe from 'stripe';
import type { RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';
import type { PaymentAppointment } from '@/lib/appointment/appointmentPayment';
import { sendBookingConfirmationEmail } from '@/lib/appointment/confirmationEmail';
import { pushAppointmentToCrmAfterResponse } from '@/lib/crm/pushAppointment';

let stripeClient: Stripe | null = null;

export function getStripeSecretKey(): string | null {
  const key = process.env.STRIPE_SECRET?.trim();
  return key || null;
}

export function getStripePublishableKey(): string | null {
  return process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || process.env.STRIPE_KEY?.trim() || null;
}

export function getStripeClient(): Stripe | null {
  const secret = getStripeSecretKey();
  if (!secret) return null;
  if (!stripeClient) {
    stripeClient = new Stripe(secret);
  }
  return stripeClient;
}

export async function createAppointmentPaymentIntent(
  appointment: PaymentAppointment
): Promise<{ clientSecret: string } | { error: string }> {
  const stripe = getStripeClient();
  if (!stripe) {
    return { error: 'Stripe is not configured. Add STRIPE_SECRET to your environment.' };
  }

  const finalAmount = appointment.finalAmount > 0 ? appointment.finalAmount : appointment.amount;
  if (finalAmount <= 0) {
    return { error: 'This appointment does not require payment.' };
  }

  const amountCents = Math.round(finalAmount * 100);

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountCents,
      currency: 'aud',
      metadata: {
        appointment_id: String(appointment.id),
      },
      description: `Immigration consultation for ${appointment.fullName}`,
      receipt_email: appointment.email,
    });

    const db = getDb();
    const [existing] = await db.execute<RowDataPacket[]>(
      `SELECT id FROM payments WHERE appointment_id = ? ORDER BY id DESC LIMIT 1`,
      [appointment.id]
    );

    if (existing[0]?.id) {
      await db.execute(
        `UPDATE payments SET stripe_payment_intent_id = ?, amount = ?, currency = 'aud', status = 'pending',
         discount_amount = 0, final_amount = ?, updated_at = NOW() WHERE id = ?`,
        [paymentIntent.id, appointment.amount, finalAmount, existing[0].id]
      );
    } else {
      await db.execute(
        `INSERT INTO payments (
           appointment_id, stripe_payment_intent_id, amount, currency, status,
           discount_amount, final_amount, created_at, updated_at
         ) VALUES (?, ?, ?, 'aud', 'pending', 0, ?, NOW(), NOW())`,
        [appointment.id, paymentIntent.id, appointment.amount, finalAmount]
      );
    }

    if (!paymentIntent.client_secret) {
      return { error: 'Could not start payment. Please try again.' };
    }

    return { clientSecret: paymentIntent.client_secret };
  } catch (err) {
    console.error('stripe createPaymentIntent', err);
    return { error: 'Payment processing error. Please try again.' };
  }
}

export async function completeAppointmentPaymentIntent(
  appointment: PaymentAppointment,
  paymentIntentId: string
): Promise<{ success: true } | { success: false; error: string }> {
  const stripe = getStripeClient();
  if (!stripe) {
    return { success: false, error: 'Stripe is not configured.' };
  }

  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== 'succeeded') {
      return { success: false, error: 'Payment not completed.' };
    }

    const metaId = paymentIntent.metadata?.appointment_id;
    if (metaId && String(appointment.id) !== String(metaId)) {
      return { success: false, error: 'Payment does not match this appointment.' };
    }

    const db = getDb();
    const [payments] = await db.execute<RowDataPacket[]>(
      `SELECT id, amount, final_amount, discount_amount, promo_code FROM payments
       WHERE appointment_id = ? AND stripe_payment_intent_id = ? LIMIT 1`,
      [appointment.id, paymentIntentId]
    );

    const payment = payments[0];
    if (!payment) {
      return { success: false, error: 'Payment record not found.' };
    }

    const alreadyPaid = appointment.status === 'paid';

    await db.execute(
      `UPDATE payments SET status = 'succeeded', payment_method = 'card', paid_at = NOW(), updated_at = NOW()
       WHERE id = ?`,
      [payment.id]
    );

    await db.execute(
      `UPDATE enhanced_appointments SET is_paid = 1, amount = ?, discount_amount = ?, final_amount = ?,
       status = 'paid', confirmed_at = NOW(), updated_at = NOW() WHERE id = ?`,
      [
        payment.amount ?? appointment.amount,
        payment.discount_amount ?? 0,
        payment.final_amount ?? appointment.finalAmount,
        appointment.id,
      ]
    );

    if (!alreadyPaid) {
      await sendBookingConfirmationEmail(appointment.id).catch((error) => {
        console.error('paid booking confirmation email', error);
      });
      pushAppointmentToCrmAfterResponse(appointment.id, 'confirmed');
    }

    return { success: true };
  } catch (err) {
    console.error('stripe completePaymentIntent', err);
    return { success: false, error: 'Payment verification failed.' };
  }
}