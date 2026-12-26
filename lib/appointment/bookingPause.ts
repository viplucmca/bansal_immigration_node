/** Public booking phone shown when online booking is paused (admin settings). */
export const BOOKING_OFFICE_PHONE = '+61 3 9602 1330';
export const BOOKING_OFFICE_PHONE_LOCAL = '03 9602 1330';
export const BOOKING_OFFICE_PHONE_HREF = 'tel:+61396021330';
export const BOOKING_ADELAIDE_PHONE = '+61 8 8317 1340';

/**
 * Temporary Christmas pause for every calendar date.
 * Keep false so Christmas dates are controlled by admin blocked times.
 */
export const TEMP_CHRISTMAS_PAUSE_ALL_DATES = false;

/** Show the Christmas leave call-us notice on the public booking page. */
export const CHRISTMAS_LEAVE_NOTICE_FROM = '2026-12-22';
export const CHRISTMAS_LEAVE_NOTICE_UNTIL = '2027-01-03';
export const CHRISTMAS_LEAVE_NOTICE =
  `Christmas break: we are on leave until 3 Jan 2027. Please call ${BOOKING_OFFICE_PHONE} (Melbourne) or ${BOOKING_ADELAIDE_PHONE} (Adelaide). You can book an appointment online from 4 Jan 2027.`;

export function isChristmasLeaveNoticeActive(today: string): boolean {
  return today >= CHRISTMAS_LEAVE_NOTICE_FROM && today <= CHRISTMAS_LEAVE_NOTICE_UNTIL;
}

/** Online booking pause. Set `NEXT_PUBLIC_BOOKING_PAUSED=1` to pause without a deploy edit. */
export function isOnlineBookingPaused(): boolean {
  const env = process.env.NEXT_PUBLIC_BOOKING_PAUSED;
  if (env === '0' || env === 'false') return false;
  if (env === '1' || env === 'true') return true;
  return false;
}

export const BOOKING_PAUSED_NOTICE =
  'Online appointments are paused and only available after 4 Jan 2027. If you need an urgent appointment, please call 03 9602 1330.';

export function bookingPausedDateMessage(): string {
  return (
    'Online appointments are paused and only available after 4 Jan 2027. ' +
    'If you need an urgent appointment, please call'
  );
}

export function bookingPausedSubmitMessage(): string {
  return BOOKING_PAUSED_NOTICE;
}
