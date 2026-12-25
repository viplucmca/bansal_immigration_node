import type { RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';
import {
  datesClosedByAdminBlocks,
  melbourneToday,
  resolveSchedule,
  slotsForDate,
} from '@/lib/appointment/availability';
import { getEffectiveEnquiryTypeForBooking } from '@/lib/appointment/enquiryType';

const CRM_ONLY = new Set(['ajay', 'arun']);
const PAID_SPECIFIC = new Set([
  'paid-consultation',
  'paid_consultation',
  'paid consultation',
  'overseas-enquiry',
  'overseas_enquiry',
  'overseas enquiry',
  'paid-migration-advice',
  'paid_migration_advice',
  'paid migration advice',
]);

export function mapCrmLocation(input: unknown): 'melbourne' | 'adelaide' | null {
  if (input === 1 || input === '1') return 'melbourne';
  if (input === 2 || input === '2') return 'adelaide';
  const normalized = String(input || '')
    .toLowerCase()
    .trim();
  if (normalized === 'melbourne' || normalized === 'melb') return 'melbourne';
  if (normalized === 'adelaide' || normalized === 'adl') return 'adelaide';
  return null;
}

export function crmIsPaid(body: Record<string, unknown>): boolean {
  if (Object.prototype.hasOwnProperty.call(body, 'is_paid')) {
    return body.is_paid === true || body.is_paid === 1 || body.is_paid === '1' || body.is_paid === 'true';
  }
  const specific = String(body.specific_service || '')
    .toLowerCase()
    .trim();
  if (specific === '2' || specific === '3') return true;
  return PAID_SPECIFIC.has(specific);
}

export function resolveCrmEnquiryType(
  serviceType: unknown,
  submittedEnquiryType: unknown,
  location: string,
  isPaid: boolean
): string | null {
  const raw = serviceType == null ? '' : String(serviceType).trim();
  const submitted = String(submittedEnquiryType || '')
    .toLowerCase()
    .trim();

  if (raw && CRM_ONLY.has(raw.toLowerCase())) return raw.toLowerCase();
  if (submitted === 'arun' || submitted === 'ajay') {
    if (!raw) return submitted;
  }

  if (raw) {
    if (/^\d+$/.test(raw)) {
      const id = Number(raw);
      const legacySlug: Record<number, string> = {
        1: 'temporary-residency',
        2: 'permanent-residency',
        3: 'tourist-visa',
        4: 'education-visa',
        5: 'complex-matters',
        6: 'visa-cancellation',
        7: 'employer-sponsored-visas',
      };
      if (legacySlug[id]) return getEffectiveEnquiryTypeForBooking(location, legacySlug[id], isPaid);
    }
    const slug = raw.toLowerCase();
    const known = new Set([
      'tr',
      'temporary-residency',
      'temporary residency',
      '485-visa',
      '485',
      'tourist',
      'tourist-visa',
      'visitor-visa',
      'education',
      'education-visa',
      'student-visa',
      'kunal',
      'permanent-residency',
      'eoi-roi',
      'gsm',
      'employer-sponsored-visas',
      'jrp-skill-assessment',
      'complex-matters',
      'visa-cancellation',
      'family-visas',
      'partner-visa',
      'parent-visa',
      'child-visa',
      'citizenship',
      'international-migration',
      'pr_complex',
      'ajay',
      'arun',
    ]);
    if (!known.has(slug)) return null;
    return getEffectiveEnquiryTypeForBooking(location, raw, isPaid);
  }

  if (['tr', 'tourist', 'education', 'pr_complex', 'ajay', 'kunal', 'arun'].includes(submitted)) {
    return submitted;
  }
  return raw ? null : submitted || 'tr';
}

function hiFromMinutes(total: number) {
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function minutes(hi: string) {
  const [h, m] = hi.split(':').map(Number);
  return h * 60 + m;
}

function displayTime(hi: string) {
  const total = minutes(hi);
  const h24 = Math.floor(total / 60);
  const m = total % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

function dmy(ymd: string) {
  const [y, m, d] = ymd.split('-');
  return `${d}/${m}/${y}`;
}

export function ymdFromDmy(value: string): string | null {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  return `${match[3]}-${match[2]}-${match[1]}`;
}

async function extraSlotCount(location: string, enquiryType: string, isPaid: boolean) {
  const settingsLocation =
    location === 'adelaide'
      ? enquiryType === 'education' || enquiryType === 'tourist'
        ? 'adelaide_education_tourist'
        : 'adelaide'
      : location;
  const db = getDb();
  const params: Array<string> = [settingsLocation, isPaid ? 'paid' : 'free'];
  let sql = `SELECT crm_extra_slot_count, end_time, slot_duration_minutes
             FROM calendar_settings
             WHERE location = ? AND appointment_type = ? AND is_active = 1`;
  if (settingsLocation === 'adelaide' || settingsLocation === 'adelaide_education_tourist') {
    sql += ' AND enquiry_type IS NULL';
  } else {
    sql += ' AND enquiry_type = ?';
    params.push(enquiryType);
  }
  sql += ' LIMIT 1';
  const [rows] = await db.query<RowDataPacket[]>(sql, params);
  return {
    extra: Math.max(0, Math.min(12, Number(rows[0]?.crm_extra_slot_count) || 0)),
    duration: Number(rows[0]?.slot_duration_minutes) || 30,
  };
}

function extendedEnd(end: string, duration: number, extra: number, include: boolean) {
  if (!include || extra <= 0 || duration <= 0) return end;
  let cursor = minutes(end);
  for (let i = 0; i < extra; i += 1) {
    const next = cursor + duration;
    if (next > 24 * 60) break;
    cursor = next;
  }
  return hiFromMinutes(cursor);
}

export async function crmDateTimeBackend(body: Record<string, unknown>) {
  const location = mapCrmLocation(body.location);
  if (!location) {
    return { status: 422, body: { success: false, message: 'Invalid location provided. Allowed values: melbourne, adelaide.' } };
  }
  const serviceType = String(body.service_type || '');
  if (!serviceType) {
    return { status: 422, body: { success: false, message: 'Invalid service type provided. See GET /api/crm/appointments/scheduling-reference.' } };
  }
  const isPaid = crmIsPaid(body);
  const enquiryType = resolveCrmEnquiryType(serviceType, body.enquiry_type, location, isPaid);
  if (!enquiryType) {
    return {
      status: 422,
      body: {
        success: false,
        message:
          'Invalid service type provided. Use service_type values mapped to a calendar (e.g. family-visas, citizenship). See GET /api/crm/appointments/scheduling-reference.',
      },
    };
  }

  const schedule = await resolveSchedule(location, serviceType, String(body.specific_service || ''), isPaid);
  const extra = await extraSlotCount(location, enquiryType, isPaid);
  const includeExtra = body.include_crm_extra_slots === true || body.include_crm_extra_slots === 1 || body.include_crm_extra_slots === '1';
  const duration = schedule.hours.interval || extra.duration || 30;
  const start = schedule.hours.start;
  const end = extendedEnd(schedule.hours.end, duration, extra.extra, includeExtra);
  const allowed = schedule.hours.daysOfWeek && schedule.hours.daysOfWeek.length ? schedule.hours.daysOfWeek : [1, 2, 3, 4, 5, 6, 7];
  const allowedJs = [...new Set(allowed.map((day) => (day === 7 ? 0 : day)))].sort((a, b) => a - b);
  const weeks = [0, 1, 2, 3, 4, 5, 6].filter((day) => !allowedJs.includes(day));

  const disabled: string[] = [];
  if (!(body.slot_overwrite === true || body.slot_overwrite === 1 || body.slot_overwrite === '1')) {
    const startDate = melbourneToday();
    const endDateObj = new Date(`${startDate}T12:00:00`);
    endDateObj.setDate(endDateObj.getDate() + 180);
    const endDate = `${endDateObj.getFullYear()}-${String(endDateObj.getMonth() + 1).padStart(2, '0')}-${String(endDateObj.getDate()).padStart(2, '0')}`;
    const closed = await datesClosedByAdminBlocks({
      startDate,
      endDate,
      location,
      serviceType,
      specificService: String(body.specific_service || ''),
      isPaid,
    });
    disabled.push(...closed.map(dmy));
  }

  return {
    status: 200,
    body: {
      success: true,
      scheduling_context: { enquiry_type: enquiryType, is_paid: isPaid, service_type: serviceType },
      disabledatesarray: [...new Set(disabled)],
      duration,
      start_time: start,
      end_time: end,
      weeks,
    },
  };
}

export async function crmDisabledDateTime(body: Record<string, unknown>) {
  const location = mapCrmLocation(body.location);
  if (!location) {
    return { status: 422, body: { success: false, message: 'Invalid location provided. Allowed values: melbourne, adelaide.' } };
  }
  const serviceType = String(body.service_type || '');
  const isPaid = crmIsPaid(body);
  const enquiryType = resolveCrmEnquiryType(serviceType, body.enquiry_type, location, isPaid);
  if (!enquiryType) {
    return {
      status: 422,
      body: { success: false, message: 'Invalid service type provided. See GET /api/crm/appointments/scheduling-reference.' },
    };
  }
  const scheduling_context = { enquiry_type: enquiryType, is_paid: isPaid, service_type: serviceType };
  if (body.slot_overwrite === true || body.slot_overwrite === 1 || body.slot_overwrite === '1') {
    return { status: 200, body: { success: true, scheduling_context, disabledtimeslotes: [] } };
  }

  const date = ymdFromDmy(String(body.sel_date || ''));
  if (!date) {
    return { status: 422, body: { success: false, message: 'Please select a valid appointment date.' } };
  }

  const slots = await slotsForDate({
    date,
    location,
    serviceType,
    specificService: String(body.specific_service || ''),
    isPaid,
  });
  const extra = await extraSlotCount(location, enquiryType, isPaid);
  const includeExtra = body.include_crm_extra_slots === true || body.include_crm_extra_slots === 1 || body.include_crm_extra_slots === '1';
  const duration = slots.working_hours.interval || extra.duration || 30;
  const start = slots.working_hours.start;
  const end = extendedEnd(slots.working_hours.end, duration, extra.extra, includeExtra);
  const open = new Set(slots.available_slots.map((slot) => slot.time));

  if (includeExtra && extra.extra > 0) {
    let cursor = minutes(slots.working_hours.end);
    const finish = minutes(end);
    while (cursor + duration <= finish) {
      open.add(hiFromMinutes(cursor));
      cursor += duration;
    }
  }

  const disabled: string[] = [];
  let cursor = minutes(start);
  const finish = minutes(end);
  while (cursor + duration <= finish) {
    const time = hiFromMinutes(cursor);
    if (!open.has(time) || date <= melbourneToday()) disabled.push(displayTime(time));
    cursor += duration;
  }

  return {
    status: 200,
    body: {
      success: true,
      scheduling_context,
      disabledtimeslotes: [...new Set(disabled)],
    },
  };
}

export const CRM_SCHEDULING_REFERENCE = {
  success: true,
  melbourne_family_citizenship: {
    location: 'melbourne',
    enquiry_type: 'ajay',
    calendar_label: 'Ajay (complex / cancellations / refusals)',
    description:
      'Melbourne family visas, citizenship, and outside Australia use the Ajay calendar (enquiry_type ajay) for free and paid slots.',
  },
  adelaide_family_citizenship: {
    location: 'adelaide',
    enquiry_type: 'ajay',
    calendar_label: 'Ajay (family visas, citizenship, complex matters)',
  },
  ajay_calendar: {
    location: 'adelaide',
    enquiry_type: 'ajay',
    calendar_label: 'Ajay (family visas, citizenship, complex matters)',
  },
  arun_calendar: {
    location: 'melbourne',
    enquiry_type: 'arun',
    calendar_label: 'Arun',
    crm_only: true,
  },
  melbourne_punjabi_gsm_eoi: {
    location: 'melbourne',
    enquiry_type: 'tr',
    enquiry_type_when_free: 'tr',
    enquiry_type_when_paid: 'ajay',
  },
  melbourne_gsm_eoi_jrp: {
    location: 'melbourne',
    enquiry_type: 'tr',
    enquiry_type_when_free: 'tr',
    enquiry_type_when_paid: 'ajay',
  },
  melbourne_jrp_free_employer_sponsored_paid: {
    location: 'melbourne',
    enquiry_type: 'tr',
    enquiry_type_when_free: 'tr',
    enquiry_type_when_paid: 'ajay',
  },
  melbourne_tr_485_tourist: {
    location: 'melbourne',
    enquiry_type: 'tourist',
    enquiry_type_when_free: 'tourist',
    enquiry_type_when_paid: 'tourist',
    calendar_label: 'Vijay',
  },
};
