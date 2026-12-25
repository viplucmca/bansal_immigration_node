'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { BOOKING_OFFICE_PHONE_HREF } from '@/lib/appointment/bookingPause';
import {
  bookingPublicSettingsFromApi,
  evaluateBookingPublicRules,
  type BookingPublicSettings,
} from '@/lib/appointment/bookingPublicSettingsShared';
import {
  getEffectiveEnquiryTypeForBooking,
  hideOverseasPackage,
  serviceRequiresPaidPackage,
} from '@/lib/appointment/enquiryType';
import { mapAvailableSlotsFromApi } from '@/lib/appointment/mapAvailableSlots';
import { normalizeAppointmentTime } from '@/lib/appointment/timeFormat';
import PhoneField from '@/components/forms/PhoneField';
import { TurnstileField, useTurnstileSiteKey } from '@/components/forms/TurnstileField';

type OfficeOption = 'Melbourne Head Office' | 'Adelaide Office';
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

const TOPIC_OPTIONS: Array<{
  value: string;
  title: string;
  sub?: string;
  apiServiceType: string;
}> = [
  {
    value: 'GSM Visas: 491, 190, 189, 191',
    title: 'GSM Visas: 491, 190, 189, 191',
    apiServiceType: 'permanent-residency',
  },
  {
    value: 'EOI/ROI',
    title: 'EOI/ROI',
    apiServiceType: 'eoi-roi',
  },
  {
    value: 'TR: 485 visa',
    title: 'TR: 485 visa',
    apiServiceType: 'temporary-residency',
  },
  {
    value: 'Employer Sponsored Visas: 494, 482, 186, DAMA',
    title: 'Employer Sponsored Visas: 494, 482, 186, DAMA',
    apiServiceType: 'employer-sponsored-visas',
  },
  {
    value: 'JRP/Skill Assessment',
    title: 'JRP/Skill Assessment',
    apiServiceType: 'jrp-skill-assessment',
  },
  {
    value: 'Tourist Visa',
    title: 'Tourist Visa',
    apiServiceType: 'tourist-visa',
  },
  {
    value:
      'Education/Course Change/Student Visa/Student Dependent Visa (for education selection for Australian onshore clients only)',
    title: 'Education/Course Change/Student Visa/Student Dependent Visa',
    sub: 'For Australian onshore clients only',
    apiServiceType: 'education-visa',
  },
  {
    value: 'Complex matters: ART, Protection visa',
    title: 'Complex matters: ART, Protection visa',
    apiServiceType: 'complex-matters',
  },
  {
    value: 'Visa Cancellation/ NOICC/ Visa refusals',
    title: 'Visa Cancellation/ NOICC/ Visa refusals',
    apiServiceType: 'visa-cancellation',
  },
  {
    value: 'Family Visas (Parent Visa, Partner Visa, Child Visa)',
    title: 'Family Visas (Parent Visa, Partner Visa, Child Visa)',
    apiServiceType: 'family-visas',
  },
  {
    value: 'Citizenship',
    title: 'Citizenship',
    apiServiceType: 'citizenship',
  },
  {
    value: 'Anyone who is outside Australia',
    title: 'Anyone who is outside Australia',
    apiServiceType: 'international-migration',
  },
];

function getTopicOption(topic: string) {
  return TOPIC_OPTIONS.find((t) => t.value === topic) || TOPIC_OPTIONS[0];
}

function getTopicServiceType(topic: string): string {
  return getTopicOption(topic).apiServiceType;
}

const SERVICE_META: Record<
  ServiceKey,
  {
    name: string;
    shortName: string;
    duration: string;
    fee: string;
    isPaid: boolean;
    specificService: string;
    description: string;
  }
> = {
  free: {
    name: 'Migration Consultation – 10 min',
    shortName: 'Migration Consultation',
    duration: '10 min',
    fee: 'Free',
    isPaid: false,
    specificService: 'consultation',
    description:
      'By phone or in person. Only for clients currently in Australia. One free consultation per client.',
  },
  advice: {
    name: 'Migration Advice – 30 min',
    shortName: 'Migration Advice',
    duration: '30 min',
    fee: '$150 incl GST',
    isPaid: true,
    specificService: 'paid-consultation',
    description:
      'A full appointment for most visa matters, including ART, visa cancellation and protection visas.',
  },
  overseas: {
    name: 'Overseas Applicant Enquiry – 30 min',
    shortName: 'Overseas Applicant Enquiry',
    duration: '30 min',
    fee: '$150 incl GST',
    isPaid: true,
    specificService: 'paid-consultation',
    description:
      'For applicants outside Australia. Send your resume and questions beforehand.',
  },
};

const HOLIDAY_MMDD = ['12-25', '12-26', '01-01', '01-26'];

