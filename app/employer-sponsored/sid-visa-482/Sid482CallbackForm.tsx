'use client';

import { useState, type FormEvent } from 'react';
import PhoneField from '@/components/forms/PhoneField';

export function Sid482CallbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dial, setDial] = useState('+61');
  const [phone, setPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: `${dial} ${phone.trim()}`,
          subject: 'Callback Request: Skills in Demand Visa (Subclass 482)',
          message: 'Callback requested from Skills in Demand (Subclass 482) page.',
          form_source: 'sid_visa_482_callback',
          form_variant: 'callback',
          website_honeypot: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || 'Unable to submit your request right now. Please call us directly.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setError('Network error. Please try again or call +61 3 9602 1330.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fcard">
      {submitted ? (
        <div className="py-4 text-center">
          <h3 className="text-[22px] font-bold text-[#102640]">Request received</h3>
          <p className="mt-2 text-[15px] text-[#4A5B73]">
            Thank you, {name.trim()}. Our registered migration team will call you back shortly.
          </p>
        </div>
      ) : (
        <form className="fld" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            name="website_honeypot"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
          />
          <label htmlFor="fn">
            Full name *
            <input
              id="fn"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label htmlFor="fe">
            Email address *
            <input
              id="fe"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label htmlFor="fp">
            Phone number *
            <div className="ph">
              <PhoneField
                id="fp"
                required
                autoDetect={false}
                showIsoCode
                dial={dial}
                onDialChange={setDial}
                value={phone}
                onValueChange={setPhone}
                selectClassName="hp-phone-btn"
              />
            </div>
          </label>
          {error ? (
            <p className="text-[14px] font-medium text-[#B3261E]" role="alert">
              {error}
            </p>
          ) : null}
          <button className="btn btn-primary block" type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Request a call back'}{' '}
            <span className="i s20 go" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </button>
        </form>
      )}
    </div>
  );
}
