'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getEffectiveEnquiryTypeForBooking } from '@/lib/appointment/enquiryType';
import { TurnstileField, useTurnstileSiteKey } from '@/components/forms/TurnstileField';

type OfficeOption = 'Melbourne' | 'Adelaide';
type MeetingOption = 'Phone call' | 'In person' | 'Video call';
type LanguageOption = 'English' | 'Hindi' | 'Punjabi';
type ServiceKey = 'free' | 'advice' | 'overseas';

interface SlotOption {
  value: string;
  label: string;
}

const DEFAULT_TIME_SLOTS: SlotOption[] = [
  { value: '09:30', label: '9:30 am' },
  { value: '10:30', label: '10:30 am' },
  { value: '11:30', label: '11:30 am' },
  { value: '12:30', label: '12:30 pm' },
  { value: '13:30', label: '1:30 pm' },
  { value: '14:30', label: '2:30 pm' },
  { value: '15:30', label: '3:30 pm' },
  { value: '16:30', label: '4:30 pm' },
  { value: '17:30', label: '5:30 pm' },
];

const TOPIC_OPTIONS: Array<{ label: string; apiServiceType: string }> = [
  { label: 'Skilled migration (189, 190, 491)', apiServiceType: 'permanent-residency' },
  { label: 'Employer-sponsored visas (482, 186)', apiServiceType: 'employer-sponsored-visas' },
  { label: 'Student visas (500) and Temporary Graduate (485)', apiServiceType: 'education-visa' },
  { label: 'Partner and family visas', apiServiceType: 'family-visas' },
  { label: 'Visa refusal, cancellation or review (ART)', apiServiceType: 'complex-matters' },
  { label: 'Citizenship', apiServiceType: 'citizenship' },
  { label: 'Something else', apiServiceType: 'permanent-residency' },
];

const SERVICE_META: Record<
  ServiceKey,
  {
    name: string;
    fee: string;
    isPaid: boolean;
    specificService: string;
    description: string;
  }
> = {
  free: {
    name: 'Migration Consultation',
    fee: 'Free',
    isPaid: false,
    specificService: 'consultation',
    description:
      'Up to 10 minutes by phone or in person. Only for clients currently in Australia. One free consultation per client.',
  },
  advice: {
    name: 'Migration Advice',
    fee: '$150',
    isPaid: true,
    specificService: 'paid-consultation',
    description:
      'A full appointment for most visa matters, including ART, visa cancellation and protection visas, or anything that needs more than 10 minutes.',
  },
  overseas: {
    name: 'Overseas Applicant Enquiry',
    fee: '$150',
    isPaid: true,
    specificService: 'paid-consultation',
    description:
      'For applicants outside Australia. Send your resume and questions beforehand so we can review them before the call.',
  },
};

