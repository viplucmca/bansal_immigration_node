import {
  BOOKING_OFFICE_PHONE,
  CHRISTMAS_LEAVE_NOTICE,
  TEMP_CHRISTMAS_PAUSE_ALL_DATES,
  isChristmasLeaveNoticeActive,
} from '@/lib/appointment/bookingPause';

export type BookingPublicSettings = {
  disablePaidOnline: boolean;
  pauseOnlineBooking: boolean;
  pauseFromDate: string | null;
  pauseUntilDate: string | null;
  blockOnlineFromDate: string | null;
  blockOnlineUntilDate: string | null;
  publicNotice: string | null;
  dateSelectionMessage: string | null;
};

export const DEFAULT_PUBLIC_NOTICE = `Christmas break: online booking is paused and paid appointments are not available. Please call ${BOOKING_OFFICE_PHONE}.`;

export const DEFAULT_DATE_SELECTION_MESSAGE =
  'For an appointment please call our number — we are on a Christmas break and online booking is unavailable. Call us on';

export type BookingPublicRules = {
  paidBookingDisabled: boolean;
  onlineBookingPaused: boolean;
  christmasLeaveNoticeActive: boolean;
  pauseAppliesToToday: boolean;
  pauseAppliesToDate: (ymd: string) => boolean;
  publicNotice: string;
  dateSelectionMessage: string;
  submitBlockedMessage: string;
};

export function emptyBookingPublicSettings(): BookingPublicSettings {
  return {
    disablePaidOnline: false,
    pauseOnlineBooking: false,
    pauseFromDate: null,
    pauseUntilDate: null,
    blockOnlineFromDate: null,
    blockOnlineUntilDate: null,
    publicNotice: null,
    dateSelectionMessage: null,
  };
}

function ymdOrNull(value: unknown): string | null {
  if (!value) return null;
  const text = value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : null;
}

export function melbourneTodayYmd(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Australia/Melbourne',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function dateInInclusiveRange(ymd: string, from: string | null, until: string | null): boolean {
  if (!from && !until) return true;
  if (from && ymd < from) return false;
  if (until && ymd > until) return false;
  return true;
}

export function enumerateDatesInRange(from: string, until: string): string[] {
  if (until < from) return [];
  const out: string[] = [];
  const cursor = new Date(`${from}T12:00:00`);
  const end = new Date(`${until}T12:00:00`);
  while (cursor <= end) {
    out.push(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() + 1);
  }
  return out;
}

export function bookingPublicSettingsToApi(settings: BookingPublicSettings) {
  return {
    disable_paid_online: settings.disablePaidOnline,
    pause_online_booking: settings.pauseOnlineBooking,
    pause_from_date: settings.pauseFromDate,
    pause_until_date: settings.pauseUntilDate,
    block_online_from_date: settings.blockOnlineFromDate,
    block_online_until_date: settings.blockOnlineUntilDate,
    public_notice: settings.publicNotice,
    date_selection_message: settings.dateSelectionMessage,
  };
}

export function bookingPublicSettingsFromApi(raw: Record<string, unknown>): BookingPublicSettings {
  return {
    disablePaidOnline: Boolean(raw.disable_paid_online),
    pauseOnlineBooking: Boolean(raw.pause_online_booking),
    pauseFromDate: ymdOrNull(raw.pause_from_date),
    pauseUntilDate: ymdOrNull(raw.pause_until_date),
    blockOnlineFromDate: ymdOrNull(raw.block_online_from_date),
    blockOnlineUntilDate: ymdOrNull(raw.block_online_until_date),
    publicNotice: typeof raw.public_notice === 'string' ? raw.public_notice.trim() || null : null,
    dateSelectionMessage:
      typeof raw.date_selection_message === 'string' ? raw.date_selection_message.trim() || null : null,
  };
}

export function evaluateBookingPublicRules(
  settings: BookingPublicSettings,
  today: string = melbourneTodayYmd()
): BookingPublicRules {
  const christmasLeaveNoticeActive = isChristmasLeaveNoticeActive(today);
  const publicNotice = TEMP_CHRISTMAS_PAUSE_ALL_DATES
    ? DEFAULT_PUBLIC_NOTICE
    : christmasLeaveNoticeActive
      ? CHRISTMAS_LEAVE_NOTICE
      : settings.publicNotice || DEFAULT_PUBLIC_NOTICE;
  const dateSelectionMessage = TEMP_CHRISTMAS_PAUSE_ALL_DATES
    ? DEFAULT_DATE_SELECTION_MESSAGE
    : settings.dateSelectionMessage || DEFAULT_DATE_SELECTION_MESSAGE;
  const submitBlockedMessage = TEMP_CHRISTMAS_PAUSE_ALL_DATES
    ? `For an appointment please call ${BOOKING_OFFICE_PHONE} — we are on a Christmas break and online booking is unavailable.`
    : `Online booking is unavailable for the selected period. Please call ${BOOKING_OFFICE_PHONE} to arrange an appointment.`;

  const pauseAppliesToDate = (ymd: string) => {
    if (TEMP_CHRISTMAS_PAUSE_ALL_DATES) return true;
    if (!settings.pauseOnlineBooking) return false;
    return dateInInclusiveRange(ymd, settings.pauseFromDate, settings.pauseUntilDate);
  };

  const onlineBookingPaused =
    TEMP_CHRISTMAS_PAUSE_ALL_DATES || settings.pauseOnlineBooking;

  return {
    paidBookingDisabled:
      TEMP_CHRISTMAS_PAUSE_ALL_DATES || settings.disablePaidOnline,
    onlineBookingPaused,
    christmasLeaveNoticeActive,
    pauseAppliesToToday: pauseAppliesToDate(today),
    pauseAppliesToDate,
    publicNotice,
    dateSelectionMessage,
    submitBlockedMessage,
  };
}

export function blockedOnlineDatesInWindow(
  settings: BookingPublicSettings,
  startDate: string,
  endDate: string
): string[] {
  const from = settings.blockOnlineFromDate;
  const until = settings.blockOnlineUntilDate;
  if (!from || !until) return [];
  const rangeStart = from > startDate ? from : startDate;
  const rangeEnd = until < endDate ? until : endDate;
  if (rangeEnd < rangeStart) return [];
  return enumerateDatesInRange(rangeStart, rangeEnd);
}