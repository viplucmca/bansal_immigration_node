import { ALLOWED_BLOCK_ENQUIRY_TYPES, enquiryLabel } from '@/lib/admin/appointments';

export const BLOCK_TYPES = ['unavailable', 'busy', 'holiday', 'maintenance'] as const;

export type BlockType = (typeof BLOCK_TYPES)[number];

export const BLOCK_TYPE_LABELS: Record<BlockType, string> = {
  unavailable: 'Unavailable',
  busy: 'Busy',
  holiday: 'Holiday',
  maintenance: 'Maintenance',
};

export const RECURRENCE_TYPES = ['none', 'daily', 'weekly', 'monthly', 'yearly'] as const;

export type RecurrenceType = (typeof RECURRENCE_TYPES)[number];

export const RECURRENCE_TYPE_LABELS: Record<RecurrenceType, string> = {
  none: 'No Recurrence',
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
  yearly: 'Yearly',
};

export function jsonList(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  try {
    const parsed = JSON.parse(String(value));
    return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function blockedDateInput(value: unknown) {
  if (!value) return '';
  if (value instanceof Date) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  const text = String(value);
  return /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0, 10) : '';
}

export function blockedTimeInput(value: unknown) {
  if (!value) return '';
  if (value instanceof Date) {
    return `${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}`;
  }
  const match = String(value).match(/(\d{2}):(\d{2})/);
  return match ? `${match[1]}:${match[2]}` : '';
}

export function isAllDay(value: unknown) {
  return value === true || value === 1 || value === '1';
}

export function isActiveBlock(value: unknown) {
  return value === true || value === 1 || value === '1';
}

export function blockTypeLabel(value: unknown) {
  const key = String(value || '') as BlockType;
  return BLOCK_TYPE_LABELS[key] || String(value || '—');
}

export function officesLabel(value: unknown) {
  const offices = jsonList(value);
  if (!offices.length) return 'Both offices';
  return offices.map((office) => office.charAt(0).toUpperCase() + office.slice(1)).join(', ');
}

export function calendarsLabel(value: unknown) {
  const calendars = jsonList(value).filter((item) => item !== 'kunal');
  if (!calendars.length) return 'Every calendar';
  return calendars.map(enquiryLabel).join(', ');
}

export function recurrenceLabel(type: unknown, endDate: unknown) {
  const recurrence = String(type || 'none');
  if (!recurrence || recurrence === 'none') return 'Does not repeat';
  const label = recurrence.charAt(0).toUpperCase() + recurrence.slice(1);
  const end = blockedDateInput(endDate);
  return end ? `${label} until ${end}` : label;
}

export function selectedOffices(value: unknown) {
  return jsonList(value).filter((office) => office === 'melbourne' || office === 'adelaide');
}

export function selectedCalendars(value: unknown) {
  return jsonList(value).filter(
    (item) =>
      item !== 'kunal' &&
      ALLOWED_BLOCK_ENQUIRY_TYPES.includes(item as (typeof ALLOWED_BLOCK_ENQUIRY_TYPES)[number])
  );
}