const STEP_LABELS: Record<number, string> = {
  1: 'Continue',
  2: 'Continue',
  3: 'Review my request',
  4: 'Confirm appointment request',
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function isoOf(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function fmtDateTimesHeading(v: string): string {
  if (!v) return '';
  const dt = new Date(`${v}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return v;
  return dt.toLocaleDateString('en-AU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

function isMorningSlotValue(value: string): boolean {
  const normalized = normalizeAppointmentTime(value);
  if (!normalized) return true;
  const hour = parseInt(normalized.split(':')[0], 10);
  return hour < 12;
}

type CalCell = { dayNum: number; dt: Date; iso: string };

function buildCalendarWeeks(
  viewYear: number,
  viewMonth: number,
  leadBlanks: number,
  daysInMonth: number
): Array<Array<CalCell | null>> {
  const weeks: Array<Array<CalCell | null>> = [];
  let row: Array<CalCell | null> = [];
  for (let i = 0; i < leadBlanks; i += 1) row.push(null);
  for (let dayNum = 1; dayNum <= daysInMonth; dayNum += 1) {
    const dt = new Date(viewYear, viewMonth, dayNum);
    row.push({ dayNum, dt, iso: isoOf(dt) });
    if (row.length === 7) {
      weeks.push(row);
      row = [];
    }
  }
  if (row.length > 0) {
    while (row.length < 7) row.push(null);
    weeks.push(row);
  }
  return weeks;
}

function fmtDate(v: string, mode: 'short' | 'mid' | 'long'): string {
  if (!v) return '';
  const dt = new Date(`${v}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return v;
  if (mode === 'long') {
    return dt.toLocaleDateString('en-AU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  if (mode === 'mid') {
    return dt.toLocaleDateString('en-AU', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  }
  return dt.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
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
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
      </svg>
    </span>
  );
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

export function BookingWizardClient({
  initialPublicSettings,
}: {
  initialPublicSettings?: InitialPublicBookingSettings;
}) {
  const [step, setStep] = useState<number>(1);
  const [office, setOffice] = useState<OfficeOption>('Melbourne Head Office');
  const [meet, setMeet] = useState<MeetingOption>('Phone call');
  const [lang, setLang] = useState<LanguageOption>('English');
  const [svc, setSvc] = useState<ServiceKey>('free');
  const [topic, setTopic] = useState<string>(TOPIC_OPTIONS[0].value);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+61');
  const [phone, setPhone] = useState('');
  const [enquiryDetails, setEnquiryDetails] = useState('');
  const [whereNow, setWhereNow] = useState<'In Australia' | 'Outside Australia'>('In Australia');
  const [date, setDate] = useState('');
  const [time, setTime] = useState(DEFAULT_TIME_SLOTS[0].label);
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

  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [blockedDateError, setBlockedDateError] = useState('');
  const [timeSlots, setTimeSlots] = useState<SlotOption[]>(DEFAULT_TIME_SLOTS);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsMessage, setSlotsMessage] = useState('');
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
  const activeService = SERVICE_META[svc];
  const isVideo = meet === 'Video call';
  const isOutsideAu = whereNow === 'Outside Australia';
  const topicServiceType = getTopicServiceType(topic);
  const topicRequiresPaid = serviceRequiresPaidPackage(topicServiceType, getMeetingApiValue(meet));
  const isFreeDisabled = isVideo || isOutsideAu || topicRequiresPaid;
  const isOverseasDisabled = hideOverseasPackage(topicServiceType);
  const paidBookingDisabled = bookingRules.paidBookingDisabled;
  const showPublicNotice =
    paidBookingDisabled ||
    bookingRules.onlineBookingPaused ||
    bookingRules.christmasLeaveNoticeActive;
  const selectedDatePaused = Boolean(date && bookingRules.pauseAppliesToDate(date));

  const syncServiceForConstraints = (
    nextMeet: MeetingOption,
    nextWhere: 'In Australia' | 'Outside Australia',
    nextTopic: string,
    currentSvc: ServiceKey
  ) => {
    if (paidBookingDisabled) return;
    const nextSlug = getTopicServiceType(nextTopic);
    const hideFree =
      nextMeet === 'Video call' ||
      nextWhere === 'Outside Australia' ||
      serviceRequiresPaidPackage(nextSlug, getMeetingApiValue(nextMeet));
    const hideOverseas = hideOverseasPackage(nextSlug);
    let nextSvc = currentSvc;
    if (hideOverseas && nextSvc === 'overseas') nextSvc = 'advice';
    if (hideFree && nextSvc === 'free') {
      nextSvc =
        !hideOverseas && (nextWhere === 'Outside Australia' || nextSlug === 'international-migration')
          ? 'overseas'
          : 'advice';
    }
    if (nextSvc !== currentSvc) setSvc(nextSvc);
  };

  useEffect(() => {
    if (!paidBookingDisabled) return;
    if ((svc === 'advice' || svc === 'overseas') && !isFreeDisabled) {
      setSvc('free');
    }
    if (meet === 'Video call') {
      setMeet('Phone call');
    }
  }, [paidBookingDisabled, svc, isFreeDisabled, meet]);

  const handleMeetingChange = (nextMeet: MeetingOption) => {
    setMeet(nextMeet);
    syncServiceForConstraints(nextMeet, whereNow, topic, svc);
  };

  const handleWhereChange = (nextWhere: 'In Australia' | 'Outside Australia') => {
    setWhereNow(nextWhere);
    syncServiceForConstraints(meet, nextWhere, topic, svc);
  };

  const handleTopicChange = (nextTopic: string) => {
    setTopic(nextTopic);
    syncServiceForConstraints(meet, whereNow, nextTopic, svc);
  };

  // Fetch blocked dates for the currently displayed calendar month
  useEffect(() => {
    let cancelled = false;
    const officeApi = getOfficeApiValue(office);
    const effectiveServiceType = getTopicServiceType(topic);

    const monthStart = `${viewYear}-${pad2(viewMonth + 1)}-01`;
    const lastDay = new Date(viewYear, viewMonth + 1, 0).getDate();
    const monthEnd = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(lastDay)}`;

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
  }, [viewYear, viewMonth, office, topic, svc, activeService.isPaid, activeService.specificService]);

  // Fetch available time slots when a date is chosen
  useEffect(() => {
    if (!date) return;
    if (bookingRules.pauseAppliesToDate(date)) {
      setTimeSlots([]);
      setTime('');
      setSlotsLoading(false);
      setSlotsMessage(bookingRules.dateSelectionMessage);
      return;
    }

    let cancelled = false;
    const officeApi = getOfficeApiValue(office);
    const effectiveServiceType = getTopicServiceType(topic);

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

    setSlotsLoading(true);
    setSlotsMessage('');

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
  }, [date, office, topic, svc, activeService.isPaid, activeService.specificService, bookingRules, publicSettings.pauseOnlineBooking]);

  const scrollToForm = () => {
    if (typeof window !== 'undefined') {
      const formEl = document.getElementById('nb4-form');
      if (formEl) {
        const top = formEl.getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const validateStep3 = (): boolean => {
    if (date && bookingRules.pauseAppliesToDate(date)) {
      setSubmitError(bookingRules.submitBlockedMessage);
      scrollToForm();
      return false;
    }

    const errors: Record<string, boolean> = {};
    let firstInvalidEl: HTMLElement | null = null;

    if (fullName.trim().length < 2) {
      errors.name = true;
      firstInvalidEl = firstInvalidEl || document.getElementById('f-name');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = true;
      firstInvalidEl = firstInvalidEl || document.getElementById('f-email');
    }
    if (phone.replace(/\D/g, '').length < 6) {
      errors.phone = true;
      firstInvalidEl = firstInvalidEl || document.getElementById('f-phone');
    }
    const enquiryText = enquiryDetails.trim();
    if (enquiryText.length < 10 || enquiryText.length > 1000) {
      errors.enquiry = true;
      firstInvalidEl = firstInvalidEl || document.getElementById('f-enquiry');
    }
    if (!date || Boolean(blockedDateError) || blockedDates.includes(date)) {
      errors.date = true;
      firstInvalidEl = firstInvalidEl || document.getElementById('f-cal');
    }
    const slotOk = timeSlots.some((s) => s.label === time || s.value === time);
    if (!slotOk) {
      errors.time = true;
      firstInvalidEl = firstInvalidEl || document.getElementById('f-time-panel') || document.getElementById('f-cal');
    }
    if (!consent) {
      errors.consent = true;
      firstInvalidEl = firstInvalidEl || document.getElementById('f-consent');
    }

    setFieldErrors(errors);

    if (firstInvalidEl) {
      firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof firstInvalidEl.focus === 'function') {
        setTimeout(() => firstInvalidEl?.focus({ preventScroll: true }), 300);
      }
    }

    return Object.keys(errors).length === 0;
  };

  const handleConfirmSubmit = async () => {
    if (date && bookingRules.pauseAppliesToDate(date)) {
      setSubmitError(bookingRules.submitBlockedMessage);
      return;
    }
    if (paidBookingDisabled && activeService.isPaid) {
      setSubmitError(bookingRules.publicNotice);
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setSubmitError('Please complete the security check before confirming.');
      return;
    }

    const slotForSubmit = timeSlots.find((s) => s.label === time || s.value === time);
    if (!date || !slotForSubmit || !normalizeAppointmentTime(slotForSubmit.value)) {
      setSubmitError('Please choose an available appointment time for your selected date.');
      setStep(3);
      scrollToForm();
      return;
    }

    const enquiryText = enquiryDetails.trim();
    if (enquiryText.length < 10 || enquiryText.length > 1000) {
      setSubmitError('Please describe your enquiry in 10 to 1000 characters.');
      setStep(3);
      scrollToForm();
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const officeApi = getOfficeApiValue(office);
    const effectiveServiceType = getTopicServiceType(topic);

    const appointmentTimeVal = slotForSubmit.value;

    const detailParts: string[] = [
      enquiryText,
      `Location now: ${whereNow}`,
      `Topic: ${topic}`,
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
          service_type: effectiveServiceType,
          specific_service: activeService.specificService,
          enquiry_details: enquiryPayload,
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
        scrollToForm();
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

  const goToStep = (target: number) => {
    setSubmitError('');
    if (target > step && step === 2) {
      if (paidBookingDisabled && isFreeDisabled) {
        setSubmitError(bookingRules.publicNotice);
        scrollToForm();
        return;
      }
      if (isFreeDisabled && svc === 'free') {
        setSubmitError('This appointment is available as a paid consultation only.');
        scrollToForm();
        return;
      }
      if (isOverseasDisabled && svc === 'overseas') {
        setSubmitError('Please choose Migration Advice for this service.');
        scrollToForm();
        return;
      }
    }
    if (target > step && step === 3 && !validateStep3()) {
      return;
    }
    if (target === 5) {
      void handleConfirmSubmit();
      return;
    }
    setStep(target);
    scrollToForm();
  };

  // Calendar grid generation
  const viewDate = new Date(viewYear, viewMonth, 1);
  const calTitle = viewDate.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' });
  const leadBlanks = (viewDate.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const isPrevDisabled = viewYear < today.getFullYear() || (viewYear === today.getFullYear() && viewMonth <= today.getMonth());
  const isNextDisabled = viewYear > maxDate.getFullYear() || (viewYear === maxDate.getFullYear() && viewMonth >= maxDate.getMonth());

  const isDaySelectable = (dt: Date, iso: string): boolean => {
    const wd = dt.getDay();
    const mmdd = `${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
    if (dt <= today || dt > maxDate) return false;
    if (wd === 0 || wd === 6) return false;
    if (HOLIDAY_MMDD.includes(mmdd)) return false;
    if (blockedDates.includes(iso)) return false;
    return true;
  };

  const calendarWeeks = buildCalendarWeeks(viewYear, viewMonth, leadBlanks, daysInMonth);
  const morningSlots = timeSlots.filter((s) => isMorningSlotValue(s.value));
  const afternoonSlots = timeSlots.filter((s) => !isMorningSlotValue(s.value));

  const step1Summary = `${office.replace(' Head Office', '').replace(' Office', '')} · ${meet} · ${lang}`;
  const step2Summary = `${activeService.shortName} · ${topic.split(' (')[0]}`;
  const step3Summary = `${fullName.trim()}${date ? ` · ${fmtDate(date, 'short')}, ${time}` : ''}`;

  const sidebarSteps: Array<{ num: number; title: string; defaultSub: string; liveSub?: string }> = [
    { num: 1, title: 'Location', defaultSub: 'Office, meeting type, language', liveSub: step1Summary },
    { num: 2, title: 'Service', defaultSub: 'Appointment type and topic', liveSub: step2Summary },
    { num: 3, title: 'Details', defaultSub: 'Your contact details and time', liveSub: step3Summary },
    { num: 4, title: 'Confirm', defaultSub: 'Check and send your request' },
  ];

  return (
    <form className="nb4 nb5" id="nb4-form" noValidate onSubmit={(e) => e.preventDefault()}>
      <div
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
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

      <aside className="nb4-side" aria-label="Booking progress">
        <p className="nb4-side-t">Your appointment</p>
        <ol className="nb4-steps" id="nb4-steps">
          {sidebarSteps.map((item) => {
            const isOn = step === item.num;
            const isDone = item.num < step || step === 5;
            const cls = isOn ? 'on' : isDone ? 'done' : '';
            const subText = item.num < step && item.liveSub ? item.liveSub : item.defaultSub;
            return (
              <li key={item.num} className={cls || undefined} aria-current={isOn ? 'step' : undefined}>
                <button
                  type="button"
                  onClick={() => {
                    if (step < 5 && item.num < step) {
                      goToStep(item.num);
                    }
                  }}
                >
                  <span className="n">{item.num}</span>
                  <span className="tx">
                    <b>{item.title}</b>
                    <small>{subText}</small>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="nb4-fee">
          <span>Consultation fee</span>
          <strong id="nb4-fee">{svc === 'free' ? 'Free' : '$150 AUD incl GST'}</strong>
        </div>
        <div className="nb4-mbar" aria-hidden="true">
          <span id="nb4-mbar" style={{ width: `${step >= 5 ? 100 : step * 25}%` }} />
        </div>
      </aside>

      <div className="nb4-main">
        {/* STEP 1 */}
        <div className="nb4-pane" data-step="1" hidden={step !== 1}>
          <div className="nb4-head">
            <span className="nb4-eyebrow">Step 1 of 4</span>
            <h3>Location and meeting</h3>
            <p>Choose your office, how you want to meet and your language.</p>
          </div>
          {showPublicNotice ? (
            <p className="nb2-help warn" role="status">
              {bookingRules.publicNotice}
            </p>
          ) : null}

          <fieldset className="rg">
            <legend>
              Office location <span className="req">*</span>
            </legend>
            <div className="rg-opts cl c2">
              {(['Melbourne Head Office', 'Adelaide Office'] as OfficeOption[]).map((opt) => (
                <label key={opt} className="ro">
                  <input
                    type="radio"
                    name="office"
                    value={opt}
                    checked={office === opt}
                    onChange={() => setOffice(opt)}
                  />
                  <span className="dot" />
                  <span className="t">{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="rg">
            <legend>
              Meeting type <span className="req">*</span>
            </legend>
            <div className="rg-opts cl c3">
              <label className="ro">
                <input
                  type="radio"
                  name="meet"
                  value="Phone call"
                  checked={meet === 'Phone call'}
                  onChange={() => handleMeetingChange('Phone call')}
                />
                <span className="dot" />
                <span className="t">
                  Phone call<small>We call you</small>
                </span>
              </label>
              <label className="ro">
                <input
                  type="radio"
                  name="meet"
                  value="In person"
                  checked={meet === 'In person'}
                  onChange={() => handleMeetingChange('In person')}
                />
                <span className="dot" />
                <span className="t">
                  In person<small>At our office</small>
                </span>
              </label>
              <label className={`ro${paidBookingDisabled ? ' ro-disabled' : ''}`}>
                <input
                  type="radio"
                  name="meet"
                  value="Video call"
                  disabled={paidBookingDisabled}
                  checked={meet === 'Video call'}
                  onChange={() => handleMeetingChange('Video call')}
                />
                <span className="dot" />
                <span className="t">
                  Video call<small>Paid appointment</small>
                </span>
              </label>
            </div>
          </fieldset>

          <fieldset className="rg">
            <legend>
              Preferred language <span className="req">*</span>
            </legend>
            <div className="rg-opts cl c3">
              {(['English', 'Hindi', 'Punjabi'] as LanguageOption[]).map((opt) => (
                <label key={opt} className="ro">
                  <input
                    type="radio"
                    name="lang"
                    value={opt}
                    checked={lang === opt}
                    onChange={() => setLang(opt)}
                  />
                  <span className="dot" />
                  <span className="t">{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* STEP 2 */}
        <div className="nb4-pane" data-step="2" hidden={step !== 2}>
          <div className="nb4-head">
            <span className="nb4-eyebrow">Step 2 of 4</span>
            <h3>Service</h3>
            <p>Choose the appointment type and what you need help with.</p>
          </div>

          <fieldset className="rg">
            <legend>
              Appointment type <span className="req">*</span>
            </legend>
            <div className="rg-opts cl c1">
              {(['free', 'advice', 'overseas'] as ServiceKey[]).map((key) => {
                const meta = SERVICE_META[key];
                const disabled =
                  (key === 'free' && isFreeDisabled) ||
                  (key === 'overseas' && isOverseasDisabled) ||
                  (paidBookingDisabled && key !== 'free');
                return (
                  <label
                    key={key}
                    className={`ro ro-lg${disabled ? ' ro-disabled' : ''}`}
                    data-svc={key}
                  >
                    <input
                      type="radio"
                      name="svc"
                      value={key}
                      disabled={disabled}
                      checked={svc === key}
                      onChange={() => setSvc(key)}
                    />
                    <span className="dot" />
                    <span className="t">
                      <b>
                        <span>
                          {meta.shortName} <em>{meta.duration}</em>
                        </span>
                        {key === 'advice' ? <span className="svc-rec">Recommended</span> : null}
                      </b>
                      <small>{meta.description}</small>
                    </span>
                    <span className={`fee${key === 'free' ? ' free' : ''}`}>{meta.fee}</span>
                  </label>
                );
              })}
            </div>
            <p
              className={`nb2-help${showPublicNotice || isVideo || isOutsideAu ? ' warn' : ''}`}
              id="f-svc-help"
            >
              {showPublicNotice
                ? bookingRules.publicNotice
                : isVideo
                  ? 'Video calls are paid appointments, so the free consultation is not available.'
                  : isOutsideAu || topicServiceType === 'international-migration'
                    ? 'The free consultation is only for clients currently in Australia.'
                    : topicRequiresPaid
                      ? 'This visa matter is a paid appointment, so the free consultation is not available.'
                      : ''}
            </p>
          </fieldset>

          <fieldset className="rg">
            <legend>
              What do you need help with? <span className="req">*</span>
            </legend>
            <div className="rg-opts cl c2 topic-list">
              {TOPIC_OPTIONS.map((t) => (
                <label key={t.value} className="ro">
                  <input
                    type="radio"
                    name="topic"
                    value={t.value}
                    checked={topic === t.value}
                    onChange={() => handleTopicChange(t.value)}
                  />
                  <span className="dot" />
                  <span className="t">
                    {t.title}
                    {t.sub ? <i>{t.sub}</i> : null}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* STEP 3 */}
        <div className="nb4-pane" data-step="3" hidden={step !== 3}>
          <div className="nb4-head">
            <span className="nb4-eyebrow">Step 3 of 4</span>
            <h3>Your details</h3>
            <p>Tell us who you are and when suits you.</p>
          </div>

          <div className="nb2-grid c2">
            <div className={`nb2-f${fieldErrors.name ? ' is-bad' : ''}`}>
              <label htmlFor="f-name">
                Full name <span className="req">*</span>
              </label>
              <input
                id="f-name"
                type="text"
                autoComplete="name"
                placeholder="As on your passport"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: false }));
                }}
              />
              <p className="nb2-err">Please enter your full name.</p>
            </div>

            <div className={`nb2-f${fieldErrors.email ? ' is-bad' : ''}`}>
              <label htmlFor="f-email">
                Email <span className="req">*</span>
              </label>
              <input
                id="f-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: false }));
                }}
              />
              <p className="nb2-err">Please enter a valid email address.</p>
            </div>

            <div className={`nb2-f full${fieldErrors.phone ? ' is-bad' : ''}`}>
              <label htmlFor="f-phone">
                Phone <span className="req">*</span>
              </label>
              <div className="nb2-phone">
                <PhoneField
                  id="f-phone"
                  required
                  autoDetect={false}
                  showIsoCode
                  dial={countryCode}
                  onDialChange={setCountryCode}
                  value={phone}
                  onValueChange={(v) => {
                    setPhone(v);
                    if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: false }));
                  }}
                  selectClassName="nb2-phone-btn hp-phone-btn"
                  inputClassName="w-full min-w-0"
                />
              </div>
              <p className="nb2-err">Please enter a phone number we can reach you on.</p>
            </div>

            <div className={`nb2-f full${fieldErrors.enquiry ? ' is-bad' : ''}`}>
              <label htmlFor="f-enquiry">
                Details of Enquiry <span className="req">*</span>
              </label>
              <textarea
                id="f-enquiry"
                name="enquiry_details"
                required
                rows={5}
                maxLength={1000}
                placeholder="Please provide detailed information about your enquiry..."
                value={enquiryDetails}
                onChange={(e) => {
                  setEnquiryDetails(e.target.value);
                  if (fieldErrors.enquiry) setFieldErrors((p) => ({ ...p, enquiry: false }));
                }}
              />
              <p className="nb2-err">Please provide details about your enquiry.</p>
            </div>
          </div>

          <fieldset className="rg rg-top">
            <legend>
              Where are you now? <span className="req">*</span>
            </legend>
            <div className="rg-opts cl c2">
              {(['In Australia', 'Outside Australia'] as const).map((opt) => (
                <label key={opt} className="ro">
                  <input
                    type="radio"
                    name="where"
                    value={opt}
                    checked={whereNow === opt}
                    onChange={() => handleWhereChange(opt)}
                  />
                  <span className="dot" />
                  <span className="t">{opt}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="rg dt-picker">
            <legend>
              Choose a date and time <span className="req">*</span>
            </legend>
            <p className="dt-hint">
              {bookingRules.onlineBookingPaused
                ? 'During our Christmas break, times cannot be selected online. Tap a date for how to book by phone.'
                : 'Tap a date, then pick a time just below it. Times are Melbourne / Adelaide time.'}
            </p>
            {showPublicNotice ? (
              <p className="nb2-help warn" role="status">
                {bookingRules.publicNotice}
              </p>
            ) : null}
            <input type="hidden" id="f-date" value={date} />
            <div className="cal cal-v2" id="f-cal" tabIndex={-1}>
              <div className="cal-head">
                <button
                  type="button"
                  className="cal-nav"
                  id="cal-prev"
                  aria-label="Previous month"
                  disabled={isPrevDisabled}
                  onClick={() => {
                    const prev = new Date(viewYear, viewMonth - 1, 1);
                    setViewYear(prev.getFullYear());
                    setViewMonth(prev.getMonth());
                  }}
                >
                  <svg viewBox="0 0 24 24">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <strong id="cal-title" aria-live="polite">
                  {calTitle}
                </strong>
                <button
                  type="button"
                  className="cal-nav"
                  id="cal-next"
                  aria-label="Next month"
                  disabled={isNextDisabled}
                  onClick={() => {
                    const next = new Date(viewYear, viewMonth + 1, 1);
                    setViewYear(next.getFullYear());
                    setViewMonth(next.getMonth());
                  }}
                >
                  <svg viewBox="0 0 24 24">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
              <div className="cal-wk cal-wk-v2" aria-hidden="true">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className="cal-body">
                {calendarWeeks.map((week, weekIdx) => {
                  const showTimes = Boolean(date && week.some((cell) => cell?.iso === date));
                  return (
                    <React.Fragment key={`w-${weekIdx}`}>
                      <div className="cal-week">
                        {week.map((cell, cellIdx) => {
                          if (!cell) {
                            return <span key={`e-${weekIdx}-${cellIdx}`} className="cal-empty" />;
                          }
                          const { dayNum, dt, iso } = cell;
                          const ok = isDaySelectable(dt, iso);
                          const isSel = date === iso;
                          const isToday = dt.getTime() === today.getTime();
                          const isClosed = !ok;
                          const cls = [
                            isSel ? 'sel' : '',
                            isToday ? 'today' : '',
                            isClosed ? 'closed' : 'open',
                          ]
                            .filter(Boolean)
                            .join(' ');
                          return (
                            <button
                              key={iso}
                              type="button"
                              data-d={iso}
                              disabled={!ok}
                              className={cls}
                              aria-pressed={isSel}
                              aria-label={`${dt.toLocaleDateString('en-AU', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                              })}${ok ? '' : ' (unavailable)'}`}
                              onClick={() => {
                                if (!ok) return;
                                setDate(iso);
                                setTime('');
                                setBlockedDateError('');
                                if (fieldErrors.date) setFieldErrors((p) => ({ ...p, date: false }));
                                if (fieldErrors.time) setFieldErrors((p) => ({ ...p, time: false }));
                              }}
                            >
                              {dayNum}
                            </button>
                          );
                        })}
                      </div>
                      {showTimes ? (
                        <div className="cal-times" id="f-time-panel" role="group" aria-labelledby="cal-times-label">
                          <p className="cal-times-h" id="cal-times-label">
                            {selectedDatePaused
                              ? `Appointments — ${fmtDateTimesHeading(date)}`
                              : `Times on ${fmtDateTimesHeading(date)}`}
                          </p>
                          {selectedDatePaused ? (
                            <p className="cal-times-empty cal-times-paused">
                              {bookingRules.dateSelectionMessage}{' '}
                              <a href={BOOKING_OFFICE_PHONE_HREF}>+61 3 9602 1330</a>.
                            </p>
                          ) : slotsLoading ? (
                            <p className="cal-times-empty">Loading available times…</p>
                          ) : timeSlots.length === 0 ? (
                            <p className="cal-times-empty">
                              {slotsMessage ||
                                'No times available on this date. Choose another day.'}
                            </p>
                          ) : (
                            <>
                              {morningSlots.length > 0 ? (
                                <div className="cal-times-group">
                                  <p className="cal-times-k">Morning</p>
                                  <div className="cal-time-pills">
                                    {morningSlots.map((slot) => (
                                      <button
                                        key={slot.value}
                                        type="button"
                                        className={`cal-time-pill${
                                          time === slot.label || time === slot.value ? ' sel' : ''
                                        }`}
                                        aria-pressed={time === slot.label || time === slot.value}
                                        onClick={() => {
                                          setTime(slot.label);
                                          if (fieldErrors.time) setFieldErrors((p) => ({ ...p, time: false }));
                                        }}
                                      >
                                        {slot.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ) : null}
                              {afternoonSlots.length > 0 ? (
                                <div className="cal-times-group">
                                  <p className="cal-times-k">Afternoon</p>
                                  <div className="cal-time-pills">
                                    {afternoonSlots.map((slot) => (
                                      <button
                                        key={slot.value}
                                        type="button"
                                        className={`cal-time-pill${
                                          time === slot.label || time === slot.value ? ' sel' : ''
                                        }`}
                                        aria-pressed={time === slot.label || time === slot.value}
                                        onClick={() => {
                                          setTime(slot.label);
                                          if (fieldErrors.time) setFieldErrors((p) => ({ ...p, time: false }));
                                        }}
                                      >
                                        {slot.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ) : null}
                            </>
                          )}
                        </div>
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </div>
              <div className="cal-legend" aria-hidden="true">
                <span>
                  <i className="sw open" /> Available
                </span>
                <span>
                  <i className="sw closed" /> Closed (weekends and public holidays)
                </span>
              </div>
            </div>
            <p className={`nb2-err${fieldErrors.date || blockedDateError ? ' show' : ''}`} id="f-date-err">
              {blockedDateError || 'Please choose a date.'}
            </p>
            <p className={`nb2-err${fieldErrors.time ? ' show' : ''}`} id="f-time-err">
              Please choose a time.
            </p>
          </fieldset>

          <label className="nb2-consent nb4-consent">
            <input
              type="checkbox"
              id="f-consent"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (fieldErrors.consent) setFieldErrors((p) => ({ ...p, consent: false }));
              }}
            />
            <span>
              I agree that Bansal Immigration may contact me about this appointment. I have read
              the <Link href="/privacy-policy">privacy policy</Link>.
            </span>
          </label>
          <p className={`nb2-err${fieldErrors.consent ? ' show' : ''}`} id="f-consent-err">
            Please tick this box to continue.
          </p>

          {turnstileSiteKey ? (
            <div style={{ marginTop: '20px' }}>
              <TurnstileField resetKey={turnstileKey} onToken={setTurnstileToken} eager />
            </div>
          ) : null}
        </div>

        {/* STEP 4 */}
        <div className="nb4-pane" data-step="4" hidden={step !== 4}>
          <div className="nb4-head">
            <span className="nb4-eyebrow">Step 4 of 4</span>
            <h3>Review and confirm</h3>
            <p>Check your details. Use Change to edit any line.</p>
          </div>

          <dl className="nb4-review">
            <div>
              <dt>Office</dt>
              <dd>{office}</dd>
              <button type="button" onClick={() => goToStep(1)}>
                Change
              </button>
            </div>
            <div>
              <dt>Meeting type</dt>
              <dd>{meet}</dd>
              <button type="button" onClick={() => goToStep(1)}>
                Change
              </button>
            </div>
            <div>
              <dt>Language</dt>
              <dd>{lang}</dd>
              <button type="button" onClick={() => goToStep(1)}>
                Change
              </button>
            </div>
            <div>
              <dt>Appointment</dt>
              <dd>{activeService.name}</dd>
              <button type="button" onClick={() => goToStep(2)}>
                Change
              </button>
            </div>
            <div>
              <dt>Topic</dt>
              <dd>{topic}</dd>
              <button type="button" onClick={() => goToStep(2)}>
                Change
              </button>
            </div>
            <div>
              <dt>Name</dt>
              <dd>{fullName.trim() || '—'}</dd>
              <button type="button" onClick={() => goToStep(3)}>
                Change
              </button>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{email.trim() || '—'}</dd>
              <button type="button" onClick={() => goToStep(3)}>
                Change
              </button>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{phone.trim() ? `${countryCode} ${phone.trim()}` : '—'}</dd>
              <button type="button" onClick={() => goToStep(3)}>
                Change
              </button>
            </div>
            <div>
              <dt>Details of Enquiry</dt>
              <dd>{enquiryDetails.trim() || '—'}</dd>
              <button type="button" onClick={() => goToStep(3)}>
                Change
              </button>
            </div>
            <div>
              <dt>Location now</dt>
              <dd>{whereNow}</dd>
              <button type="button" onClick={() => goToStep(3)}>
                Change
              </button>
            </div>
            <div>
              <dt>Preferred time</dt>
              <dd>{date ? `${fmtDate(date, 'long')}, ${time}` : '—'}</dd>
              <button type="button" onClick={() => goToStep(3)}>
                Change
              </button>
            </div>
            <div className="fee">
              <dt>Fee</dt>
              <dd>{svc === 'free' ? 'Free' : '$150 AUD incl GST'}</dd>
            </div>
          </dl>

          <p className="nb2-small">
            We email you to confirm your time, usually within one business day. You pay the fee
            (if any) only after we confirm. Urgent? Call{' '}
            <a href="tel:+61396021330">+61 3 9602 1330</a>.
          </p>

          {submitError ? (
            <div className="x-errbanner" role="alert">
              {submitError}
            </div>
          ) : null}
        </div>

        {/* DONE */}
        <div className="nb2-done" id="nb4-done" hidden={step !== 5}>
          <span className="nb2-done-ic">
            <span className="i">
              <svg viewBox="0 0 24 24">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
          </span>
          <h2>Request received</h2>
          <p>{bookingSuccessMsg}</p>
          {bookingRef ? (
            <p className="nb2-small" style={{ fontWeight: 700, color: 'var(--navy)' }}>
              {bookingRef}
            </p>
          ) : null}
        </div>

        <div className="nb4-foot" id="nb4-foot" hidden={step === 5}>
          <button
            type="button"
            className="btn nb4-back"
            id="nb4-back"
            hidden={step === 1}
            disabled={submitting}
            onClick={() => {
              if (step > 1) goToStep(step - 1);
            }}
          >
            <ArrowLeftIcon />
            Back
          </button>
          <button
            type="button"
            className="btn btn-primary nb4-next"
            id="nb4-next"
            disabled={submitting}
            onClick={() => goToStep(step + 1)}
          >
            <span id="nb4-next-lbl">
              {submitting && step === 4 ? 'Sending…' : STEP_LABELS[step] || ''}
            </span>
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </form>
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
