'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PhoneField from '@/components/forms/PhoneField';
import { TurnstileField, useTurnstileSiteKey } from '@/components/forms/TurnstileField';
import { fieldInput, fieldLabel, focusRing } from '@/components/ui/brand';
import { trackEvent } from '@/lib/analytics/events';

const URGENT_HELP_OPTIONS = [
  'Visa refused or cancelled',
  'Review or tribunal deadline',
  'Cancellation notice (NOICC)',
  'Something else urgent',
];

const btnUrgent = `inline-flex w-full items-center justify-center gap-2 min-h-12 px-6 rounded-xl font-bold text-white bg-[#c9184a] hover:bg-[#b01542] shadow-sm transition-colors text-base ${focusRing}`;

export default function UrgentCallbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dial, setDial] = useState('+61');
  const [phone, setPhone] = useState('');
  const [decisionDate, setDecisionDate] = useState('');
  const [help, setHelp] = useState(URGENT_HELP_OPTIONS[0]);
  const [honeypot, setHoneypot] = useState('');
  const turnstileSiteKey = useTurnstileSiteKey();
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (honeypot) {
      window.location.href = '/contact/thank-you?source=urgent';
      return;
    }
    if (!name.trim()) return setError('Please enter your name.');
    if (!email.trim() || !email.includes('@')) return setError('Please enter a valid email address.');
    if (phone.replace(/\D/g, '').length < 6) return setError('Please enter a valid phone number.');
    if (turnstileSiteKey && !turnstileToken) return setError('Please complete the security check before sending.');
    setLoading(true);
    const dateLine = decisionDate.trim() ? `Decision letter date: ${decisionDate.trim()}\n` : '';
    try {
      const res = await fetch('/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: `${dial} ${phone.trim()}`,
          subject: help,
          message: `${dateLine}Urgent callback from home page.\nHelp topic: ${help}`,
          form_source: 'homepage_urgent',
          form_variant: 'urgent_callback',
          urgent: true,
          website_honeypot: honeypot,
          cf_turnstile_response: turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        trackEvent('urgent_callback_submit', { help_topic: help });
        window.location.href = '/contact/thank-you?source=urgent';
        return;
      }
      setTurnstileToken('');
      setTurnstileKey((key) => key + 1);
      setError(data.message || 'We could not send your request. Please call +61 3 9602 1330.');
    } catch {
      setTurnstileToken('');
      setTurnstileKey((key) => key + 1);
      setError('Connection problem. Please call +61 3 9602 1330.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl bg-white border border-slate-200/80 shadow-lg p-6 sm:p-8">
      <div className="space-y-4">
        <div>
          <label htmlFor="urgent-name" className={fieldLabel}>
            Full name <span className="text-[#c9184a]" aria-hidden="true">*</span>
          </label>
          <input
            id="urgent-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldInput}
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="urgent-email" className={fieldLabel}>
            Email address <span className="text-[#c9184a]" aria-hidden="true">*</span>
          </label>
          <input
            id="urgent-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldInput}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="urgent-phone" className={fieldLabel}>
            Phone number <span className="text-[#c9184a]" aria-hidden="true">*</span>
          </label>
          <PhoneField
            id="urgent-phone"
            required
            dial={dial}
            onDialChange={setDial}
            value={phone}
            onValueChange={setPhone}
            selectClassName={`${fieldInput} !w-auto`}
            inputClassName={fieldInput}
          />
        </div>

        <div>
          <label htmlFor="urgent-decision-date" className={fieldLabel}>
            Date on your decision letter <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="urgent-decision-date"
            type="date"
            value={decisionDate}
            onChange={(e) => setDecisionDate(e.target.value)}
            className={fieldInput}
          />
        </div>

        <div>
          <label htmlFor="urgent-help" className={fieldLabel}>
            I need help with <span className="text-[#c9184a]" aria-hidden="true">*</span>
          </label>
          <select
            id="urgent-help"
            required
            value={help}
            onChange={(e) => setHelp(e.target.value)}
            className={`${fieldInput} cursor-pointer`}
          >
            {URGENT_HELP_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          name="website_honeypot"
        />

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        )}

        <TurnstileField resetKey={turnstileKey} onToken={setTurnstileToken} />

        <button type="submit" disabled={loading} className={`${btnUrgent} disabled:opacity-60`}>
          {loading ? 'Sending...' : 'Request an urgent call back'}
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500 leading-relaxed">
        We use your details only to contact you about your enquiry. See our{' '}
        <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-slate-800">
          privacy policy
        </Link>
        . Sent to our staff with an URGENT label.
      </p>
    </form>
  );
}