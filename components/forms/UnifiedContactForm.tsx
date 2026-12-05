'use client';

import React, { useId, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PhoneField from '@/components/forms/PhoneField';
import { TurnstileField, useTurnstileSiteKey } from '@/components/forms/TurnstileField';

interface UnifiedContactFormProps {
  formSource?: string;
  formVariant?: 'standard' | 'full' | 'compact' | 'call_back' | 'celebrity';
  showPhone?: boolean;
  showSubject?: boolean;
  formTitle?: string;
  formSubtitle?: string;
  /** When false, keep the initial +61 default (matches homepage / preview). */
  phoneAutoDetect?: boolean;
}

export default function UnifiedContactForm({
  formSource = 'default',
  formVariant = 'standard',
  showPhone = true,
  showSubject = true,
  formTitle = 'Request Call Back',
  formSubtitle,
  phoneAutoDetect = false,
}: UnifiedContactFormProps) {
  const previewLead =
    formVariant === 'call_back' || (formVariant === 'full' && !formTitle);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [dial, setDial] = useState('+61');
  const [national, setNational] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');
  const turnstileSiteKey = useTurnstileSiteKey();
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [honeypot, setHoneypot] = useState('');
  const honeypotId = useId();

  const reqMark = (
    <span className={previewLead ? 'text-red-700' : 'text-red-500'} aria-hidden="true">
      {' '}
      *
    </span>
  );

  const fieldInputCls = previewLead
    ? 'w-full'
    : 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-600 focus:border-brand-600 transition-colors';

  const labelCls = previewLead ? undefined : 'block text-sm font-medium text-gray-700 mb-2';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setStatus('success');
      setResponseMsg('Thank you! Your message has been sent successfully. We will contact you soon.');
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setStatus('error');
      setResponseMsg('Please complete the security check before sending.');
      return;
    }

    setStatus('loading');
    setResponseMsg('');

    try {
      const res = await fetch('/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          form_source: formSource,
          form_variant: formVariant,
          website_honeypot: honeypot,
          cf_turnstile_response: turnstileToken,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setStatus('success');
        setResponseMsg(data.message || 'Thank you! Your message has been sent successfully. We will contact you soon.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setNational('');
        setTurnstileToken('');
        setTurnstileKey((key) => key + 1);
      } else {
        setTurnstileToken('');
        setTurnstileKey((key) => key + 1);
        setStatus('error');
        setResponseMsg(data.message || 'There was an error submitting your request. Please try again or call us directly.');
      }
    } catch {
      setTurnstileToken('');
      setTurnstileKey((key) => key + 1);
      setStatus('error');
      setResponseMsg('Unable to connect to the server. Please call us directly at +61 3 9602 1330.');
    }
  };

  return (
    <div className="unified-contact-form-container">
      {formTitle && (
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-900">{formTitle}</h3>
          {formSubtitle && <p className="text-sm text-gray-600 mt-1">{formSubtitle}</p>}
        </div>
      )}

      {status === 'success' && (
        <div
          className={
            previewLead
              ? 'rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800 mb-4'
              : 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4'
          }
        >
          {responseMsg}
        </div>
      )}
      {status === 'error' && (
        <div className={previewLead ? 'hp-ferr mb-4' : 'bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4'}>
          {responseMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className={previewLead ? 'space-y-4' : 'space-y-6'}>
        <div className="hidden" aria-hidden="true">
          <label htmlFor={honeypotId}>Leave blank</label>
          <input
            type="text"
            id={honeypotId}
            name="website_honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>
            {previewLead ? 'Full name' : 'Full Name'}
            {reqMark}
          </label>
          <input
            type="text"
            autoComplete="name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={fieldInputCls}
            placeholder={previewLead ? 'Your name' : 'Enter your full name'}
          />
        </div>

        <div>
          <label className={labelCls}>
            {previewLead ? 'Email address' : 'Email Address'}
            {formVariant !== 'call_back' && reqMark}
          </label>
          <input
            type="email"
            autoComplete="email"
            required={formVariant !== 'call_back'}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={fieldInputCls}
            placeholder={previewLead ? 'you@example.com' : 'Enter your email address'}
          />
        </div>

        {showPhone && (
          <div>
            <label className={labelCls} htmlFor={`ucf-phone-${formSource}`}>
              {previewLead ? 'Phone number' : 'Phone Number'}
              {reqMark}
            </label>
            <PhoneField
              id={`ucf-phone-${formSource}`}
              required
              autoDetect={phoneAutoDetect}
              dial={dial}
              onDialChange={(d) => {
                setDial(d);
                setFormData((f) => ({ ...f, phone: f.phone ? `${d} ${national}` : '' }));
              }}
              value={national}
              onValueChange={(v) => {
                setNational(v);
                setFormData((f) => ({ ...f, phone: v ? `${dial} ${v}` : '' }));
              }}
              showIsoCode={previewLead}
              selectClassName={
                previewLead ? 'hp-phone-btn !w-auto' : 'px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 focus:ring-brand-600 focus:border-brand-600'
              }
              inputClassName={previewLead ? 'w-full flex-1' : fieldInputCls}
            />
          </div>
        )}

        {showSubject && (
          <div>
            <label className={labelCls}>
              Subject
              {!['compact', 'call_back', 'celebrity'].includes(formVariant) && reqMark}
            </label>
            <input
              type="text"
              required={!['compact', 'call_back', 'celebrity'].includes(formVariant)}
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className={fieldInputCls}
              placeholder="What can we help you with?"
            />
          </div>
        )}

        <div>
          <label className={labelCls}>
            Message
            {reqMark}
          </label>
          <textarea
            required
            rows={previewLead ? 3 : 5}
            maxLength={5000}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={previewLead ? 'w-full resize-y min-h-[96px]' : `${fieldInputCls} resize-vertical`}
            placeholder={previewLead ? 'How can we help?' : 'Please describe your inquiry in detail...'}
          />
        </div>

        <TurnstileField resetKey={turnstileKey} onToken={setTurnstileToken} />

        <button
          type="submit"
          disabled={status === 'loading'}
          className={
            previewLead
              ? 'hp-btn-primary w-full disabled:opacity-60'
              : 'w-full bg-brand-700 text-white py-3 px-6 rounded-lg hover:bg-brand-800 focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 transition-colors font-medium disabled:opacity-50'
          }
        >
          {status === 'loading' ? 'Sending...' : previewLead ? 'Request a call back' : 'Send Message'}
          {previewLead && status !== 'loading' && <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />}
        </button>

        {previewLead && (
          <p className="hp-priv">
            We use your details only to contact you about your enquiry. See our{' '}
            <Link href="/privacy-policy">privacy policy</Link>.
          </p>
        )}
      </form>
    </div>
  );
}
