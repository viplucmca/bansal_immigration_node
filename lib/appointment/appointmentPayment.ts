import { timingSafeEqual } from 'crypto';
import type { RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';

export type PaymentAppointment = {
  id: number;
  fullName: string;
  email: string;
  enquiryType: string;
  appointmentDate: string;
  appointmentTime: string;
  appointmentDatetime: string;
  isPaid: boolean;
  amount: number;
  finalAmount: number;
  status: string;
  confirmationToken: string;
};

type AppointmentRow = RowDataPacket & {
  id: number;
  full_name: string;
  email: string;
  enquiry_type: string;
  appointment_date: string | Date;
  appointment_time: string | Date;
  appointment_datetime: string | Date;
  is_paid: number | boolean;
  amount: string | number;
  final_amount: string | number;
  status: string;
  confirmation_token: string;
};

function tokensMatch(expected: string, provided: string): boolean {
  if (!expected || !provided) return false;
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(provided, 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function ymd(value: string | Date): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  return String(value).slice(0, 10);
}

function hi(value: string | Date): string {
  if (value instanceof Date) {
    return `${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}`;
  }
  const match = String(value).match(/(\d{2}):(\d{2})/);
  return match ? `${match[1]}:${match[2]}` : String(value).slice(0, 5);
}

export async function getAppointmentForPayment(
  appointmentId: number,
  token: string
): Promise<PaymentAppointment | null> {
  if (!Number.isInteger(appointmentId) || appointmentId <= 0 || !token.trim()) {
    return null;
  }

  const db = getDb();
  const [rows] = await db.execute<AppointmentRow[]>(
    `SELECT id, full_name, email, enquiry_type, appointment_date, appointment_time, appointment_datetime,
            is_paid, amount, final_amount, status, confirmation_token
     FROM enhanced_appointments WHERE id = ? LIMIT 1`,
    [appointmentId]
  );

  const row = rows[0];
  if (!row || !tokensMatch(row.confirmation_token, token.trim())) {
    return null;
  }

  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    enquiryType: row.enquiry_type,
    appointmentDate: ymd(row.appointment_date),
    appointmentTime: hi(row.appointment_time),
    appointmentDatetime: String(row.appointment_datetime),
    isPaid: Boolean(row.is_paid),
    amount: Number(row.amount) || 0,
    finalAmount: Number(row.final_amount) || Number(row.amount) || 0,
    status: row.status,
    confirmationToken: row.confirmation_token,
  };
}

export function appointmentRequiresPayment(appointment: PaymentAppointment): boolean {
  return appointment.isPaid && appointment.amount > 0;
}

export async function canProcessPayment(appointment: PaymentAppointment): Promise<boolean> {
  if (!appointmentRequiresPayment(appointment)) return false;
  if (appointment.status === 'cancelled') return false;
  if (appointment.status !== 'pending') return false;

  const db = getDb();
  const [rows] = await db.execute<RowDataPacket[]>(
    `SELECT status FROM payments WHERE appointment_id = ? ORDER BY id DESC LIMIT 1`,
    [appointment.id]
  );
  const last = rows[0]?.status;
  return last !== 'succeeded';
}

export function formatAppointmentDisplayDatetime(appointment: PaymentAppointment): string {
  const raw = appointment.appointmentDatetime;
  const date = new Date(raw.includes('T') ? raw : `${appointment.appointmentDate}T${appointment.appointmentTime}:00`);
  if (Number.isNaN(date.getTime())) {
    return `${appointment.appointmentDate} ${appointment.appointmentTime}`;
  }
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Melbourne',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}