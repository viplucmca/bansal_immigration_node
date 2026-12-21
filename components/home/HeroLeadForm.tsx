'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import PhoneField from '@/components/forms/PhoneField';
import { TurnstileField, useTurnstileSiteKey } from '@/components/forms/TurnstileField';
import { btnPrimaryLight, fieldInput, fieldLabel, focusRing } from '@/components/ui/brand';
import { trackEvent } from '@/lib/analytics/events';
import { BOOKING_PAUSED_NOTICE, isOnlineBookingPaused } from '@/lib/appointment/bookingPause';

const HELP_OPTIONS = [
  'Study in Australia',
  'Skilled migration and permanent residency',
  'Partner or family visa',
  'Employer-sponsored visa',
  'Visitor visa',
  'Visa refused or cancelled',
  'Citizenship',
  'Something else',
];

type Props = {
  embedded?: boolean;
  location?: 'hero' | 'footer_final' | 'urgent_panel' | 'contact';
  /** Hide “Book an appointment online” under the hero form (home handoff layout). */
  showAppointmentFooter?: boolean;
  hideSubmitIcon?: boolean;
  /** Homepage preview: gold submit + fcard field chrome (parent supplies `.hp-fcard`). */
  preview?: boolean;
  /** Override submit button label (e.g. contact page uses “Submit”). */
  submitLabel?: string;
  /** Hide in-card title (e.g. contact page uses the section heading above). */
  hideHeader?: boolean;
};

