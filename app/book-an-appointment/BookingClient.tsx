'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  bookingPublicSettingsFromApi,
  evaluateBookingPublicRules,
  type BookingPublicSettings,
} from '@/lib/appointment/bookingPublicSettingsShared';
import {
  getEffectiveEnquiryTypeForBooking,
} from '@/lib/appointment/enquiryType';
import { mapAvailableSlotsFromApi } from '@/lib/appointment/mapAvailableSlots';
import { normalizeAppointmentTime } from '@/lib/appointment/timeFormat';
import { TurnstileField, useTurnstileSiteKey } from '@/components/forms/TurnstileField';

type OfficeOption = 'Melbourne Head Office' | 'Adelaide Office' | 'Sydney Office';
type MeetingOption = 'Phone call' | 'In person' | 'Video call';
type LanguageOption = 'English' | 'Hindi' | 'Punjabi';
type WhereOption = '' | 'In Australia' | 'Outside Australia';
type AppointmentType = '' | 'paid' | 'free';

interface SlotOption {
  value: string;
  label: string;
}

const DEFAULT_TIME_SLOTS: SlotOption[] = [
  { value: '10:00', label: '10:00 AM' },
  { value: '10:30', label: '10:30 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '11:30', label: '11:30 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '13:30', label: '1:30 PM' },
];

const SERVICES = [
  {
    title: 'Skilled Migration & EOI/ROI',
    desc: '189, 190, 491, 191 · EOI and ROI',
    apiServiceType: 'permanent-residency',
    special: false,
  },
  {
    title: 'Complex Migration Matters',
    desc: 'ART, protection visas, refusals, cancellations and NOICC',
    apiServiceType: 'complex-matters',
    special: true,
  },
  {
    title: 'Employer Sponsored Visas',
    desc: '482, 186, 494 and DAMA',
    apiServiceType: 'employer-sponsored-visas',
    special: false,
  },
  {
    title: 'Temporary Graduate Visa',
    desc: 'Subclass 485',
    apiServiceType: 'temporary-residency',
    special: false,
  },
  {
    title: 'JRP & Skills Assessment',
    desc: 'Job Ready Program and skills assessments',
    apiServiceType: 'jrp-skill-assessment',
    special: false,
  },
  {
    title: 'Education & Student Visas',
    desc: 'Course change, student and student dependent visas',
    apiServiceType: 'education-visa',
    special: false,
  },
  {
    title: 'Family Visas & Citizenship',
    desc: 'Partner, parent, child visas and citizenship',
    apiServiceType: 'family-visas',
    special: false,
  },
  {
    title: 'Visitor & Tourist Visas',
    desc: 'Visitor visa applications',
    apiServiceType: 'tourist-visa',
    special: false,
  },
] as const;

const COUNTRY_CODES = [
  '+61',
  '+91',
  '+64',
  '+44',
  '+1',
  '+92',
  '+977',
  '+63',
  '+971',
  '+86',
  '+94',
  '+880',
  'Other',
];

const STEP_META = [
  { name: 'Service', sub: 'Select your migration service' },
  { name: 'Location & consultation', sub: 'Meeting and appointment type' },
  { name: 'Your details', sub: 'Contact details and time' },
  { name: 'Confirm', sub: 'Review your request' },
] as const;

