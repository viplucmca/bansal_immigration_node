import type { RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';

const STATUS_DISPLAY: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  paid: 'Paid',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No Show',
};

type AppointmentRow = RowDataPacket & {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  location: string;
  meeting_type: string;
  preferred_language: string;
  enquiry_type: string;
  service_type: string | null;
  specific_service: string | null;
  enquiry_details: string;
  appointment_date: string | Date;
  appointment_time: string | Date;
  appointment_datetime: string | Date;
  duration_minutes: number;
  status: string;
  is_paid: number | boolean;
  amount: string | number;
  discount_amount: string | number;
  final_amount: string | number;
  promo_code: string | null;
  assigned_to: number | null;
  admin_notes: string | null;
  client_notes: string | null;
  confirmed_at: string | Date | null;
  cancelled_at: string | Date | null;
  cancellation_reason: string | null;
  created_at: string | Date;
  updated_at: string | Date;
};

function ymd(value: string | Date): string {
  if (value instanceof Date) {
    const y = value.getFullYear();
    const m = String(value.getMonth() + 1).padStart(2, '0');
    const d = String(value.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  return String(value).slice(0, 10);
}

function timeValue(value: string | Date): string {
  if (value instanceof Date) {
    return `${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}:${String(value.getSeconds()).padStart(2, '0')}`;
  }
  const text = String(value);
  return text.length === 5 ? `${text}:00` : text.slice(0, 8);
}

function iso(value: string | Date | null): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(String(value).replace(' ', 'T'));
  return Number.isNaN(date.getTime()) ? String(value) : date.toISOString();
}

function enquiryTypeDisplay(row: AppointmentRow): string {
  if (row.enquiry_type === 'pr_complex') {
    if (row.service_type === 'employer-sponsored-visas') return 'Employer Sponsored';
    if (row.service_type === 'international-migration') return 'Anyone outside Australia';
    if (row.service_type === 'family-visas') return 'Family Visas';
    if (row.service_type === 'citizenship') return 'Citizenship';
    return 'Employer Sponsored';
  }
  if (row.enquiry_type === 'tr') return 'JRP';
  if (row.enquiry_type === 'tourist') return row.location === 'melbourne' ? 'Vijay' : 'Tourist Visa';
  if (row.enquiry_type === 'education') return 'Education';
  if (row.enquiry_type === 'kunal') {
    if (row.service_type === 'eoi-roi') return 'EOI/ROI';
    if (row.service_type === 'permanent-residency') return 'GSM Visas (491, 190, 189, 191)';
    return 'Kunal (PR / GSM / EOI)';
  }
  if (row.enquiry_type === 'ajay') return 'Ajay (complex / cancellations / refusals)';
  if (row.enquiry_type === 'arun') return 'Arun';
  return row.enquiry_type;
}

export async function loadAppointmentRow(id: number): Promise<AppointmentRow | null> {
  const db = getDb();
  const [rows] = await db.execute<AppointmentRow[]>(
    `SELECT * FROM enhanced_appointments WHERE id = ? LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

export async function formatAppointmentForCrm(row: AppointmentRow) {
  const db = getDb();
  let assignedAdmin = null;
  if (row.assigned_to) {
    const [admins] = await db.execute<RowDataPacket[]>(
      `SELECT id, name, email FROM users WHERE id = ? LIMIT 1`,
      [row.assigned_to]
    );
    if (admins[0]) {
      assignedAdmin = { id: admins[0].id, name: admins[0].name, email: admins[0].email };
    }
  }

  const [payments] = await db.execute<RowDataPacket[]>(
    `SELECT id, status, amount, payment_method, paid_at
     FROM payments WHERE appointment_id = ? ORDER BY id DESC LIMIT 1`,
    [row.id]
  );
  const payment = payments[0]
    ? {
        id: payments[0].id,
        status: payments[0].status,
        amount: payments[0].amount,
        payment_method: payments[0].payment_method,
        paid_at: iso(payments[0].paid_at),
      }
    : null;

  return {
    id: row.id,
    full_name: row.full_name,
    email: row.email,
    phone: row.phone,
    location: row.location,
    meeting_type: row.meeting_type,
    preferred_language: row.preferred_language,
    enquiry_type: row.enquiry_type,
    enquiry_type_display: enquiryTypeDisplay(row),
    service_type: row.service_type,
    specific_service: row.specific_service,
    enquiry_details: row.enquiry_details,
    appointment_date: ymd(row.appointment_date),
    appointment_time: timeValue(row.appointment_time),
    appointment_datetime: iso(row.appointment_datetime),
    duration_minutes: row.duration_minutes,
    status: row.status,
    status_display: STATUS_DISPLAY[row.status] || row.status,
    is_paid: Boolean(row.is_paid),
    amount: row.amount,
    discount_amount: row.discount_amount,
    final_amount: row.final_amount,
    promo_code: row.promo_code,
    assigned_admin: assignedAdmin,
    payment,
    admin_notes: row.admin_notes,
    client_notes: row.client_notes,
    confirmed_at: iso(row.confirmed_at),
    cancelled_at: iso(row.cancelled_at),
    cancellation_reason: row.cancellation_reason,
    created_at: iso(row.created_at),
    updated_at: iso(row.updated_at),
  };
}

export async function formatAppointmentById(id: number) {
  const row = await loadAppointmentRow(id);
  return row ? formatAppointmentForCrm(row) : null;
}
