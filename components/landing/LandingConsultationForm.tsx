'use client';

import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { TurnstileField, useTurnstileSiteKey } from '@/components/forms/TurnstileField';

const VISA_OPTIONS = [
  'Student Visa (500)',
  'Skilled Independent (189)',
  'Skilled Nominated (190)',
  'Skilled Regional (491)',
  'Partner Visa (820/801)',
  'Partner Visa (309/100)',
  'Visitor Visa',
  'Business Visa',
  'Appeal/Refusal',
  'Other',
] as const;

const DIAL_CODES = [
  { value: '+61', label: '🇦🇺 +61' },
  { value: '+1', label: '🇺🇸 +1' },
  { value: '+44', label: '🇬🇧 +44' },
  { value: '+91', label: '🇮🇳 +91' },
  { value: '+64', label: '🇳🇿 +64' },
  { value: '+65', label: '🇸🇬 +65' },
] as const;

function readUtm(): { utm_source: string; utm_medium: string; utm_campaign: string } {
  if (typeof window === 'undefined') {
    return { utm_source: '', utm_medium: '', utm_campaign: '' };
  }
  const params = new URLSearchParams(window.location.search);
  const fromUrl = {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
  };
  if (fromUrl.utm_source || fromUrl.utm_medium || fromUrl.utm_campaign) {
    sessionStorage.setItem('landing_utm', JSON.stringify(fromUrl));
    return fromUrl;
  }
  try {
    return JSON.parse(sessionStorage.getItem('landing_utm') || '{}');
  } catch {
    return { utm_source: '', utm_medium: '', utm_campaign: '' };
  }
}

export default function LandingConsultationForm() {
  const turnstileSiteKey = useTurnstileSiteKey();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dial, setDial] = useState('+61');
  const [phone, setPhone] = useState('');
  const [visaType, setVisaType] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [utm, setUtm] = useState({ utm_source: '', utm_medium: '', utm_campaign: '' });

  useEffect(() => {
    setUtm(readUtm());
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setStatus('success');
      setFeedback('Thank you! We will contact you within 24 hours.');
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setStatus('error');
      setFeedback('Please complete the security check.');
      return;
    }

    setStatus('loading');
    setFeedback('');
    const fullPhone = `${dial} ${phone}`.trim();
    const messageParts = [
      'Free consultation request from landing page.',
      visaType ? `Visa type: ${visaType}.` : '',
      utm.utm_source ? `utm_source=${utm.utm_source}` : '',
      utm.utm_medium ? `utm_medium=${utm.utm_medium}` : '',
      utm.utm_campaign ? `utm_campaign=${utm.utm_campaign}` : '',
    ].filter(Boolean);

    try {
      const res = await fetch('/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: fullPhone,
          subject: 'Free Consultation Request - Google Ads Landing',
          message: messageParts.join(' '),
          form_source: 'google-ads-landing',
          form_variant: 'modern',
          website_honeypot: honeypot,
          cf_turnstile_response: turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setStatus('success');
        setFeedback(data.message || 'Thank you! We will contact you within 24 hours.');
        setName('');
        setEmail('');
        setPhone('');
        setVisaType('');
        setTurnstileToken('');
        setTurnstileKey((k) => k + 1);
        return;
      }
      setStatus('error');
      setFeedback(data.message || 'Something went wrong. Please call +61 3 9602 1330.');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again or call +61 3 9602 1330.');
    }
  };

  return (
    <form className="space-y-3" id="consultation-form" onSubmit={onSubmit}>
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} aria-hidden />

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
        <input type="text" name="name" required className="form-input text-sm py-2" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
        <input type="email" name="email" required className="form-input text-sm py-2" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
        <div className="flex gap-2">
          <select name="country_code" className="form-input text-sm py-2 w-[120px] shrink-0" value={dial} onChange={(e) => setDial(e.target.value)}>
            {DIAL_CODES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <input type="tel" name="phone" required className="form-input text-sm py-2 flex-1 min-w-0" placeholder="400 000 000" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Visa Type Interested In</label>
        <select name="visa_type" className="form-input text-sm py-2" value={visaType} onChange={(e) => setVisaType(e.target.value)}>
          <option value="">Select visa type</option>
          {VISA_OPTIONS.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </div>

      {turnstileSiteKey ? <TurnstileField resetKey={turnstileKey} onToken={setTurnstileToken} eager /> : null}

      <button type="submit" className="cta-button w-full text-center py-2.5 text-sm" disabled={status === 'loading'}>
        <Send className="w-4 h-4 mr-2 inline-block shrink-0" aria-hidden />
        {status === 'loading' ? 'Sending…' : 'Get Free Consultation Now'}
      </button>

      {feedback ? (
        <p className={`text-xs text-center ${status === 'error' ? 'text-red-600' : 'text-green-700'}`} role="status">
          {feedback}
        </p>
      ) : (
        <p className="text-xs text-gray-500 text-center mt-2">By submitting, you agree to our privacy policy. We&apos;ll respond within 24 hours.</p>
      )}
    </form>
  );
}