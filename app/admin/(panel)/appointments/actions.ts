'use server';

import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin/auth';
import { ALLOWED_BLOCK_ENQUIRY_TYPES, STATUSES } from '@/lib/admin/appointments';
import { BLOCK_TYPES, RECURRENCE_TYPES } from '@/lib/admin/blockedTimes';
import {
  bookingPublicSettingsFromApi,
  saveBookingPublicSettings,
} from '@/lib/appointment/bookingPublicSettings';
import { getDb } from '@/lib/db';
import { pushAppointmentToCrmAfterResponse } from '@/lib/crm/pushAppointment';

function optionalDate(value: FormDataEntryValue | null): string | null {
  const text = String(value || '').trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : null;
}

function optionalText(value: FormDataEntryValue | null): string | null {
  const text = String(value || '').trim();
  return text || null;
}

export async function updateAppointmentStatus(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  const status = String(formData.get('status') || '');
  const reason = String(formData.get('cancellation_reason') || '').trim();
  const back = `/admin/appointments/${id}`;
  if (!Number.isInteger(id) || id <= 0 || !STATUSES.includes(status as (typeof STATUSES)[number])) {
    redirect(`${back}?error=Could%20not%20update%20that%20appointment.`);
  }

  const db = getDb();
  if (status === 'confirmed') {
    await db.query(
      `UPDATE enhanced_appointments
       SET status = 'confirmed', confirmed_at = COALESCE(confirmed_at, NOW()), updated_at = NOW()
       WHERE id = ?`,
      [id]
    );
  } else if (status === 'cancelled') {
    await db.query(
      `UPDATE enhanced_appointments
       SET status = 'cancelled', cancelled_at = NOW(), cancellation_reason = ?, updated_at = NOW()
       WHERE id = ?`,
      [reason || 'Cancelled by admin', id]
    );
  } else {
    await db.query('UPDATE enhanced_appointments SET status = ?, updated_at = NOW() WHERE id = ?', [status, id]);
  }
  const event = status === 'cancelled' ? 'cancelled' : 'confirmed';
  pushAppointmentToCrmAfterResponse(id, event);
  redirect(`${back}?saved=Status%20updated`);
}

export async function saveAppointmentNotes(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  const notes = String(formData.get('admin_notes') || '').trim();
  if (!Number.isInteger(id) || id <= 0) redirect('/admin/appointments?error=Appointment%20not%20found.');
  const db = getDb();
  await db.query('UPDATE enhanced_appointments SET admin_notes = ?, updated_at = NOW() WHERE id = ?', [notes || null, id]);
  redirect(`/admin/appointments/${id}?saved=Notes%20saved`);
}

function blockedFormValues(formData: FormData) {
  const title = String(formData.get('title') || '').trim();
  const date = String(formData.get('blocked_date') || '');
  const allDay = formData.get('is_all_day') === '1';
  const start = String(formData.get('start_time') || '');
  const end = String(formData.get('end_time') || '');
  const blockType = String(formData.get('block_type') || 'unavailable');
  const locations = [...new Set(formData.getAll('location').map((value) => String(value || '').trim()).filter(Boolean))];
  const enquiries = [
    ...new Set(
      formData
        .getAll('enquiry_type')
        .map((value) => String(value || '').trim())
        .filter((value) => value && value !== 'kunal')
    ),
  ];
  const recurrenceType = String(formData.get('recurrence_type') || 'none');
  const recurrenceEnd = String(formData.get('recurrence_end_date') || '').trim();
  return { title, date, allDay, start, end, blockType, locations, enquiries, recurrenceType, recurrenceEnd };
}

function blockedFormError(values: ReturnType<typeof blockedFormValues>) {
  if (!values.title || !/^\d{4}-\d{2}-\d{2}$/.test(values.date) || !BLOCK_TYPES.includes(values.blockType as (typeof BLOCK_TYPES)[number])) {
    return 'Enter a title and a valid date.';
  }
  if (!values.allDay && (!/^\d{2}:\d{2}$/.test(values.start) || !/^\d{2}:\d{2}$/.test(values.end) || values.end <= values.start)) {
    return 'Enter a start and end time, or mark the block as all day.';
  }
  if (values.locations.some((location) => location !== 'melbourne' && location !== 'adelaide')) {
    return 'Choose a valid office.';
  }
  if (values.enquiries.some((enquiry) => !ALLOWED_BLOCK_ENQUIRY_TYPES.includes(enquiry as (typeof ALLOWED_BLOCK_ENQUIRY_TYPES)[number]))) {
    return 'Choose a valid calendar.';
  }
  if (!RECURRENCE_TYPES.includes(values.recurrenceType as (typeof RECURRENCE_TYPES)[number])) {
    return 'Choose a valid recurrence.';
  }
  if (values.recurrenceType !== 'none') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.recurrenceEnd) || values.recurrenceEnd <= values.date) {
      return 'Enter a recurrence end date after the block date.';
    }
  }
  return '';
}

function blockedJson(values: string[]) {
  return values.length ? JSON.stringify(values) : null;
}

function blockedReturnPath(value: FormDataEntryValue | null, fallback: string) {
  const text = String(value || '');
  if (text === '/admin/appointments/blocked' || /^\/admin\/appointments\/blocked\/\d+$/.test(text)) return text;
  return fallback;
}

