'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { loadStripe } from '@stripe/stripe-js';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { enquiryLabel } from '@/lib/admin/appointments';

type Summary = {
  id: number;
  fullName: string;
  email: string;
  enquiryType: string;
  displayWhen: string;
  amount: number;
  token: string;
  stripePublishableKey: string;
};

function PayForm({ summary }: { summary: Summary }) {
  const stripe = useStripe();
  const elements = useElements();
  const [postcode, setPostcode] = useState('');
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const payLabel = `Pay $${summary.amount.toFixed(2)} AUD`;

  const ensureIntent = async (): Promise<string | null> => {
    if (clientSecret) return clientSecret;
    const res = await fetch('/api/appointments/payment/create-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        appointment_id: summary.id,
        token: summary.token,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.client_secret) {
      setError(data.error || 'Could not start payment.');
      return null;
    }
    setClientSecret(data.client_secret);
    return data.client_secret as string;
  };

  const handlePay = async () => {
    setError('');
    if (!stripe || !elements) return;
    if (!/^\d{4}$/.test(postcode.trim())) {
      setError('Please enter a valid 4-digit Australian postcode.');
      return;
    }

    setLoading(true);
    try {
      const secret = await ensureIntent();
      if (!secret) {
        setLoading(false);
        return;
      }

      const card = elements.getElement(CardElement);
      if (!card) {
        setError('Card form is not ready. Please refresh and try again.');
        setLoading(false);
        return;
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(secret, {
        payment_method: {
          card,
          billing_details: {
            name: summary.fullName,
            email: summary.email,
            address: { postal_code: postcode.trim(), country: 'AU' },
          },
        },
      });

      if (confirmError) {
        setError(confirmError.message || 'Payment failed.');
        setLoading(false);
        return;
      }

      if (paymentIntent?.status === 'succeeded') {
        const completeRes = await fetch('/api/appointments/payment/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            appointment_id: summary.id,
            token: summary.token,
            payment_intent_id: paymentIntent.id,
          }),
        });
        const completeData = await completeRes.json().catch(() => ({}));
        if (!completeRes.ok || !completeData.success) {
          setError(completeData.error || 'Payment went through but confirmation failed. Please contact us.');
          setLoading(false);
          return;
        }

        const q = new URLSearchParams({
          token: summary.token,
          payment_intent: paymentIntent.id,
        });
        window.location.assign(`/book-an-appointment/payment/${summary.id}/success?${q.toString()}`);
        return;
      }

      setError('Payment was not completed. Please try again.');
    } catch {
      setError('Payment processing error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
  <>
      <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="postcode">
        Postcode
      </label>
      <input
        id="postcode"
        inputMode="numeric"
        maxLength={4}
        pattern="[0-9]{4}"
        className="mb-4 w-full rounded-md border border-slate-300 px-3 py-2"
        placeholder="e.g. 3000"
        value={postcode}
        onChange={(e) => setPostcode(e.target.value)}
      />

      <label className="mb-2 block text-sm font-medium text-slate-700">Card details</label>
      <div className="mb-6 rounded-md border border-slate-300 bg-white p-3">
        <CardElement
          options={{
            style: {
              base: { fontSize: '16px', color: '#32325d' },
            },
          }}
        />
      </div>

      <button
        type="button"
        onClick={() => void handlePay()}
        disabled={loading || !stripe}
        className="w-full rounded-lg bg-blue-600 py-3 text-lg font-bold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? 'Processing…' : payLabel}
      </button>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      <p className="mt-3 text-center text-xs text-slate-500">
        Secure payment powered by Stripe (sandbox when using test keys)
      </p>
    </>
  );
}

export function PaymentCheckoutClient({ summary }: { summary: Summary }) {
  const [stripeError, setStripeError] = useState('');
  const stripePromise = useMemo(() => {
    if (!summary.stripePublishableKey) {
      return null;
    }
    return loadStripe(summary.stripePublishableKey);
  }, [summary.stripePublishableKey]);

  useEffect(() => {
    if (!summary.stripePublishableKey) {
      setStripeError(
        'Stripe is not configured. Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY (test key) to your environment.'
      );
    }
  }, [summary.stripePublishableKey]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Complete your payment</h1>
        <p className="mt-2 text-slate-600">Secure payment for your immigration consultation</p>
      </div>

      <div className="mb-6 rounded-lg border-l-4 border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Important:</strong> Your appointment is not confirmed until payment is completed.
      </div>

      <div className="mb-6 rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 text-xl font-semibold">Appointment details</h2>
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">Client</dt>
            <dd className="font-medium">{summary.fullName}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd className="font-medium">{summary.email}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Consultation</dt>
            <dd className="font-medium">{enquiryLabel(summary.enquiryType)}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Date &amp; time</dt>
            <dd className="font-medium">{summary.displayWhen}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-md">
        <div className="mb-6 flex items-center justify-between rounded-lg bg-blue-50 p-4">
          <span className="text-lg font-medium">{enquiryLabel(summary.enquiryType)} consultation</span>
          <span className="text-2xl font-bold text-blue-600">
            ${summary.amount.toFixed(2)} <span className="text-sm font-semibold text-slate-500">AUD incl GST</span>
          </span>
        </div>

        {stripePromise && !stripeError ? (
          <Elements stripe={stripePromise}>
            <PayForm summary={summary} />
          </Elements>
        ) : (
          <p className="text-sm text-red-600">{stripeError}</p>
        )}

        <Link href="/book-an-appointment" className="mt-6 block text-center text-sm text-slate-500 hover:text-slate-700">
          ← Back to booking
        </Link>
      </div>
    </div>
  );
}