function getTomorrowYmd(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function getOfficeApiValue(office: OfficeOption): 'melbourne' | 'adelaide' {
  return office === 'Adelaide' ? 'adelaide' : 'melbourne';
}

function getMeetingApiValue(meet: MeetingOption): 'phone' | 'in-person' | 'video-call' {
  if (meet === 'In person') return 'in-person';
  if (meet === 'Video call') return 'video-call';
  return 'phone';
}

function getLanguageApiValue(lang: LanguageOption): 'english' | 'hindi' | 'punjabi' {
  if (lang === 'Hindi') return 'hindi';
  if (lang === 'Punjabi') return 'punjabi';
  return 'english';
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <span className="i s20 go" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

function ArrowLeftIcon() {
  return (
    <span className="i s20" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
    </span>
  );
}

function PhoneIcon() {
  return (
    <span className="i s20" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    </span>
  );
}

export function BookingWizardClient() {
  const [step, setStep] = useState<number>(1);
  const [office, setOffice] = useState<OfficeOption>('Melbourne');
  const [meet, setMeet] = useState<MeetingOption>('Phone call');
  const [lang, setLang] = useState<LanguageOption>('English');
  const [svc, setSvc] = useState<ServiceKey>('free');
  const [topic, setTopic] = useState<string>(TOPIC_OPTIONS[0].label);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+61');
  const [phone, setPhone] = useState('');
  const [whereNow, setWhereNow] = useState<'In Australia' | 'Outside Australia'>('In Australia');
  const [date, setDate] = useState('');
  const [time, setTime] = useState(DEFAULT_TIME_SLOTS[0].label);
  const [adviser, setAdviser] = useState('No preference');
  const [currentVisa, setCurrentVisa] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [blockedDateError, setBlockedDateError] = useState('');
  const [timeSlots, setTimeSlots] = useState<SlotOption[]>(DEFAULT_TIME_SLOTS);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState(
    'Thank you. An adviser will email you to confirm your time, usually within one business day.'
  );

  const [honeypot, setHoneypot] = useState('');
  const turnstileSiteKey = useTurnstileSiteKey();
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);

  const minDate = getTomorrowYmd();
  const isVideo = meet === 'Video call';
  const activeService = SERVICE_META[svc];

  const handleMeetingChange = (nextMeet: MeetingOption) => {
    setMeet(nextMeet);
    if (nextMeet === 'Video call' && svc === 'free') {
      setSvc('advice');
    }
  };

  useEffect(() => {
    if (!date) return;

    let cancelled = false;
    const officeApi = getOfficeApiValue(office);
    const topicObj = TOPIC_OPTIONS.find((t) => t.label === topic) || TOPIC_OPTIONS[0];
    const effectiveServiceType =
      svc === 'overseas' && topic === 'Something else'
        ? 'international-migration'
        : topicObj.apiServiceType;

    const params = new URLSearchParams({
      location: officeApi,
      service_type: effectiveServiceType,
      specific_service: activeService.specificService,
      is_paid: activeService.isPaid ? '1' : '0',
      enquiry_type: getEffectiveEnquiryTypeForBooking(
        officeApi,
        effectiveServiceType,
        activeService.isPaid
      ),
      date,
    });

    const monthStart = `${date.slice(0, 7)}-01`;
    const [y, m] = date.slice(0, 7).split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const monthEnd = `${date.slice(0, 7)}-${String(lastDay).padStart(2, '0')}`;
    const blockedParams = new URLSearchParams(params);
    blockedParams.set('start_date', monthStart);
    blockedParams.set('end_date', monthEnd);

    Promise.all([
      fetch(`/api/appointments/check-blocked-dates?${blockedParams.toString()}`)
        .then((r) => r.json())
        .catch(() => null),
      fetch(`/api/appointments/available-slots?${params.toString()}`)
        .then((r) => r.json())
        .catch(() => null),
    ]).then(([blockedData, slotsData]) => {
      if (cancelled) return;

      const blockedList: string[] = Array.isArray(blockedData?.blocked_dates)
        ? blockedData.blocked_dates
        : [];
      setBlockedDateError(
        blockedList.includes(date)
          ? 'Selected date is unavailable. Please choose another date.'
          : ''
      );

      if (Array.isArray(slotsData?.available_slots) && slotsData.available_slots.length > 0) {
        const mapped: SlotOption[] = slotsData.available_slots.map((slot: unknown) => {
          if (typeof slot === 'string') {
            return { value: slot, label: slot };
          }
          const s = slot as { time?: string; value?: string; display?: string; label?: string };
          const val = s.time || s.value || s.display || s.label || '';
          const lbl = s.display || s.label || s.time || s.value || '';
          return { value: val, label: lbl };
        });
        setTimeSlots(mapped);
        setTime((prev) => (mapped.some((mItem) => mItem.label === prev || mItem.value === prev) ? prev : mapped[0].label));
      } else {
        setTimeSlots(DEFAULT_TIME_SLOTS);
      }
      setSlotsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [date, office, topic, svc, activeService.isPaid, activeService.specificService]);

  const scrollToBooking = () => {
    if (typeof window !== 'undefined') {
      const el = document.getElementById('booking');
      if (el && el.scrollIntoView) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const validateStep3 = (): boolean => {
    const errors: Record<string, boolean> = {};
    let firstInvalidId: string | null = null;

    if (fullName.trim().length < 2) {
      errors.fn = true;
      firstInvalidId = firstInvalidId || 'fn';
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      errors.em = true;
      firstInvalidId = firstInvalidId || 'em';
    }
    if (phone.replace(/\D/g, '').length < 6) {
      errors.ph = true;
      firstInvalidId = firstInvalidId || 'ph';
    }
    if (!date || Boolean(blockedDateError)) {
      errors.dt = true;
      firstInvalidId = firstInvalidId || 'dt';
    }
    if (!consent) {
      errors.consent = true;
      firstInvalidId = firstInvalidId || 'consent';
    }

    setFieldErrors(errors);

    if (firstInvalidId && typeof document !== 'undefined') {
      document.getElementById(firstInvalidId)?.focus();
    }

    return Object.keys(errors).length === 0;
  };

  const goToStep = (target: number) => {
    setSubmitError('');
    if (target > step && step === 3 && !validateStep3()) {
      return;
    }
    setStep(target);
    scrollToBooking();
  };

  const handleConfirmSubmit = async () => {
    if (turnstileSiteKey && !turnstileToken) {
      setSubmitError('Please complete the security check before confirming.');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const officeApi = getOfficeApiValue(office);
    const topicObj = TOPIC_OPTIONS.find((t) => t.label === topic) || TOPIC_OPTIONS[0];
    const effectiveServiceType =
      svc === 'overseas' && topic === 'Something else'
        ? 'international-migration'
        : topicObj.apiServiceType;

    const selectedSlotObj = timeSlots.find((s) => s.label === time || s.value === time);
    const appointmentTimeVal = selectedSlotObj ? selectedSlotObj.value : time;

    const detailParts: string[] = [];
    detailParts.push(`Location now: ${whereNow}`);
    detailParts.push(`Topic: ${topic}`);
    if (adviser && adviser !== 'No preference') {
      detailParts.push(`Preferred adviser: ${adviser}`);
    }
    if (currentVisa.trim()) {
      detailParts.push(`Current visa: ${currentVisa.trim()}`);
    }
    if (message.trim()) {
      detailParts.push(`Notes: ${message.trim()}`);
    }

    try {
      const res = await fetch('/api/appointments/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: `${countryCode} ${phone.trim()}`,
          location: officeApi,
          meeting_type: getMeetingApiValue(meet),
          preferred_language: getLanguageApiValue(lang),
          service_type: effectiveServiceType,
          specific_service: activeService.specificService,
          enquiry_details: detailParts.join(' | '),
          enquiry_type: getEffectiveEnquiryTypeForBooking(
            officeApi,
            effectiveServiceType,
            activeService.isPaid
          ),
          appointment_date: date,
          appointment_time: appointmentTimeVal,
          is_paid: activeService.isPaid,
          website_honeypot: honeypot,
          bic_hp_field: honeypot,
          cf_turnstile_response: turnstileToken,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success !== false) {
        if (data.payment_required && data.redirect) {
          window.location.href = data.redirect;
          return;
        }
        const idRef =
          typeof data.appointment_id === 'number' && data.appointment_id > 0
            ? `BK-${String(data.appointment_id).padStart(6, '0')}`
            : null;
        const refCode = data.booking_reference || data.reference || idRef;
        setBookingRef(refCode ? (refCode.startsWith('Reference ') ? refCode : `Reference ${refCode}`) : '');
        if (data.message) {
          setBookingSuccessMsg(data.message);
        }
        setStep(5);
        scrollToBooking();
      } else {
        setTurnstileToken('');
        setTurnstileKey((k) => k + 1);
        setSubmitError(
          data.message ||
            'There was an issue processing your booking. Please call our office directly on +61 3 9602 1330.'
        );
      }
    } catch {
      setTurnstileToken('');
      setTurnstileKey((k) => k + 1);
      setSubmitError(
        'Unable to connect to the server. Please call us directly on +61 3 9602 1330.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const summaryRows: Array<{ label: string; value: string; targetStep: number }> = [
    { label: 'Office', value: office, targetStep: 1 },
    { label: 'Meeting type', value: meet, targetStep: 1 },
    { label: 'Language', value: lang, targetStep: 1 },
    { label: 'Appointment', value: activeService.name, targetStep: 2 },
    { label: 'Topic', value: topic, targetStep: 2 },
    { label: 'Name', value: fullName, targetStep: 3 },
    { label: 'Email', value: email, targetStep: 3 },
    { label: 'Phone', value: `${countryCode} ${phone}`, targetStep: 3 },
    { label: 'Location now', value: whereNow, targetStep: 3 },
    { label: 'Preferred time', value: `${date || '-'}, ${time}`, targetStep: 3 },
    { label: 'Adviser', value: adviser, targetStep: 3 },
  ];

  if (currentVisa.trim()) {
    summaryRows.push({ label: 'Current visa', value: currentVisa.trim(), targetStep: 3 });
  }
  if (message.trim()) {
    summaryRows.push({ label: 'Message', value: message.trim(), targetStep: 3 });
  }

  return (
    <>
      <ol className="x-stepper" id="bk-steps" aria-label="Booking steps">
        {[
          { num: 1, label: 'Location' },
          { num: 2, label: 'Service' },
          { num: 3, label: 'Details' },
          { num: 4, label: 'Confirm' },
        ].map((item) => {
          const isOn = step === item.num;
          const isDone = item.num < step || step === 5;
          const cls = [isOn ? 'on' : '', isDone ? 'done' : ''].filter(Boolean).join(' ');
          return (
            <li
              key={item.num}
              className={cls}
              aria-current={isOn ? 'step' : undefined}
              onClick={() => {
                if (isDone && step < 5) goToStep(item.num);
              }}
            >
              <span className="n">{isDone ? <CheckIcon /> : item.num}</span>
              <span className="lb">{item.label}</span>
            </li>
          );
        })}
      </ol>

      <div className="x-bk">
        <form
          className="card x-card"
          id="bk-form"
          noValidate
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Honeypot — server-only; never short-circuit success in the browser (autofill can fill hidden fields). */}
          <div style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }} aria-hidden="true">
            <label htmlFor="bic_hp_field">Leave blank</label>
            <input
              id="bic_hp_field"
              type="text"
              name="bic_hp_field"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Step 1: Location */}
          <div className="x-pane" hidden={step !== 1}>
            <h2>Choose Your Preferred Location</h2>
            <p className="x-sub">
              Select office location, consultation meeting type, and preferred communication
              language.
            </p>

            <div className="x-grp">
              <h3>Select Office Location</h3>
              <div className="x-choices">
                <label className="x-choice">
                  <input
                    type="radio"
                    name="office"
                    value="Melbourne"
                    checked={office === 'Melbourne'}
                    onChange={() => setOffice('Melbourne')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                  </span>
                  <span>
                    <strong>Melbourne Head Office</strong>
                    <span className="addr">Level 8/278 Collins St, Melbourne VIC 3000</span>
                    <span className="ph">+61 3 9602 1330</span>
                  </span>
                </label>

                <label className="x-choice">
                  <input
                    type="radio"
                    name="office"
                    value="Adelaide"
                    checked={office === 'Adelaide'}
                    onChange={() => setOffice('Adelaide')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                  </span>
                  <span>
                    <strong>Adelaide Office</strong>
                    <span className="addr">Unit 5, 55 Gawler Pl, Adelaide SA 5000</span>
                    <span className="ph">08 8317 1340</span>
                  </span>
                </label>
              </div>
            </div>

            <div className="x-grp">
              <h3>Meeting Type</h3>
              <div className="x-choices c3">
                <label className="x-choice">
                  <input
                    type="radio"
                    name="meet"
                    value="Phone call"
                    checked={meet === 'Phone call'}
                    onChange={() => handleMeetingChange('Phone call')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                  </span>
                  <span>
                    <strong>Phone Call</strong>
                    <span className="addr">Speak directly with our experts</span>
                  </span>
                </label>

                <label className="x-choice">
                  <input
                    type="radio"
                    name="meet"
                    value="In person"
                    checked={meet === 'In person'}
                    onChange={() => handleMeetingChange('In person')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                  </span>
                  <span>
                    <strong>In Person</strong>
                    <span className="addr">Visit our office</span>
                  </span>
                </label>

                <label className="x-choice">
                  <input
                    type="radio"
                    name="meet"
                    value="Video call"
                    checked={meet === 'Video call'}
                    onChange={() => handleMeetingChange('Video call')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
                        <rect x="2" y="6" width="14" height="12" rx="2" />
                      </svg>
                    </span>
                  </span>
                  <span>
                    <strong>Video Call</strong>
                    <span className="addr">Online consultation</span>
                    <span className="flag">Available for paid appointments only</span>
                  </span>
                </label>
              </div>
            </div>

            <div className="x-grp">
              <h3>Preferred Language</h3>
              <div className="x-pills">
                {(
                  [
                    { code: 'EN', label: 'English' },
                    { code: 'HI', label: 'Hindi' },
                    { code: 'PA', label: 'Punjabi' },
                  ] as const
                ).map((item) => (
                  <label key={item.label} className="x-pill">
                    <input
                      type="radio"
                      name="lang"
                      value={item.label}
                      checked={lang === item.label}
                      onChange={() => setLang(item.label)}
                    />
                    <b>{item.code}</b>
                    {item.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="x-foot">
              <span className="n">Step 1 of 4</span>
              <div className="r">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => goToStep(2)}
                >
                  Next: Service <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Step 2: Service */}
          <div className="x-pane" hidden={step !== 2}>
            <h2>Choose Your Service</h2>
            <p className="x-sub">
              Pick the appointment that fits your situation. The fee is shown before you confirm.
            </p>

            <div className={`x-note${isVideo ? ' show' : ''}`} id="x-vidnote">
              Video calls are paid appointments, so the free consultation is not available. We have
              selected Migration Advice for you.
            </div>

            <div className="x-grp">
              <h3>Appointment type</h3>
              <div className="x-svc">
                <label
                  className="x-choice"
                  data-svc="free"
                  aria-disabled={isVideo ? 'true' : 'false'}
                >
                  <input
                    type="radio"
                    name="svc"
                    value="Migration Consultation"
                    checked={svc === 'free'}
                    disabled={isVideo}
                    onChange={() => setSvc('free')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </span>
                  </span>
                  <span className="body">
                    <strong>{SERVICE_META.free.name}</strong>
                    <span className="addr">{SERVICE_META.free.description}</span>
                  </span>
                  <span className="x-fee free">{SERVICE_META.free.fee}</span>
                </label>

                <label className="x-choice" data-svc="advice">
                  <input
                    type="radio"
                    name="svc"
                    value="Migration Advice"
                    checked={svc === 'advice'}
                    onChange={() => setSvc('advice')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                        <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
                      </svg>
                    </span>
                  </span>
                  <span className="body">
                    <strong>{SERVICE_META.advice.name}</strong>
                    <span className="addr">{SERVICE_META.advice.description}</span>
                  </span>
                  <span className="x-fee">{SERVICE_META.advice.fee}</span>
                </label>

                <label className="x-choice" data-svc="overseas">
                  <input
                    type="radio"
                    name="svc"
                    value="Overseas Applicant Enquiry"
                    checked={svc === 'overseas'}
                    onChange={() => setSvc('overseas')}
                  />
                  <span className="tile">
                    <span className="i" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                        <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
                      </svg>
                    </span>
                  </span>
                  <span className="body">
                    <strong>{SERVICE_META.overseas.name}</strong>
                    <span className="addr">{SERVICE_META.overseas.description}</span>
                  </span>
                  <span className="x-fee">{SERVICE_META.overseas.fee}</span>
                </label>
              </div>
            </div>

            <div className="x-f">
              <div className="x-fld">
                <label htmlFor="topic">What do you need help with?</label>
                <select
                  id="topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {TOPIC_OPTIONS.map((t) => (
                    <option key={t.label} value={t.label}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="x-foot">
              <span className="n">Step 2 of 4</span>
              <div className="r">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => goToStep(1)}
                >
                  <ArrowLeftIcon /> Back
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => goToStep(3)}
                >
                  Next: Your details <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Step 3: Details */}
          <div className="x-pane" hidden={step !== 3}>
            <h2>Your Details</h2>
            <p className="x-sub">
              Tell us who you are and when suits you. An adviser will confirm your time.
            </p>

            <div className="x-f">
              <div className="x-row">
                <div className={`x-fld${fieldErrors.fn ? ' bad' : ''}`}>
                  <label htmlFor="fn">
                    Full name<span className="req">*</span>
                  </label>
                  <input
                    id="fn"
                    type="text"
                    autoComplete="name"
                    placeholder="As on your passport"
                    value={fullName}
                    aria-invalid={fieldErrors.fn ? 'true' : 'false'}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (fieldErrors.fn) setFieldErrors((p) => ({ ...p, fn: false }));
                    }}
                    required
                  />
                  <span className="err">Please enter your full name.</span>
                </div>

                <div className={`x-fld${fieldErrors.em ? ' bad' : ''}`}>
                  <label htmlFor="em">
                    Email<span className="req">*</span>
                  </label>
                  <input
                    id="em"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    aria-invalid={fieldErrors.em ? 'true' : 'false'}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.em) setFieldErrors((p) => ({ ...p, em: false }));
                    }}
                    required
                  />
                  <span className="err">Please enter a valid email address.</span>
                </div>
              </div>

              <div className="x-row">
                <div className={`x-fld${fieldErrors.ph ? ' bad' : ''}`}>
                  <label htmlFor="ph">
                    Phone<span className="req">*</span>
                  </label>
                  <div className="x-phone">
                    <select
                      id="cc"
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                    >
                      <option value="+61">+61 AU</option>
                      <option value="+91">+91 IN</option>
                      <option value="+63">+63 PH</option>
                      <option value="+44">+44 UK</option>
                      <option value="+1">+1 US/CA</option>
                      <option value="+64">+64 NZ</option>
                    </select>
                    <input
                      id="ph"
                      type="tel"
                      autoComplete="tel-national"
                      inputMode="tel"
                      placeholder="400 000 000"
                      value={phone}
                      aria-invalid={fieldErrors.ph ? 'true' : 'false'}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (fieldErrors.ph) setFieldErrors((p) => ({ ...p, ph: false }));
                      }}
                      required
                    />
                  </div>
                  <span className="err">Please enter a phone number we can reach you on.</span>
                </div>

                <div className="x-fld">
                  <label htmlFor="where">
                    Where are you now?<span className="req">*</span>
                  </label>
                  <select
                    id="where"
                    value={whereNow}
                    onChange={(e) =>
                      setWhereNow(e.target.value as 'In Australia' | 'Outside Australia')
                    }
                  >
                    <option value="In Australia">In Australia</option>
                    <option value="Outside Australia">Outside Australia</option>
                  </select>
                </div>
              </div>

              <div className="x-row">
                <div className={`x-fld${fieldErrors.dt || blockedDateError ? ' bad' : ''}`}>
                  <label htmlFor="dt">
                    Preferred date<span className="req">*</span>
                  </label>
                  <input
                    id="dt"
                    type="date"
                    min={minDate}
                    value={date}
                    aria-invalid={fieldErrors.dt || blockedDateError ? 'true' : 'false'}
                    onChange={(e) => {
                      const nextDate = e.target.value;
                      setDate(nextDate);
                      setBlockedDateError('');
                      if (nextDate) setSlotsLoading(true);
                      if (fieldErrors.dt) setFieldErrors((p) => ({ ...p, dt: false }));
                    }}
                    required
                  />
                  <span className="err">
                    {blockedDateError || 'Please choose a date.'}
                  </span>
                </div>

                <div className="x-fld">
                  <label htmlFor="tm">Preferred time</label>
                  <select
                    id="tm"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    disabled={slotsLoading}
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.label}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                  <span className="hint">
                    {slotsLoading
                      ? 'Checking available times...'
                      : 'Office time (Melbourne or Adelaide).'}
                  </span>
                </div>
              </div>

              <div className="x-row">
                <div className="x-fld">
                  <label htmlFor="ad">
                    Preferred adviser<span className="opt">optional</span>
                  </label>
                  <select
                    id="ad"
                    value={adviser}
                    onChange={(e) => setAdviser(e.target.value)}
                  >
                    <option value="No preference">No preference</option>
                    <option value="Arun Bansal">Arun Bansal</option>
                    <option value="Vipul Goyal">Vipul Goyal</option>
                    <option value="Mamta Puri">Mamta Puri</option>
                    <option value="Shubam Kumar">Shubam Kumar</option>
                    <option value="Celesty Parmar">Celesty Parmar</option>
                  </select>
                </div>

                <div className="x-fld">
                  <label htmlFor="vs">
                    Current visa and expiry date<span className="opt">optional</span>
                  </label>
                  <input
                    id="vs"
                    type="text"
                    placeholder="For example: Student visa, expires 30 June 2027"
                    value={currentVisa}
                    onChange={(e) => setCurrentVisa(e.target.value)}
                  />
                </div>
              </div>

              <div className="x-fld">
                <label htmlFor="msg">
                  Tell us briefly what you need<span className="opt">optional</span>
                </label>
                <textarea
                  id="msg"
                  placeholder="For example: my 485 visa ends in 3 months and I want to know my options for permanent residency."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <span className="hint">Do not include passport or card numbers.</span>
              </div>

              <div className={`x-fld${fieldErrors.consent ? ' bad' : ''}`} id="consent-f">
                <label className="x-check">
                  <input
                    id="consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (fieldErrors.consent) setFieldErrors((p) => ({ ...p, consent: false }));
                    }}
                    required
                  />
                  <span>
                    I agree that Bansal Immigration may contact me about this appointment. I have
                    read the privacy policy.
                  </span>
                </label>
                <span className="err">Please tick this box to continue.</span>
              </div>

              {turnstileSiteKey ? (
                <div>
                  <TurnstileField
                    resetKey={turnstileKey}
                    onToken={setTurnstileToken}
                  />
                </div>
              ) : null}
            </div>

            <div className="x-foot">
              <span className="n">Step 3 of 4</span>
              <div className="r">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => goToStep(2)}
                >
                  <ArrowLeftIcon /> Back
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => goToStep(4)}
                >
                  Next: Review <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Step 4: Review and Confirm */}
          <div className="x-pane" hidden={step !== 4}>
            <h2>Review and Confirm</h2>
            <p className="x-sub">
              Check everything below. You can change any line before you confirm.
            </p>

            <dl className="x-sum" id="sum">
              {summaryRows.map((row) => (
                <div key={row.label} className="row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                  <button type="button" onClick={() => goToStep(row.targetStep)}>
                    Change
                  </button>
                </div>
              ))}
              <div className="row fee">
                <dt>Fee</dt>
                <dd>
                  <strong>{activeService.fee}</strong>
                  {activeService.fee === 'Free' ? '' : ' (paid after we confirm your time)'}
                </dd>
                <span />
              </div>
            </dl>

            <div className="x-next">
              <p>
                <span className="i s20" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>
                  <b>1.</b> We email you to confirm your time, usually within one business day.
                </span>
              </p>
              <p>
                <span className="i s20" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>
                  <b>2.</b> You pay the fee (if any) only after we confirm your time.
                </span>
              </p>
              <p>
                <span className="i s20" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>
                  <b>3.</b> Urgent? Call <a href="tel:+61396021330">+61 3 9602 1330</a> and do not
                  wait for the email.
                </span>
              </p>
            </div>

            {submitError ? (
              <div className="x-errbanner" role="alert">
                {submitError}
              </div>
            ) : null}

            <div className="x-foot">
              <span className="n">Step 4 of 4</span>
              <div className="r">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => goToStep(3)}
                >
                  <ArrowLeftIcon /> Back
                </button>
                <button
                  type="button"
                  className="btn btn-gold"
                  id="confirm"
                  disabled={submitting}
                  onClick={handleConfirmSubmit}
                >
                  {submitting ? 'Submitting...' : 'Confirm appointment request'}{' '}
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Step 5: Confirmation */}
          <div className="x-pane x-ok" hidden={step !== 5}>
            <span className="big">
              <CheckIcon />
            </span>
            <h2>Request received</h2>
            <p className="x-sub">{bookingSuccessMsg}</p>
            {bookingRef ? (
              <span className="ref" id="ref">
                {bookingRef}
              </span>
            ) : null}
            <div className="btnrow" style={{ justifyContent: 'center', marginTop: '24px' }}>
              <Link className="btn btn-outline" href="/">
                Back to home
              </Link>
              <Link className="btn btn-primary" href="/blogs">
                Read our visa guides <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </form>

        <aside className="x-side">
          <div className="card">
            <h3>Why book with us?</h3>
            <ul className="x-tick">
              <li>
                <span className="ck" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>
                  <strong>Plain-English explanations</strong>
                  <span className="d">
                    We explain what is possible, what it involves and what we would do next.
                  </span>
                </span>
              </li>
              <li>
                <span className="ck" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>
                  <strong>Honest, realistic advice</strong>
                  <span className="d">
                    We tell you where you stand before you spend money. No agent can guarantee a
                    visa.
                  </span>
                </span>
              </li>
              <li>
                <span className="ck" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>
                  <strong>Registered Migration Agents</strong>
                  <span className="d">
                    Advice from registered migration agents. Each MARN is on our team page.
                  </span>
                </span>
              </li>
              <li>
                <span className="ck" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>
                  <strong>Personalised service</strong>
                  <span className="d">
                    Options matched to your circumstances, goals and dates.
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div className="card x-help">
            <h3>Need immediate help?</h3>
            <p>
              Call our team during business hours (Monday to Friday, 9:30 am to 6:00 pm) or send an
              email inquiry.
            </p>
            <div className="btnrow">
              <a className="btn btn-gold" href="tel:+61396021330">
                <PhoneIcon /> Call: +61 3 9602 1330
              </a>
              <Link className="btn btn-light" href="/contact">
                Send an Inquiry
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