const HOLIDAY_MMDD = ['12-25', '12-26', '01-01', '01-26'];
const DEFAULT_NOTICE =
  'Christmas break: Our office reopens on 4 January 2027. Melbourne +61 3 9602 1330 · Adelaide +61 8 8317 1340.';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function isoOf(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function fmtDateDisplay(iso: string): string {
  if (!iso) return '';
  const dt = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getOfficeApiValue(office: OfficeOption): 'melbourne' | 'adelaide' {
  return office === 'Adelaide Office' ? 'adelaide' : 'melbourne';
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

export type InitialPublicBookingSettings = {
  disable_paid_online?: boolean;
  pause_online_booking?: boolean;
  pause_from_date?: string | null;
  pause_until_date?: string | null;
  block_online_from_date?: string | null;
  block_online_until_date?: string | null;
  public_notice?: string | null;
  date_selection_message?: string | null;
};

function OptionCard({
  title,
  tag,
  desc,
  selected,
  onClick,
  extra,
  special = false,
  disabled = false,
}: {
  title: string;
  tag?: string;
  desc?: string;
  selected: boolean;
  onClick: () => void;
  extra?: React.ReactNode;
  special?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className={`bkap-option${selected ? ' selected' : ''}${special ? ' special' : ''}`}
    >
      <span className="bkap-dot" aria-hidden="true" />
      <span>
        <b>{title}</b>
        {tag ? <span className="bkap-tag">{tag}</span> : null}
        {desc ? <small>{desc}</small> : null}
      </span>
      {extra}
    </button>
  );
}

export function BookingWizardClient({
  initialPublicSettings,
}: {
  initialPublicSettings?: InitialPublicBookingSettings;
}) {
  const [step, setStep] = useState<number>(1);
  const [serviceIdx, setServiceIdx] = useState<number>(-1);
  const [whereNow, setWhereNow] = useState<WhereOption>('');
  const [appointmentType, setAppointmentType] = useState<AppointmentType>('');
  const [office, setOffice] = useState<OfficeOption>('Melbourne Head Office');
  const [meet, setMeet] = useState<MeetingOption>('Phone call');
  const [lang, setLang] = useState<LanguageOption>('English');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+61');
  const [phone, setPhone] = useState('');
  const [enquiryDetails, setEnquiryDetails] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [consent, setConsent] = useState(false);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const maxDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 60);
    return d;
  }, [today]);

  const [viewYear, setViewYear] = useState(() => today.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => today.getMonth());
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [timeSlots, setTimeSlots] = useState<SlotOption[]>(DEFAULT_TIME_SLOTS);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsMessage, setSlotsMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState(
    'Thank you. An adviser will email you to confirm your time, usually within one business day.'
  );

  const [honeypot, setHoneypot] = useState('');
  const turnstileSiteKey = useTurnstileSiteKey();
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileKey, setTurnstileKey] = useState(0);

  const [publicSettings, setPublicSettings] = useState<BookingPublicSettings>(() =>
    bookingPublicSettingsFromApi(initialPublicSettings ?? {})
  );

  useEffect(() => {
    fetch('/api/appointments/public-settings')
      .then((r) => r.json())
      .then((data) => {
        if (data?.settings) {
          setPublicSettings(bookingPublicSettingsFromApi(data.settings));
        }
      })
      .catch(() => undefined);
  }, []);

  const bookingRules = useMemo(() => evaluateBookingPublicRules(publicSettings), [publicSettings]);
  const paidBookingDisabled = bookingRules.paidBookingDisabled;
  const selectedService = serviceIdx >= 0 ? SERVICES[serviceIdx] : SERVICES[0];
  const paidOnly =
    !paidBookingDisabled &&
    (serviceIdx === 1 || whereNow === 'Outside Australia' || meet === 'Video call');
  const isPaid = appointmentType === 'paid';
  const specificService = isPaid ? 'paid-consultation' : 'consultation';
  const feeText =
    appointmentType === 'paid'
      ? '$150 incl. GST'
      : appointmentType === 'free'
        ? 'Free'
        : 'Not selected';

  const showPublicNotice =
    paidBookingDisabled ||
    bookingRules.onlineBookingPaused ||
    bookingRules.christmasLeaveNoticeActive;

  const handleSelectWhere = (nextWhere: 'In Australia' | 'Outside Australia') => {
    setWhereNow(nextWhere);
    const mustBePaid =
      !paidBookingDisabled &&
      (serviceIdx === 1 || nextWhere === 'Outside Australia' || meet === 'Video call');
    setAppointmentType(mustBePaid ? 'paid' : paidBookingDisabled ? 'free' : '');
    setTime('');
    setErrorMsg('');
  };

  const handleSelectService = (idx: number) => {
    setServiceIdx(idx);
    const nextMeet: MeetingOption = 'Phone call';
    setMeet(nextMeet);
    const mustBePaid =
      !paidBookingDisabled && (idx === 1 || whereNow === 'Outside Australia');
    setAppointmentType(mustBePaid ? 'paid' : paidBookingDisabled ? 'free' : '');
    setTime('');
    setErrorMsg('');
  };

  const handleSelectOffice = (nextOffice: OfficeOption) => {
    setOffice(nextOffice);
    setTime('');
    setErrorMsg('');
  };

  const handleSelectMeet = (nextMeet: MeetingOption) => {
    setMeet(nextMeet);
    const mustBePaid =
      !paidBookingDisabled &&
      (serviceIdx === 1 || whereNow === 'Outside Australia' || nextMeet === 'Video call');
    if (mustBePaid) {
      setAppointmentType('paid');
    }
    setTime('');
    setErrorMsg('');
  };

  // Fetch blocked dates for the displayed calendar month
  useEffect(() => {
    let cancelled = false;
    const officeApi = getOfficeApiValue(office);
    const serviceSlug = selectedService.apiServiceType;

    const monthStart = `${viewYear}-${pad2(viewMonth + 1)}-01`;
    const lastDay = new Date(viewYear, viewMonth + 1, 0).getDate();
    const monthEnd = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(lastDay)}`;

    const params = new URLSearchParams({
      location: officeApi,
      service_type: serviceSlug,
      specific_service: specificService,
      is_paid: isPaid ? '1' : '0',
      enquiry_type: getEffectiveEnquiryTypeForBooking(officeApi, serviceSlug, isPaid),
      start_date: monthStart,
      end_date: monthEnd,
    });

    fetch(`/api/appointments/check-blocked-dates?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const list: string[] = Array.isArray(data?.blocked_dates) ? data.blocked_dates : [];
        setBlockedDates(list);
      })
      .catch(() => {
        if (!cancelled) setBlockedDates([]);
      });

    return () => {
      cancelled = true;
    };
  }, [viewYear, viewMonth, office, selectedService.apiServiceType, specificService, isPaid]);

  // Fetch available time slots when a date is chosen
  useEffect(() => {
    if (!date || bookingRules.pauseAppliesToDate(date)) return;

    let cancelled = false;
    const officeApi = getOfficeApiValue(office);
    const serviceSlug = selectedService.apiServiceType;

    const params = new URLSearchParams({
      location: officeApi,
      service_type: serviceSlug,
      specific_service: specificService,
      is_paid: isPaid ? '1' : '0',
      enquiry_type: getEffectiveEnquiryTypeForBooking(officeApi, serviceSlug, isPaid),
      date,
    });

    Promise.resolve().then(() => {
      if (cancelled) return;
      setSlotsLoading(true);
      setSlotsMessage('');
    });

    fetch(`/api/appointments/available-slots?${params.toString()}`)
      .then((r) => r.json())
      .then((slotsData) => {
        if (cancelled) return;
        const mapped = mapAvailableSlotsFromApi(slotsData);
        if (mapped.length > 0) {
          setTimeSlots(mapped);
          setSlotsMessage('');
          setTime((prev) =>
            mapped.some((mItem) => mItem.label === prev || mItem.value === prev) ? prev : ''
          );
          return;
        }
        setTimeSlots([]);
        setTime('');
        const msg =
          typeof slotsData?.message === 'string' && slotsData.message.trim()
            ? slotsData.message.trim()
            : '';
        setSlotsMessage(msg);
      })
      .catch(() => {
        if (!cancelled) {
          setTimeSlots([]);
          setTime('');
          setSlotsMessage('Could not load times. Please try another date or refresh the page.');
        }
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [date, office, selectedService.apiServiceType, specificService, isPaid, bookingRules]);

  const scrollToWizard = () => {
    if (typeof window !== 'undefined') {
      const formEl = document.getElementById('nb4-form');
      if (formEl) {
        const top = formEl.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const handleConfirmSubmit = async () => {
    if (date && bookingRules.pauseAppliesToDate(date)) {
      setErrorMsg(bookingRules.submitBlockedMessage);
      return;
    }
    if (paidBookingDisabled && isPaid) {
      setErrorMsg(bookingRules.publicNotice);
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setErrorMsg('Please complete the security check before confirming.');
      return;
    }

    const slotForSubmit = timeSlots.find((s) => s.label === time || s.value === time);
    if (!date || !slotForSubmit || !normalizeAppointmentTime(slotForSubmit.value)) {
      setErrorMsg('Please choose an available appointment time for your selected date.');
      setStep(3);
      scrollToWizard();
      return;
    }

    const enquiryText = enquiryDetails.trim();
    if (enquiryText.length < 10 || enquiryText.length > 1000) {
      setErrorMsg('Please provide at least 10 characters in your enquiry details.');
      setStep(3);
      scrollToWizard();
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const officeApi = getOfficeApiValue(office);
    const serviceSlug = selectedService.apiServiceType;
    const detailParts = [
      enquiryText,
      `Location now: ${whereNow}`,
      `Office: ${office}`,
      `Service: ${selectedService.title}`,
    ];
    const enquiryPayload =
      detailParts.join(' | ').length <= 1000 ? detailParts.join(' | ') : enquiryText;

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
          service_type: serviceSlug,
          specific_service: specificService,
          enquiry_details: enquiryPayload,
          enquiry_type: getEffectiveEnquiryTypeForBooking(officeApi, serviceSlug, isPaid),
          appointment_date: date,
          appointment_time: slotForSubmit.value,
          is_paid: isPaid,
          website_honeypot: honeypot,
          bic_hp_field: honeypot,
          cf_turnstile_response: turnstileToken,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success !== false) {
        if (data.payment_required && data.redirect) {
          window.location.assign(data.redirect);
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
        scrollToWizard();
      } else {
        setTurnstileToken('');
        setTurnstileKey((k) => k + 1);
        setErrorMsg(
          data.message ||
            'There was an issue processing your booking. Please call our office directly on +61 3 9602 1330.'
        );
      }
    } catch {
      setTurnstileToken('');
      setTurnstileKey((k) => k + 1);
      setErrorMsg(
        'A network error occurred while submitting your request. Please try again or call +61 3 9602 1330.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
    scrollToWizard();
  };

  const handleNext = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!whereNow || serviceIdx < 0) {
        setErrorMsg('Please select your current location and service.');
        return;
      }
      setStep(2);
      scrollToWizard();
      return;
    }
    if (step === 2) {
      if (!appointmentType) {
        setErrorMsg('Please choose an appointment type.');
        return;
      }
      setStep(3);
      scrollToWizard();
      return;
    }
    if (step === 3) {
      if (
        !fullName.trim() ||
        !/^\S+@\S+\.\S+$/.test(email.trim()) ||
        !phone.trim() ||
        enquiryDetails.trim().length < 10
      ) {
        setErrorMsg('Please complete your contact and enquiry details (at least 10 characters for enquiry).');
        return;
      }
      if (!date || !time) {
        setErrorMsg('Please choose a date and time.');
        return;
      }
      if (!consent) {
        setErrorMsg('Please confirm consent.');
        return;
      }
      setStep(4);
      scrollToWizard();
      return;
    }
    if (step === 4) {
      void handleConfirmSubmit();
    }
  };

  const handleReset = () => {
    setStep(1);
    setServiceIdx(-1);
    setWhereNow('');
    setAppointmentType('');
    setOffice('Melbourne Head Office');
    setMeet('Phone call');
    setLang('English');
    setFullName('');
    setEmail('');
    setCountryCode('+61');
    setPhone('');
    setEnquiryDetails('');
    setDate('');
    setTime('');
    setConsent(false);
    setErrorMsg('');
    setBookingRef('');
    scrollToWizard();
  };

  // Calendar calculation
  const firstOfMonth = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const isPrevDisabled =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth <= today.getMonth());
  const isNextDisabled =
    viewYear > maxDate.getFullYear() ||
    (viewYear === maxDate.getFullYear() && viewMonth >= maxDate.getMonth());

  const changeMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
    setDate('');
    setTime('');
  };

  const isDayDisabled = (dt: Date, iso: string) => {
    const wd = dt.getDay();
    const mmdd = `${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
    if (dt <= today || dt > maxDate) return true;
    if (wd === 0 || wd === 6) return true;
    if (HOLIDAY_MMDD.includes(mmdd)) return true;
    if (blockedDates.includes(iso)) return true;
    if (bookingRules.pauseAppliesToDate(iso)) return true;
    return false;
  };

  const officeShort = office.replace(' Head Office', '').replace(' Office', '');

  return (
    <form
      id="nb4-form"
      className="bkap-wizard"
      noValidate
      onSubmit={(e) => e.preventDefault()}
    >
      <div
        style={{
          position: 'absolute',
          left: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <label htmlFor="nb4_hp">Leave blank</label>
        <input
          id="nb4_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          name="bic_hp_field"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <aside className="bkap-aside" aria-label="Booking progress">
        <h3>YOUR APPOINTMENT</h3>
        <div className="bkap-steps">
          {STEP_META.map((item, idx) => {
            const num = idx + 1;
            const isActive = step === num;
            const isDone = step > num;
            const sub =
              isDone && idx === 0 && serviceIdx >= 0
                ? SERVICES[serviceIdx].title
                : item.sub;
            return (
              <button
                key={item.name}
                type="button"
                className={`bkap-step${isActive ? ' active' : ''}${isDone ? ' done' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => {
                  if (step < 5 && isDone) {
                    setErrorMsg('');
                    setStep(num);
                    scrollToWizard();
                  }
                }}
              >
                <span className="bkap-num">{isDone ? '✓' : num}</span>
                <span>
                  <b>{item.name}</b>
                  <small>{sub}</small>
                </span>
              </button>
            );
          })}
        </div>
        <div className="bkap-sidefee">
          <span>Consultation fee</span>
          <b>{step === 1 ? '—' : feeText}</b>
        </div>
      </aside>

      <section className="bkap-content">
        {step <= 4 ? <div className="bkap-eyebrow">Step {step} of 4</div> : null}

        {step === 1 && (
          <>
            <h2 className="bkap-h1">What can we help you with?</h2>
            <p className="bkap-lead">
              Tell us where you are currently located and select the migration service you require.
            </p>
            <div className="bkap-notice" role="status">
              {showPublicNotice ? bookingRules.publicNotice : DEFAULT_NOTICE}
            </div>

            <div className="bkap-section">
              <h3 className="bkap-h2">Where are you currently? *</h3>
              <div className="bkap-grid">
                <OptionCard
                  title="In Australia"
                  desc="Currently in Australia"
                  selected={whereNow === 'In Australia'}
                  onClick={() => handleSelectWhere('In Australia')}
                />
                <OptionCard
                  title="Outside Australia"
                  desc="Currently overseas"
                  selected={whereNow === 'Outside Australia'}
                  onClick={() => handleSelectWhere('Outside Australia')}
                />
              </div>
            </div>

            <div className="bkap-section">
              <h3 className="bkap-h2">What do you need help with? *</h3>
              <div className="bkap-grid">
                {SERVICES.map((item, idx) => (
                  <OptionCard
                    key={item.title}
                    title={item.title}
                    desc={item.desc}
                    selected={serviceIdx === idx}
                    special={item.special}
                    onClick={() => handleSelectService(idx)}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="bkap-h1">Location and consultation</h2>
            <p className="bkap-lead" style={{ marginBottom: 6 }}>
              {selectedService.title}
            </p>
            <p className="bkap-muted">Current location: {whereNow}</p>

            <div className="bkap-section">
              <h3 className="bkap-h2">Office location</h3>
              <div className="bkap-grid">
                {(
                  ['Melbourne Head Office', 'Adelaide Office', 'Sydney Office'] as OfficeOption[]
                ).map((opt) => (
                  <OptionCard
                    key={opt}
                    title={opt}
                    selected={office === opt}
                    onClick={() => handleSelectOffice(opt)}
                  />
                ))}
              </div>
            </div>

            <div className="bkap-section">
              <h3 className="bkap-h2">Meeting type</h3>
              <div className="bkap-grid three">
                <OptionCard
                  title="Phone call"
                  desc="We call you"
                  selected={meet === 'Phone call'}
                  onClick={() => handleSelectMeet('Phone call')}
                />
                <OptionCard
                  title="In person"
                  desc={`Visit our ${officeShort} office`}
                  selected={meet === 'In person'}
                  onClick={() => handleSelectMeet('In person')}
                />
                <OptionCard
                  title="Video call"
                  desc="Paid appointment"
                  selected={meet === 'Video call'}
                  disabled={paidBookingDisabled}
                  onClick={() => handleSelectMeet('Video call')}
                />
              </div>
            </div>

            <div className="bkap-section">
              <h3 className="bkap-h2">Preferred language</h3>
              <div className="bkap-grid three">
                {(['English', 'Hindi', 'Punjabi'] as LanguageOption[]).map((opt) => (
                  <OptionCard
                    key={opt}
                    title={opt}
                    selected={lang === opt}
                    onClick={() => {
                      setLang(opt);
                      setErrorMsg('');
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="bkap-section">
              <h3 className="bkap-h2">Appointment type</h3>
              {paidOnly ? (
                <p className="bkap-muted">
                  Your selected service, location or meeting type requires paid migration advice.
                </p>
              ) : null}
              <div className="bkap-grid">
                {!paidBookingDisabled ? (
                  <div className="bkap-wide">
                    <OptionCard
                      title="Detailed Migration Advice"
                      tag="30 MIN"
                      desc="Personalised advice and detailed assessment."
                      selected={appointmentType === 'paid'}
                      onClick={() => {
                        setAppointmentType('paid');
                        setTime('');
                        setErrorMsg('');
                      }}
                      extra={<span className="bkap-price">$150 incl. GST</span>}
                    />
                  </div>
                ) : null}
                {!paidOnly ? (
                  <div className="bkap-wide">
                    <OptionCard
                      title="Initial Migration Consultation"
                      tag="10 MIN"
                      desc="Phone or in person. One free consultation per eligible onshore client."
                      selected={appointmentType === 'free'}
                      onClick={() => {
                        setAppointmentType('free');
                        setTime('');
                        setErrorMsg('');
                      }}
                      extra={
                        <span className="bkap-price" style={{ color: '#217248' }}>
                          Free
                        </span>
                      }
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="bkap-h1">Your details</h2>
            <p className="bkap-lead">Tell us who you are and when suits you.</p>

            <div className="bkap-grid">
              <div className="bkap-field">
                <label htmlFor="f-name">Full name *</label>
                <input
                  id="f-name"
                  autoComplete="name"
                  placeholder="As on your passport"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="bkap-field">
                <label htmlFor="f-email">Email *</label>
                <input
                  id="f-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="bkap-field">
              <label htmlFor="f-phone">Phone *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '8px' }}>
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  id="f-phone"
                  type="tel"
                  placeholder="412 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="bkap-field">
              <label htmlFor="f-enquiry">Details of enquiry *</label>
              <textarea
                id="f-enquiry"
                placeholder="Please provide information about your enquiry…"
                value={enquiryDetails}
                onChange={(e) => setEnquiryDetails(e.target.value)}
              />
            </div>

            <h3 className="bkap-h2">Choose a date and time *</h3>
            <p className="bkap-muted">Times shown in {officeShort} local time.</p>

            <div className="bkap-calendar" id="f-cal">
              <div className="bkap-calhead">
                <button
                  type="button"
                  aria-label="Previous month"
                  disabled={isPrevDisabled}
                  onClick={() => changeMonth(-1)}
                >
                  ‹
                </button>
                <b>
                  {firstOfMonth.toLocaleDateString('en-AU', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </b>
                <button
                  type="button"
                  aria-label="Next month"
                  disabled={isNextDisabled}
                  onClick={() => changeMonth(1)}
                >
                  ›
                </button>
              </div>
              <div className="bkap-days">
                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
                  <span key={d}>{d}</span>
                ))}
                {Array.from({ length: startOffset }).map((_, i) => (
                  <span key={`blank-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const dayNum = idx + 1;
                  const dt = new Date(viewYear, viewMonth, dayNum);
                  const iso = isoOf(dt);
                  const disabled = isDayDisabled(dt, iso);
                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={disabled}
                      className={date === iso ? 'chosen' : undefined}
                      onClick={() => {
                        setDate(iso);
                        setTime('');
                        setErrorMsg('');
                      }}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>

              {date ? (
                <div className="bkap-times" id="f-time-panel">
                  <b style={{ width: '100%' }}>Times on {fmtDateDisplay(date)}</b>
                  {slotsLoading ? (
                    <span className="bkap-muted" style={{ margin: 0 }}>
                      Loading available times…
                    </span>
                  ) : timeSlots.length > 0 ? (
                    timeSlots.map((slot) => (
                      <button
                        key={slot.value}
                        type="button"
                        className={time === slot.label ? 'chosen' : undefined}
                        onClick={() => {
                          setTime(slot.label);
                          setErrorMsg('');
                        }}
                      >
                        {slot.label}
                      </button>
                    ))
                  ) : (
                    <span className="bkap-muted" style={{ margin: 0 }}>
                      {slotsMessage || 'No times available on this date. Please choose another date.'}
                    </span>
                  )}
                </div>
              ) : null}

              <p className="bkap-muted" style={{ margin: '12px 0 0' }}>
                Grey dates are unavailable for online booking.
              </p>
            </div>

            <label className="bkap-consent" htmlFor="f-consent">
              <input
                id="f-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                I agree that Bansal Immigration may contact me about this appointment. I have read
                the <Link href="/privacy-policy">privacy policy</Link>.
              </span>
            </label>

            {turnstileSiteKey ? (
              <div style={{ marginBottom: '12px' }}>
                <TurnstileField
                  resetKey={turnstileKey}
                  onToken={setTurnstileToken}
                />
              </div>
            ) : null}
          </>
        )}

        {step === 4 && (
          <>
            <h2 className="bkap-h1">Confirm your appointment</h2>
            <p className="bkap-lead">Review your details before submitting.</p>
            <div className="bkap-summary">
              {[
                ['Service', selectedService.title],
                ['Current location', whereNow],
                ['Office', office],
                ['Meeting', meet],
                ['Language', lang],
                [
                  'Appointment',
                  appointmentType === 'paid'
                    ? 'Detailed advice · 30 min'
                    : 'Initial consultation · 10 min',
                ],
                ['Fee', feeText],
                ['Date and time', `${fmtDateDisplay(date)} · ${time}`],
                ['Name', fullName],
                ['Email', email],
                ['Phone', `${countryCode} ${phone}`],
                ['Enquiry', enquiryDetails],
              ].map(([k, v]) => (
                <div key={k}>
                  <span className="bkap-muted" style={{ margin: 0 }}>
                    {k}
                  </span>
                  <b style={{ textAlign: 'right', overflowWrap: 'anywhere' }}>{v}</b>
                </div>
              ))}
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <h2 className="bkap-h1">Appointment request received</h2>
            <p className="bkap-lead">{bookingSuccessMsg}</p>
            {bookingRef ? (
              <div className="bkap-notice" role="status">
                <strong>{bookingRef}</strong>
              </div>
            ) : null}
            <button type="button" className="bkap-primary" onClick={handleReset}>
              Book another appointment
            </button>
          </>
        )}

        {step <= 4 ? (
          <>
            <div className="bkap-actions">
              {step > 1 ? (
                <button
                  type="button"
                  className="bkap-secondary"
                  disabled={submitting}
                  onClick={handleBack}
                >
                  ← Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                className="bkap-primary"
                disabled={submitting || (step === 1 && (serviceIdx < 0 || !whereNow))}
                onClick={handleNext}
              >
                {submitting
                  ? 'Submitting…'
                  : step === 4
                    ? isPaid
                      ? 'Proceed to payment →'
                      : 'Confirm appointment →'
                    : 'Continue →'}
              </button>
            </div>
            {errorMsg ? (
              <div id="error" className="bkap-error" role="alert">
                {errorMsg}
              </div>
            ) : null}
          </>
        ) : null}
      </section>
    </form>
  );
}

const BOOKING_FAQS: Array<{ id: string; question: string; answer: React.ReactNode }> = [
  {
    id: 'fa0',
    question: 'Do I have to pay for the first appointment?',
    answer:
      'The free appointment is only for clients currently in Australia, and only one free consultation is provided per client. If you are outside Australia, or the matter needs more than 10 minutes (including ART, visa cancellation, or protection visas), choose the $150 incl GST migration advice option.',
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
        Yes. Mention the agent you prefer in the Details step. Our{' '}
        <Link href="/team">team page</Link> lists our registered migration agents.
      </>
    ),
  },
  {
    id: 'fa3',
    question: 'Can I book if I am outside Australia?',
    answer: 'Yes. Choose a phone or video appointment and tell us your time zone in the Details step.',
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
