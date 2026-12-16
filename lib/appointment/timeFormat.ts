function pad(n: number) {
  return String(n).padStart(2, '0');
}

/** Normalize user/API times to 24h `HH:MM` for storage and slot matching. */
export function normalizeAppointmentTime(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^\d{2}:\d{2}$/.test(trimmed)) return trimmed;
  if (/^\d{2}:\d{2}:\d{2}$/.test(trimmed)) return trimmed.slice(0, 5);

  const twelve = trimmed.match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i);
  if (twelve) {
    let h = Number(twelve[1]);
    const m = twelve[2];
    const ap = twelve[3].toLowerCase();
    if (ap === 'pm' && h < 12) h += 12;
    if (ap === 'am' && h === 12) h = 0;
    return `${pad(h)}:${m}`;
  }

  return null;
}

export function displayAppointmentTime(hi: string): string {
  const match = hi.match(/^(\d{2}):(\d{2})$/);
  if (!match) return hi;
  const total = Number(match[1]) * 60 + Number(match[2]);
  const h24 = Math.floor(total / 60);
  const m = total % 60;
  const suffix = h24 >= 12 ? 'pm' : 'am';
  const h12 = h24 % 12 || 12;
  return `${h12}:${pad(m)} ${suffix}`;
}

export function laravelSlotMatches(entry: unknown, normalized: string): boolean {
  if (typeof entry === 'string') {
    return normalizeAppointmentTime(entry) === normalized;
  }
  if (!entry || typeof entry !== 'object') return false;
  const s = entry as Record<string, unknown>;
  for (const key of ['time', 'value', 'display', 'label']) {
    const v = s[key];
    if (typeof v === 'string' && normalizeAppointmentTime(v) === normalized) return true;
  }
  return false;
}