'use client';

import { useState, type FormEvent } from 'react';
import PhoneField from '@/components/forms/PhoneField';

interface MigrateCallbackFormProps {
  subject?: string;
  message?: string;
  formSource?: string;
}

export function MigrateCallbackForm({
  subject = 'Callback Request: Skilled Migration (189, 190, 491)',
  message = 'Callback requested from Skilled Migration (/migrate-to-australia) page.',
  formSource = 'migrate_to_australia_callback',
}: MigrateCallbackFormProps = {}) {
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
          subject,
          message,
          form_source: formSource,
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
    <section className="cb" aria-labelledby="cb-h">
      <div className="cb-wrap">
        <div className="cb-box">
          <h2 id="cb-h">Request a call back</h2>
          {submitted ? (
            <div className="py-2">
              <p className="text-[17px] font-bold text-[#0d2a4b]">Request received</p>
              <p className="mt-1 text-[15px] text-[#33445c]">
                Thank you, {name.trim()}. Our registered migration team will call you back shortly.
              </p>
            </div>
          ) : (
            <form className="fld cb-form" onSubmit={handleSubmit} noValidate>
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
                <div className="cb-ph">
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
                    inputClassName=""
                  />
                </div>
              </label>
              <button className="btn btn-primary cb-submit" type="submit" disabled={submitting}>
                {submitting ? 'Sending...' : 'Request a call back'}
              </button>
              {error ? (
                <p className="form-err" role="alert" style={{ gridColumn: '1 / -1' }}>
                  {error}
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
