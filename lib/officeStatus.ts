/** Hours: Monday to Friday, 9:30 am to 6:00 pm, in the office time zone. */
export function officeStatus(timeZone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-AU', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = get('weekday');
  const mins = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10);
  const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
  const opens = 9 * 60 + 30;
  const closes = 18 * 60;
  if (weekday && mins >= opens && mins < closes) {
    return { open: true, label: 'Open now' };
  }
  if (weekday && mins < opens) {
    return { open: false, label: 'Opens today at 9:30 am' };
  }
  if (day === 'Fri' || day === 'Sat' || day === 'Sun') {
    return { open: false, label: 'Opens Monday at 9:30 am' };
  }
  return { open: false, label: 'Opens tomorrow at 9:30 am' };
}