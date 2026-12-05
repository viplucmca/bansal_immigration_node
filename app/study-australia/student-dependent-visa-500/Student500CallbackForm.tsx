'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import PhoneField from '@/components/forms/PhoneField';

export function Student500CallbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dial, setDial] = useState('+61');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage('');

    if (honeypot) {
      setSubmitted(true);
      return;
    }

    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!phone.trim()) {
      setErrorMessage('Please enter a valid phone number.');
      return;
    }

    if (!message.trim()) {
      setErrorMessage('Please enter a short message.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: `${dial} ${phone.trim()}`,
          subject: 'Callback Request: Student Dependent Visa (Subclass 500)',
          message: message.trim(),
          form_source: 'student_dependent_500_callback',
          form_variant: 'callback',
          website_honeypot: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      } else {
        setErrorMessage(
          data.message || 'Unable to send your request right now. Please call +61 3 9602 1330.'
        );
      }
    } catch {
      setErrorMessage('Network error. Please call +61 3 9602 1330 or try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fcard">
      <h2>Request a call back</h2>
      <p className="sub">Get expert help with your family&apos;s Student visa</p>

      {submitted ? (
        <div className="form-ok" role="status">
          Thank you. Our team has received your request and will contact you shortly.
        </div>
      ) : (
        <form className="fld" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
          />
          <label htmlFor="s500-fn">
            Full Name *
            <input
              id="s500-fn"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label htmlFor="s500-fe">
            Email Address *
            <input
              id="s500-fe"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label htmlFor="s500-fp">
            Phone number *
            <span className="phone-field">
              <PhoneField
                id="s500-fp"
                required
                autoDetect={false}
                showIsoCode
                dial={dial}
                onDialChange={setDial}
                value={phone}
                onValueChange={setPhone}
                selectClassName="hp-phone-btn !w-auto"
                inputClassName="w-full flex-1"
              />
            </span>
          </label>
          <label htmlFor="s500-fm">
            Message *
            <textarea
              id="s500-fm"
              rows={3}
              placeholder="How can we help?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>

          {errorMessage ? (
            <p className="form-err" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <button type="submit" className="btn btn-primary block" disabled={loading}>
            {loading ? 'Sending...' : 'Request a call back'}
            <span className="i s20 go" aria-hidden="true">
              <ArrowRight strokeWidth={1.75} />
            </span>
          </button>
        </form>
      )}
    </div>
  );
}
