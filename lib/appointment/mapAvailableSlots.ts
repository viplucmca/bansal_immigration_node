import { displayAppointmentTime, normalizeAppointmentTime } from '@/lib/appointment/timeFormat';

export type MappedSlot = { value: string; label: string };

/** Normalize Laravel / Node available-slots payloads for the booking UI. */
export function mapAvailableSlotsFromApi(raw: unknown): MappedSlot[] {
  if (!raw || typeof raw !== 'object') return [];
  const body = raw as {
    available_slots?: unknown;
    slots?: unknown;
    success?: boolean;
  };

  const list = body.available_slots ?? body.slots;
  if (!Array.isArray(list)) return [];

  const mapped: MappedSlot[] = [];
  for (const slot of list) {
    if (typeof slot === 'string') {
      const normalized = normalizeAppointmentTime(slot);
      if (!normalized) continue;
      mapped.push({ value: normalized, label: displayAppointmentTime(normalized) });
      continue;
    }
    if (!slot || typeof slot !== 'object') continue;
    const s = slot as { time?: string; value?: string; display?: string; label?: string };
    const timeRaw = s.time || s.value || '';
    const normalized = normalizeAppointmentTime(timeRaw);
    if (!normalized) continue;
    const label =
      (s.display && String(s.display).trim()) ||
      (s.label && String(s.label).trim()) ||
      displayAppointmentTime(normalized);
    mapped.push({ value: normalized, label });
  }

  return mapped;
}