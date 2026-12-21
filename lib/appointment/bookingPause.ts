export const BOOKING_OFFICE_PHONE = '+61 3 9602 1330';
export const BOOKING_OFFICE_PHONE_LOCAL = '03 9602 1330';
export const BOOKING_OFFICE_PHONE_HREF = 'tel:+61396021330';

/** Online booking paused until after 4 Jan 2027. Set `NEXT_PUBLIC_BOOKING_PAUSED=0` to restore without a deploy edit. */
export function isOnlineBookingPaused(): boolean {
  const env = process.env.NEXT_PUBLIC_BOOKING_PAUSED;
  if (env === '0' || env === 'false') return false;
  if (env === '1' || env === 'true') return true;
  return true;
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