export default function HeroLeadForm({
  embedded = false,
  location = 'hero',
  showAppointmentFooter = true,
  hideSubmitIcon = false,
  preview = false,
  submitLabel = 'Request a call back',
  hideHeader = false,
}: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dial, setDial] = useState('+61');
  const [phone, setPhone] = useState('');
  const [help, setHelp] = useState(HELP_OPTIONS[0]);
  const [honeypot, setHoneypot] = useState('');
  const turnstileSiteKey = useTurnstileSiteKey();
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (honeypot) {
      setDone(true);
      return;
    }
    if (!name.trim()) return setError('Please enter your name.');
    if (!email.trim() || !email.includes('@')) return setError('Please enter a valid email address.');
    if (phone.replace(/\D/g, '').length < 6) return setError('Please enter a valid phone number.');
    if (turnstileSiteKey && !turnstileToken) return setError('Please complete the security check before sending.');
    setLoading(true);
    try {
      const res = await fetch('/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: `${dial} ${phone.trim()}`,
          subject: `Callback Request: ${help}`,
          message:
            location === 'contact'
              ? `Visa / Service Enquiry: ${help}\nRequested from the contact page.`
              : `Visa / Service Enquiry: ${help}\nRequested from the home page.`,
          form_source:
            location === 'contact'
              ? 'contact_page'
              : location === 'footer_final'
                ? 'homepage_final'
                : 'homepage_hero',
          form_variant: 'callback',
          website_honeypot: honeypot,
          cf_turnstile_response: turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setDone(true);
        trackEvent('callback_submit', { form_location: location, help_topic: help });
        window.location.href = '/contact/thank-you?source=callback';
        return;
      } else {
        setTurnstileToken('');
        setTurnstileKey((key) => key + 1);
        setError(data.message || 'We could not send your request. Please call +61 3 9602 1330.');
      }
    } catch {
      setTurnstileToken('');
      setTurnstileKey((key) => key + 1);
      setError('Connection problem. Please call +61 3 9602 1330.');
    } finally {
      setLoading(false);
    }
  };

  if (done && !embedded) {
    return (
      <div
        className={
          preview
            ? 'text-center py-4'
            : 'rounded-2xl bg-white border border-slate-200 shadow-xl p-7 sm:p-8 text-center'
        }
        role="status"
      >
        <div
          className={
            preview
              ? 'hp-tile mx-auto rounded-full'
              : 'w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center'
          }
        >
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>
        <h2 className={preview ? 'mt-4' : 'mt-4 text-2xl font-extrabold text-brand-900'}>
          Thank you, {name.split(' ')[0] || 'we have it'}
        </h2>
        <p className="mt-2 text-[var(--hp-muted,theme(colors.slate.600))] leading-relaxed">
          A member of our team will call you on {dial} {phone}. Our hours are Monday to Friday, 9:30 am to 6:00 pm.
        </p>
      </div>
    );
  }

  const reqMark = preview ? null : (
    <span className="text-red-700" aria-hidden="true"> *</span>
  );

  return (
    <form
      onSubmit={submit}
      noValidate
      className={
        embedded || preview
          ? ''
          : 'rounded-2xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8'
      }
      aria-labelledby={embedded || hideHeader ? undefined : 'hero-form-title'}
    >
      {!embedded && !hideHeader && (
        <>
          <h2
            id="hero-form-title"
            className={preview ? undefined : 'text-2xl font-extrabold tracking-tight text-slate-900'}
          >
            Request a call back
          </h2>
          <p className={preview ? 'hp-fsub' : 'mt-1.5 text-sm text-slate-600'}>
            Tell us how to reach you. We reply within one business day.
          </p>
        </>
      )}

      <div className={`space-y-4 ${embedded || hideHeader ? '' : 'mt-6'}`}>
        <div>
          <label htmlFor={`hero-name-${location}`} className={preview ? undefined : fieldLabel}>
            Full name {reqMark}
          </label>
          <input
            id={`hero-name-${location}`}
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={preview ? 'w-full' : fieldInput}
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor={`hero-email-${location}`} className={preview ? undefined : fieldLabel}>
            Email ID {reqMark}
          </label>
          <input
            id={`hero-email-${location}`}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={preview ? 'w-full' : fieldInput}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor={`hero-phone-${location}`} className={preview ? undefined : fieldLabel}>
            Phone number {reqMark}
          </label>
          <PhoneField
            id={`hero-phone-${location}`}
            required
            autoDetect={false}
            showIsoCode={preview}
            dial={dial}
            onDialChange={setDial}
            value={phone}
            onValueChange={setPhone}
            selectClassName={preview ? 'hp-phone-btn !w-auto' : `${fieldInput} !w-auto`}
            inputClassName={preview ? 'w-full flex-1' : fieldInput}
          />
        </div>

        <div>
          <label htmlFor={`hero-help-${location}`} className={preview ? undefined : fieldLabel}>
            I need help with {reqMark}
          </label>
          <select
            id={`hero-help-${location}`}
            value={help}
            onChange={(e) => setHelp(e.target.value)}
            className={preview ? 'w-full cursor-pointer' : `${fieldInput} cursor-pointer`}
          >
            {HELP_OPTIONS.map((o) => (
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
          <p
            role="alert"
            className={
              preview
                ? 'hp-ferr'
                : 'rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-800'
            }
          >
            {error}
          </p>
        )}

        <TurnstileField resetKey={turnstileKey} onToken={setTurnstileToken} />

        <button
          type="submit"
          disabled={loading}
          className={`${preview ? 'hp-btn-primary' : btnPrimaryLight} w-full disabled:opacity-60`}
        >
          {loading ? 'Sending...' : submitLabel}
          {!loading && preview && <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />}
          {!loading && !preview && !hideSubmitIcon && <Phone className="w-4 h-4" aria-hidden="true" />}
        </button>
      </div>

      <p className={preview ? 'hp-priv' : 'mt-4 text-xs text-slate-500 leading-relaxed'}>
        We use your details only to contact you about your enquiry. See our{' '}
        <Link
          href="/privacy-policy"
          className={preview ? undefined : 'underline underline-offset-2 hover:text-slate-800'}
        >
          privacy policy
        </Link>
        .
      </p>
      {!embedded && showAppointmentFooter && (
        <p
          className={
            preview
              ? 'mt-4 pt-4 border-t border-[var(--hp-line)] text-sm text-[var(--hp-muted)] flex flex-wrap items-center gap-2'
              : 'mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600'
          }
        >
          {isOnlineBookingPaused() ? (
            <>
              {BOOKING_PAUSED_NOTICE}
            </>
          ) : (
            <>
              Prefer to choose a time?{' '}
              <Link
                href="/book-an-appointment"
                className={
                  preview
                    ? 'hp-tlink'
                    : `font-bold text-brand-800 hover:text-brand-950 inline-flex items-center gap-1 rounded ${focusRing}`
                }
              >
                Book an appointment online <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </>
          )}
        </p>
      )}
    </form>
  );
}
