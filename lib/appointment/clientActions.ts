import type { RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';
import { melbourneToday } from '@/lib/appointment/availability';
import { actionVersion, verifyActionLink, type AppointmentAction } from '@/lib/appointment/actionLink';
import { hi, ymd } from '@/lib/appointment/mailPresentation';
import { isRescheduleWeekdayBlocked, slotOpenForAppointment } from '@/lib/appointment/actionCalendar';
import {
  sendCancellationEmail,
  sendClientConfirmedEmail,
  sendRescheduleEmail,
} from '@/lib/appointment/actionEmails';
import { pushAppointmentToCrmAfterResponse } from '@/lib/crm/pushAppointment';

const BLOCKED_STATUSES = new Set(['cancelled', 'completed', 'no_show']);

export type ActionAppointment = {
  id: number;
  fullName: string;
  email: string;
  location: string;
  meetingType: string;
  enquiryType: string;
  serviceType: string;
  specificService: string;
  date: string;
  time: string;
  datetime: string;
  isPaid: boolean;
  status: string;
  confirmationToken: string;
  emailActionVersion: number;
};

type AppointmentRow = RowDataPacket & {
  id: number;
  full_name: string;
  email: string;
  location: string;
  meeting_type: string;
  enquiry_type: string;
  service_type: string | null;
  specific_service: string | null;
  appointment_date: string | Date;
  appointment_time: string | Date;
  appointment_datetime: string | Date;
  is_paid: number | boolean;
  status: string;
  confirmation_token: string | null;
  email_action_version: number | null;
};

function mapRow(row: AppointmentRow): ActionAppointment {
  return {
    id: Number(row.id),
    fullName: row.full_name,
    email: row.email,
    location: row.location === 'adelaide' ? 'adelaide' : 'melbourne',
    meetingType: row.meeting_type,
    enquiryType: row.enquiry_type,
    serviceType: row.service_type || '',
    specificService: row.specific_service || '',
    date: ymd(row.appointment_date),
    time: hi(row.appointment_time),
    datetime:
      row.appointment_datetime instanceof Date
        ? `${ymd(row.appointment_datetime)} ${hi(row.appointment_datetime)}:00`
        : String(row.appointment_datetime),
    isPaid: Boolean(row.is_paid),
    status: row.status,
    confirmationToken: String(row.confirmation_token || ''),
    emailActionVersion: actionVersion(row.email_action_version),
  };
}

export async function loadActionAppointment(id: number) {
  if (!Number.isInteger(id) || id <= 0) return null;
  const db = getDb();
  const [rows] = await db.execute<AppointmentRow[]>(
    `SELECT id, full_name, email, location, meeting_type, enquiry_type, service_type, specific_service,
            appointment_date, appointment_time, appointment_datetime, is_paid, status,
            confirmation_token, email_action_version
     FROM enhanced_appointments WHERE id = ? LIMIT 1`,
    [id]
  );
  return rows[0] ? mapRow(rows[0]) : null;
}

export function canAct(appointment: ActionAppointment) {
  return !BLOCKED_STATUSES.has(appointment.status);
}

export function linkIsValid(
  appointment: ActionAppointment,
  action: AppointmentAction,
  query: { v?: string; exp?: string; sig?: string }
) {
  return verifyActionLink({
    id: appointment.id,
    action,
    version: Number(query.v),
    token: appointment.confirmationToken,
    exp: query.exp,
    sig: query.sig,
    currentVersion: appointment.emailActionVersion,
  });
}

function hoursUntil(datetime: string) {
  const stamp = new Date(datetime.replace(' ', 'T'));
  if (Number.isNaN(stamp.getTime())) return 0;
  return (stamp.getTime() - Date.now()) / (60 * 60 * 1000);
}

export async function cancelAppointment(appointment: ActionAppointment, reason: string) {
  const trimmed = reason.trim();
  if (trimmed.length < 3) {
    return { ok: false, message: 'Please provide a cancellation reason.' };
  }
  if (appointment.status === 'cancelled') {
    return { ok: true, message: 'This appointment has already been cancelled.' };
  }
  if (!canAct(appointment)) {
    return { ok: false, message: 'This appointment can no longer be cancelled.' };
  }
  if (!['pending', 'confirmed', 'paid'].includes(appointment.status) || hoursUntil(appointment.datetime) < 24) {
    return {
      ok: false,
      message: 'Cancellations require at least 24 hours’ notice. Please call our office if you still need to cancel.',
    };
  }

  const db = getDb();
  await db.execute(
    `UPDATE enhanced_appointments
     SET status = 'cancelled', cancelled_at = NOW(), cancellation_reason = ?, updated_at = NOW()
     WHERE id = ? AND status NOT IN ('cancelled', 'completed', 'no_show')`,
    [trimmed.slice(0, 255), appointment.id]
  );

  const fresh = (await loadActionAppointment(appointment.id)) ?? appointment;
  await sendCancellationEmail(fresh, trimmed).catch((error) => {
    console.error('client cancellation email', error);
  });
  pushAppointmentToCrmAfterResponse(appointment.id, 'cancelled');
  return { ok: true, message: 'Your appointment has been cancelled.' };
}

export async function confirmAppointment(appointment: ActionAppointment) {
  if (!canAct(appointment)) {
    return { ok: false, message: 'This appointment can no longer be confirmed.' };
  }
  if (appointment.status === 'confirmed' || appointment.status === 'paid') {
    return { ok: true, message: 'This appointment is already confirmed. We look forward to speaking with you.' };
  }

  const db = getDb();
  await db.execute(
    `UPDATE enhanced_appointments
     SET status = 'confirmed', confirmed_at = COALESCE(confirmed_at, NOW()), updated_at = NOW()
     WHERE id = ? AND status = 'pending'`,
    [appointment.id]
  );

  const fresh = (await loadActionAppointment(appointment.id)) ?? appointment;
  await sendClientConfirmedEmail(fresh).catch((error) => {
    console.error('client confirmed email', error);
  });
  pushAppointmentToCrmAfterResponse(appointment.id, 'confirmed');
  return { ok: true, message: 'Thank you. Your appointment is now confirmed.' };
}

export async function rescheduleAppointment(appointment: ActionAppointment, date: string, time: string) {
  if (!canAct(appointment)) {
    return { ok: false, message: 'This appointment can no longer be rescheduled.' };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date <= melbourneToday()) {
    return { ok: false, message: 'Please choose a future date. Same-day booking is not available.' };
  }
  if (isRescheduleWeekdayBlocked(date)) {
    return { ok: false, message: 'Appointments can only be rescheduled to Monday–Thursday. Please choose another date.' };
  }
  if (date === appointment.date && time === appointment.time) {
    return { ok: true, message: 'That is already your current appointment time.' };
  }
  if (!(await slotOpenForAppointment(appointment, date, time))) {
    return { ok: false, message: 'That time is no longer available. Please choose an open slot.' };
  }

  const db = getDb();
  await db.execute(
    `UPDATE enhanced_appointments
     SET appointment_date = ?, appointment_time = ?, appointment_datetime = ?,
         email_action_version = email_action_version + 1, updated_at = NOW()
     WHERE id = ? AND status NOT IN ('cancelled', 'completed', 'no_show')`,
    [date, `${time}:00`, `${date} ${time}:00`, appointment.id]
  );

  const fresh = await loadActionAppointment(appointment.id);
  if (!fresh) {
    return { ok: false, message: 'Unable to reschedule this appointment. Please try again.' };
  }
  await sendRescheduleEmail(fresh, appointment.date, appointment.time).catch((error) => {
    console.error('client reschedule email', error);
  });
  pushAppointmentToCrmAfterResponse(appointment.id, 'rescheduled');
  return { ok: true, message: 'Your appointment has been rescheduled.' };
}
