import { randomBytes } from 'crypto';
import { getDb } from '@/lib/db';

export function formatBookingReference(appointmentId: number): string {
  if (!appointmentId) return 'BK-000000';
  return `BK-${String(appointmentId).padStart(6, '0')}`;
}

export type StoredBookingInput = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  meetingType: string;
  language: string;
  enquiryType: string;
  serviceType: string;
  specificService: string;
  details: string;
  date: string;
  time: string;
  durationMinutes: number;
  paid: boolean;
  amount: number;
  ip: string | null;
  userAgent: string;
};

export type InsertedBooking = { id: number; confirmationToken: string };

/** Persist a public website booking in `enhanced_appointments` (Node admin + calendar). */
export async function insertEnhancedAppointment(input: StoredBookingInput): Promise<InsertedBooking> {
  const token = randomBytes(32).toString('hex');
  const db = getDb();

  const [result] = await db.execute(
    `INSERT INTO enhanced_appointments (
        full_name, email, phone, location, meeting_type, preferred_language,
        enquiry_type, service_type, specific_service, enquiry_details,
        appointment_date, appointment_time, appointment_datetime, duration_minutes,
        status, is_paid, amount, discount_amount, final_amount,
        confirmation_token, email_action_version, ip_address, user_agent, form_data,
        created_at, updated_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?,
        'pending', ?, ?, 0, ?,
        ?, 1, ?, ?, ?,
        NOW(), NOW()
      )`,
    [
      input.fullName,
      input.email,
      input.phone,
      input.location,
      input.meetingType,
      input.language,
      input.enquiryType,
      input.serviceType,
      input.specificService,
      input.details,
      input.date,
      `${input.time}:00`,
      `${input.date} ${input.time}:00`,
      input.durationMinutes,
      input.paid ? 1 : 0,
      input.amount,
      input.amount,
      token,
      input.ip,
      input.userAgent,
      JSON.stringify({
        full_name: input.fullName,
        email: input.email,
        phone: input.phone,
        location: input.location,
        meeting_type: input.meetingType,
        preferred_language: input.language,
        enquiry_type: input.enquiryType,
        service_type: input.serviceType,
        specific_service: input.specificService,
        enquiry_details: input.details,
        appointment_date: input.date,
        appointment_time: input.time,
        is_paid: input.paid,
      }),
    ]
  );

  const id = Number((result as { insertId?: number }).insertId || 0);
  return { id, confirmationToken: token };
}