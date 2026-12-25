import {
  blockedDatesInRange,
  datesClosedByAdminBlocks,
  filterSlotsClosedByAdminBlocks,
  melbourneToday,
  resolveSlotAvailability,
  slotsForDate,
} from '@/lib/appointment/availability';
import {
  blockedOnlineDatesInWindow,
  loadBookingPublicSettings,
} from '@/lib/appointment/bookingPublicSettings';
import {
  fetchLaravelCalendarJson,
  shouldFallbackToLocalCalendar,
} from '@/lib/appointment/laravelCalendarProxy';
import { laravelSlotMatches, normalizeAppointmentTime } from '@/lib/appointment/timeFormat';
import type { ActionAppointment } from '@/lib/appointment/clientActions';

function isoWeekday(ymd: string) {
  const [year, month, day] = ymd.split('-').map(Number);
  const js = new Date(year, month - 1, day).getDay();
  return js === 0 ? 7 : js;
}

export function isRescheduleWeekdayBlocked(ymd: string) {
  return isoWeekday(ymd) >= 5;
}

export async function blockedDatesForAppointment(appointment: ActionAppointment, startDate: string, endDate: string) {
  const params = new URLSearchParams({
    start_date: startDate,
    end_date: endDate,
    location: appointment.location,
    service_type: appointment.serviceType || '',
    specific_service: appointment.specificService || '',
    is_paid: appointment.isPaid ? '1' : '0',
    enquiry_type: appointment.enquiryType || '',
  });

  if (process.env.APPOINTMENT_CALENDAR_SOURCE !== 'local') {
    const forwarded = await fetchLaravelCalendarJson(`/api/appointments/check-blocked-dates?${params.toString()}`);
    if (forwarded && !shouldFallbackToLocalCalendar(forwarded.response, forwarded.data)) {
      const body = (forwarded.data ?? {}) as { blocked_dates?: string[] };
      const settings = await loadBookingPublicSettings();
      const extra = blockedOnlineDatesInWindow(settings, startDate, endDate);
      const adminClosed = await datesClosedByAdminBlocks({
        startDate,
        endDate,
        location: appointment.location,
        serviceType: appointment.serviceType,
        specificService: appointment.specificService,
        isPaid: appointment.isPaid,
      });
      return [...new Set([...(body.blocked_dates ?? []), ...extra, ...adminClosed])].sort();
    }
  }

  const blocked = await blockedDatesInRange({
    startDate,
    endDate,
    location: appointment.location,
    serviceType: appointment.serviceType,
    specificService: appointment.specificService,
    isPaid: appointment.isPaid,
  });
  const settings = await loadBookingPublicSettings();
  const adminBlocked = blockedOnlineDatesInWindow(settings, startDate, endDate);
  return [...new Set([...blocked, ...adminBlocked])].sort();
}

export async function openSlotsForAppointment(appointment: ActionAppointment, date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date <= melbourneToday() || isRescheduleWeekdayBlocked(date)) {
    return [];
  }

  const blocked = await blockedDatesForAppointment(appointment, date, date);
  if (blocked.includes(date)) return [];

  const params = new URLSearchParams({
    date,
    location: appointment.location,
    service_type: appointment.serviceType || '',
    specific_service: appointment.specificService || '',
    is_paid: appointment.isPaid ? '1' : '0',
    enquiry_type: appointment.enquiryType || '',
  });

  if (process.env.APPOINTMENT_CALENDAR_SOURCE !== 'local') {
    const forwarded = await fetchLaravelCalendarJson(`/api/appointments/available-slots?${params.toString()}`);
    if (forwarded && !shouldFallbackToLocalCalendar(forwarded.response, forwarded.data)) {
      const body = (forwarded.data ?? {}) as {
        available_slots?: unknown[];
        working_hours?: { interval?: number };
      };
      const slots = Array.isArray(body.available_slots) ? body.available_slots : [];
      const openSlots = await filterSlotsClosedByAdminBlocks(
        {
          date,
          location: appointment.location,
          serviceType: appointment.serviceType,
          specificService: appointment.specificService,
          duration: Number(body.working_hours?.interval) || undefined,
        },
        slots
      );
      return openSlots
        .map((slot) => {
          const record = slot as { time?: string; start_24?: string; display?: string };
          const time = normalizeAppointmentTime(String(record.start_24 || record.time || record.display || ''));
          if (!time) return null;
          return {
            time,
            display: record.display || time,
          };
        })
        .filter((slot): slot is { time: string; display: string } => Boolean(slot));
    }
  }

  const local = await slotsForDate({
    date,
    location: appointment.location,
    serviceType: appointment.serviceType,
    specificService: appointment.specificService,
    isPaid: appointment.isPaid,
  });
  return local.available_slots;
}

export async function slotOpenForAppointment(appointment: ActionAppointment, date: string, time: string) {
  const normalized = normalizeAppointmentTime(time);
  if (!normalized || isRescheduleWeekdayBlocked(date) || date <= melbourneToday()) return false;

  const availability = await resolveSlotAvailability({
    date,
    time: normalized,
    location: appointment.location,
    serviceType: appointment.serviceType,
    specificService: appointment.specificService,
  });
  if (availability.ok) return true;

  const slots = await openSlotsForAppointment(appointment, date);
  return slots.some(
    (slot) =>
      normalizeAppointmentTime(slot.time) === normalized || laravelSlotMatches(slot, normalized)
  );
}