interface FaqItem {
  id: string;
  question: string;
  answer: React.ReactNode;
}

const BOOKING_FAQS: FaqItem[] = [
  {
    id: 'fa0',
    question: 'Do I have to pay for the first appointment?',
    answer:
      'The free appointment is only for clients currently in Australia, and only one free consultation is provided per client. If you are outside Australia, or the matter needs more than 10 minutes (including ART, visa cancellation, or protection visas), choose the $150 migration advice option.',
  },
  {
    id: 'fa1',
    question: 'Can I have a video appointment?',
    answer:
      'Yes. Video appointments are available for paid consultations. Phone calls and in-person visits are also available.',
  },
  {
    id: 'fa2',
    question: 'Can I choose my adviser?',
    answer: (
      <>
        Yes. Pick the agent you prefer in the Details step. Our{' '}
        <Link href="/team">team page</Link> lists our registered migration agents.
      </>
    ),
  },
  {
    id: 'fa3',
    question: 'Can I book if I am outside Australia?',
    answer:
      'Yes. Choose a phone or video appointment and tell us where you are in the Details step.',
  },
  {
    id: 'fa4',
    question: 'Which language can I use?',
    answer: 'English, Hindi or Punjabi. Select it in the first step.',
  },
  {
    id: 'fa5',
    question: 'Should I fill in the office visit form?',
    answer: (
      <>
        If you are coming to the office, yes. It saves time at your appointment. See the{' '}
        <Link href="/office-visit-form">Office Visit Form</Link>.
      </>
    ),
  },
];

export function BookingFaqClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faqs">
      {BOOKING_FAQS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.id} className="fq">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen ? 'true' : 'false'}
                aria-controls={item.id}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{item.question}</span>
                <span className="chv">
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </span>
              </button>
            </h3>
            <div className="ans" id={item.id} hidden={!isOpen}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
