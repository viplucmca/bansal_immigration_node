export const BOOKING_OFFICE_PHONE = '+61 3 9602 1330';
export const BOOKING_OFFICE_PHONE_HREF = 'tel:+61396021330';

/** Online booking paused (Christmas break). Set `NEXT_PUBLIC_BOOKING_PAUSED=0` to restore without a deploy edit. */
export function isOnlineBookingPaused(): boolean {
  const env = process.env.NEXT_PUBLIC_BOOKING_PAUSED;
  if (env === '0' || env === 'false') return false;
  if (env === '1' || env === 'true') return true;
  return true;
}

export function bookingPausedDateMessage(): string {
  return (
    'We are on a Christmas break and online appointments are not available. ' +
    'Paid appointments cannot be booked online at this time. ' +
    'To make an appointment, please call us on'
  );
}

export function bookingPausedSubmitMessage(): string {
  return `Online booking is unavailable during our Christmas break. Please call ${BOOKING_OFFICE_PHONE} to arrange an appointment.`;
}