export async function createBlockedTime(formData: FormData) {
  const admin = await requireAdmin();
  const values = blockedFormValues(formData);
  const error = blockedFormError(values);
  if (error) redirect(`/admin/appointments/blocked/new?error=${encodeURIComponent(error)}`);

  const db = getDb();
  await db.query(
    `INSERT INTO blocked_times (
      title, description, blocked_date, start_time, end_time, is_all_day,
      recurrence_type, recurrence_end_date, blocked_enquiry_types, blocked_locations, is_active, block_type, created_by, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, NOW(), NOW())`,
    [
      values.title.slice(0, 255),
      String(formData.get('description') || '').trim() || null,
      values.date,
      values.allDay ? null : `${values.start}:00`,
      values.allDay ? null : `${values.end}:00`,
      values.allDay ? 1 : 0,
      values.recurrenceType,
      values.recurrenceType === 'none' ? null : values.recurrenceEnd,
      blockedJson(values.enquiries),
      blockedJson(values.locations),
      values.blockType,
      admin.id,
    ]
  );
  redirect('/admin/appointments/blocked?saved=Time%20blocked.%20The%20public%20calendar%20will%20hide%20it.');
}

export async function updateBlockedTime(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id) || id <= 0) redirect('/admin/appointments/blocked?error=Block%20not%20found.');
  const values = blockedFormValues(formData);
  const error = blockedFormError(values);
  if (error) redirect(`/admin/appointments/blocked/${id}/edit?error=${encodeURIComponent(error)}`);

  const db = getDb();
  const [rows] = await db.query<any[]>('SELECT id FROM blocked_times WHERE id = ? LIMIT 1', [id]);
  if (!rows[0]) redirect('/admin/appointments/blocked?error=Block%20not%20found.');

  await db.query(
    `UPDATE blocked_times
     SET title = ?, description = ?, blocked_date = ?, start_time = ?, end_time = ?, is_all_day = ?,
         recurrence_type = ?, recurrence_end_date = ?, blocked_enquiry_types = ?, blocked_locations = ?,
         block_type = ?, updated_at = NOW()
     WHERE id = ?`,
    [
      values.title.slice(0, 255),
      String(formData.get('description') || '').trim() || null,
      values.date,
      values.allDay ? null : `${values.start}:00`,
      values.allDay ? null : `${values.end}:00`,
      values.allDay ? 1 : 0,
      values.recurrenceType,
      values.recurrenceType === 'none' ? null : values.recurrenceEnd,
      blockedJson(values.enquiries),
      blockedJson(values.locations),
      values.blockType,
      id,
    ]
  );
  redirect(`/admin/appointments/blocked/${id}?saved=Blocked%20time%20updated`);
}

export async function toggleBlockedTime(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  const active = formData.get('is_active') === '1' ? 0 : 1;
  const back = blockedReturnPath(formData.get('return_to'), '/admin/appointments/blocked');
  if (!Number.isInteger(id) || id <= 0) redirect('/admin/appointments/blocked?error=Block%20not%20found.');
  const db = getDb();
  await db.query('UPDATE blocked_times SET is_active = ?, updated_at = NOW() WHERE id = ?', [active, id]);
  redirect(`${back}?saved=${active ? 'Block%20turned%20on' : 'Block%20turned%20off'}`);
}

export async function updateCalendarHours(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  const start = String(formData.get('start_time') || '');
  const end = String(formData.get('end_time') || '');
  const duration = Number(formData.get('slot_duration_minutes'));
  const days = formData.getAll('days').map((day) => Number(day)).filter((day) => day >= 1 && day <= 7);
  const active = formData.get('is_active') === '1' ? 1 : 0;
  if (!Number.isInteger(id) || id <= 0 || !/^\d{2}:\d{2}$/.test(start) || !/^\d{2}:\d{2}$/.test(end) || end <= start) {
    redirect('/admin/appointments/calendar?error=Enter%20valid%20opening%20and%20closing%20times.');
  }
  if (!Number.isInteger(duration) || duration < 10 || duration > 180) {
    redirect('/admin/appointments/calendar?error=Slot%20length%20must%20be%20between%2010%20and%20180%20minutes.');
  }
  const db = getDb();
  await db.query(
    `UPDATE calendar_settings
     SET start_time = ?, end_time = ?, slot_duration_minutes = ?, days_of_week = ?, is_active = ?, updated_at = NOW()
     WHERE id = ?`,
    [`${start}:00`, `${end}:00`, duration, JSON.stringify(days.length ? days : [1, 2, 3, 4, 5]), active, id]
  );
  redirect('/admin/appointments/calendar?saved=Calendar%20hours%20saved.%20New%20bookings%20use%20these%20times.');
}

export async function saveBookingPublicSettingsAction(formData: FormData) {
  await requireAdmin();

  const pauseFrom = optionalDate(formData.get('pause_from_date'));
  const pauseUntil = optionalDate(formData.get('pause_until_date'));
  const blockFrom = optionalDate(formData.get('block_online_from_date'));
  const blockUntil = optionalDate(formData.get('block_online_until_date'));

  if (pauseFrom && pauseUntil && pauseUntil < pauseFrom) {
    redirect('/admin/appointments/settings?error=Pause%20end%20date%20must%20be%20on%20or%20after%20the%20start%20date.');
  }
  if (blockFrom && blockUntil && blockUntil < blockFrom) {
    redirect('/admin/appointments/settings?error=Block%20end%20date%20must%20be%20on%20or%20after%20the%20start%20date.');
  }

  const settings = bookingPublicSettingsFromApi({
    disable_paid_online: formData.get('disable_paid_online') === '1',
    pause_online_booking: formData.get('pause_online_booking') === '1',
    pause_from_date: pauseFrom,
    pause_until_date: pauseUntil,
    block_online_from_date: blockFrom,
    block_online_until_date: blockUntil,
    public_notice: optionalText(formData.get('public_notice')),
    date_selection_message: optionalText(formData.get('date_selection_message')),
  });

  await saveBookingPublicSettings(settings);
  redirect('/admin/appointments/settings?saved=Public%20booking%20settings%20saved.');
}
