import { randomBytes } from 'crypto';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';
import { melbourneToday, resolveSlotAvailability } from '@/lib/appointment/availability';
import { formatAppointmentById, formatAppointmentForCrm, loadAppointmentRow } from '@/lib/crm/formatAppointment';
import { crmIsPaid, mapCrmLocation, resolveCrmEnquiryType } from '@/lib/crm/scheduling';

const STATUSES = new Set(['pending', 'confirmed', 'paid', 'in_progress', 'completed', 'cancelled', 'no_show']);
const ENQUIRY_TYPES = new Set(['tr', 'tourist', 'education', 'pr_complex', 'ajay', 'kunal', 'arun']);
const MEETING_TYPES = new Set(['phone', 'in-person', 'in_person', 'video-call', 'video_call']);

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}

function normalizeMeeting(value: unknown) {
  return String(value || '').replace('_', '-');
}

function csvEscape(value: unknown) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

export async function listCrmAppointments(search: URLSearchParams) {
  const db = getDb();
  const where: string[] = [];
  const values: Array<string | number> = [];
  const start = search.get('start_date');
  const end = search.get('end_date');
  if (start && end) {
    where.push('appointment_date BETWEEN ? AND ?');
    values.push(start, end);
  }
  for (const key of ['status', 'location', 'enquiry_type'] as const) {
    const value = search.get(key);
    if (value) {
      where.push(`${key} = ?`);
      values.push(value);
    }
  }
  if (search.get('created_after')) {
    where.push('created_at >= ?');
    values.push(search.get('created_after') as string);
  }
  if (search.get('updated_after')) {
    where.push('updated_at >= ?');
    values.push(search.get('updated_after') as string);
  }
  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const perPage = Math.min(Math.max(Number(search.get('per_page') || 50), 1), 200);
  const page = Math.max(Number(search.get('page') || 1), 1);
  const offset = (page - 1) * perPage;

  const [countRows] = await db.query<RowDataPacket[]>(
    `SELECT COUNT(*) AS total FROM enhanced_appointments ${whereSql}`,
    values
  );
  const total = Number(countRows[0]?.total || 0);
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT * FROM enhanced_appointments ${whereSql} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    [...values, perPage, offset]
  );
  const data = [];
  for (const row of rows) data.push(await formatAppointmentForCrm(row as never));

  return {
    success: true,
    data,
    pagination: {
      total,
      per_page: perPage,
      current_page: page,
      last_page: Math.max(Math.ceil(total / perPage), 1),
      from: total ? offset + 1 : null,
      to: total ? Math.min(offset + perPage, total) : null,
    },
  };
}

export async function recentCrmAppointments(minutesRaw: string | null) {
  const minutes = Math.min(Math.max(Number(minutesRaw || 30), 1), 1440);
  const db = getDb();
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT * FROM enhanced_appointments
     WHERE created_at >= DATE_SUB(NOW(), INTERVAL ? MINUTE)
        OR updated_at >= DATE_SUB(NOW(), INTERVAL ? MINUTE)
     ORDER BY created_at DESC`,
    [minutes, minutes]
  );
  const data = [];
  for (const row of rows) data.push(await formatAppointmentForCrm(row as never));
  return { success: true, count: data.length, data };
}

export async function exportCrmAppointments(search: URLSearchParams) {
  const listed = await listCrmAppointments(
    new URLSearchParams({
      ...Object.fromEntries(search.entries()),
      per_page: '10000',
      page: '1',
    })
  );
  let csv =
    'ID,Name,Email,Phone,Location,Meeting Type,Language,Enquiry Type,Service Type,Appointment Date,Appointment Time,Duration,Status,Is Paid,Amount,Final Amount,Promo Code,Admin Notes,Created At,Updated At\n';
  for (const apt of listed.data) {
    csv +=
      [
        apt.id,
        csvEscape(apt.full_name),
        csvEscape(apt.email),
        csvEscape(apt.phone),
        apt.location,
        apt.meeting_type,
        apt.preferred_language,
        csvEscape(apt.enquiry_type_display),
        csvEscape(apt.service_type),
        apt.appointment_date,
        apt.appointment_time,
        apt.duration_minutes,
        apt.status,
        apt.is_paid ? 'Yes' : 'No',
        apt.amount,
        apt.final_amount,
        csvEscape(apt.promo_code),
        csvEscape(apt.admin_notes),
        apt.created_at,
        apt.updated_at,
      ].join(',') + '\n';
  }
  return csv;
}

export async function crmAppointmentStats(search: URLSearchParams) {
  const now = new Date();
  const start =
    search.get('start_date') ||
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const end =
    search.get('end_date') ||
    `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${String(endDate.getDate()).padStart(2, '0')}`;
  const db = getDb();
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT status, enquiry_type, location, is_paid, final_amount
     FROM enhanced_appointments WHERE appointment_date BETWEEN ? AND ?`,
    [start, end]
  );
  const stats = {
    total_appointments: rows.length,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
    paid_appointments: 0,
    total_revenue: 0,
    by_enquiry_type: { tr: 0, tourist: 0, education: 0, pr_complex: 0, kunal: 0, ajay: 0, arun: 0 },
    by_location: { melbourne: 0, adelaide: 0 },
  };
  for (const row of rows) {
    if (row.status === 'pending') stats.pending += 1;
    if (row.status === 'confirmed') stats.confirmed += 1;
    if (row.status === 'completed') stats.completed += 1;
    if (row.status === 'cancelled') stats.cancelled += 1;
    if (row.is_paid) {
      stats.paid_appointments += 1;
      stats.total_revenue += Number(row.final_amount || 0);
    }
    if (row.enquiry_type in stats.by_enquiry_type) {
      stats.by_enquiry_type[row.enquiry_type as keyof typeof stats.by_enquiry_type] += 1;
    }
    if (row.location === 'melbourne' || row.location === 'adelaide') {
      stats.by_location[row.location as 'melbourne' | 'adelaide'] += 1;
    }
  }
  return { success: true, period: { start_date: start, end_date: end }, stats };
}

export async function updateCrmAppointmentStatus(id: number, body: Record<string, unknown>) {
  const type = String(body.type || '');
  if (!['cancel', 'complete', 'confirm', 'paid', 'pay'].includes(type)) {
    return { status: 422, body: { success: false, message: 'Validation failed' } };
  }
  if (type === 'cancel' && !String(body.cancel_reason || '').trim()) {
    return { status: 422, body: { success: false, message: 'Cancellation reason is required.' } };
  }
  const row = await loadAppointmentRow(id);
  if (!row) return { status: 404, body: { success: false, message: 'Appointment not found' } };

  const db = getDb();
  if (type === 'cancel') {
    await db.execute(
      `UPDATE enhanced_appointments
       SET status = 'cancelled', cancelled_at = NOW(), cancellation_reason = ?, updated_at = NOW()
       WHERE id = ?`,
      [String(body.cancel_reason).slice(0, 500), id]
    );
  } else if (type === 'confirm') {
    if (!['cancelled', 'completed', 'no_show'].includes(row.status)) {
      await db.execute(
        `UPDATE enhanced_appointments
         SET status = ?, confirmed_at = COALESCE(confirmed_at, NOW()), updated_at = NOW()
         WHERE id = ?`,
        [row.status === 'paid' ? 'paid' : 'confirmed', id]
      );
    }
  } else if (type === 'paid' || type === 'pay') {
    if (!['cancelled', 'completed', 'no_show'].includes(row.status)) {
      await db.execute(
        `UPDATE enhanced_appointments
         SET status = 'paid', is_paid = 1, confirmed_at = COALESCE(confirmed_at, NOW()), updated_at = NOW()
         WHERE id = ?`,
        [id]
      );
    }
  } else {
    await db.execute(
      `UPDATE enhanced_appointments
       SET status = 'completed', confirmed_at = COALESCE(confirmed_at, NOW()),
           cancelled_at = NULL, cancellation_reason = NULL, updated_at = NOW()
       WHERE id = ?`,
      [id]
    );
  }

  return {
    status: 200,
    body: {
      success: true,
      message:
        type === 'cancel'
          ? 'Appointment cancelled successfully.'
          : type === 'confirm'
            ? 'Appointment confirmed successfully.'
            : type === 'complete'
              ? 'Appointment marked as completed.'
              : 'Appointment marked as paid.',
      data: await formatAppointmentById(id),
    },
  };
}

export async function addCrmAppointment(raw: unknown) {
  const body = asRecord(raw);
  const fullName = String(body.full_name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const location = mapCrmLocation(body.location);
  const meetingType = normalizeMeeting(body.meeting_type);
  const language = String(body.preferred_language || '').trim();
  const enquiryTypeInput = String(body.enquiry_type || '').trim();
  const details = String(body.enquiry_details || '').trim();
  const date = String(body.appointment_date || '');
  const time = String(body.appointment_time || '').slice(0, 5);

  if (fullName.length < 1) return { status: 422, body: { success: false, message: 'Full name is required.' } };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 422, body: { success: false, message: 'Email address is required.' } };
  }
  if (!/^[\+]?[0-9\s\-()]{6,20}$/.test(phone)) {
    return { status: 422, body: { success: false, message: 'Please enter a valid phone number (6-20 digits, may include +, spaces, hyphens, and parentheses).' } };
  }
  if (!location) return { status: 422, body: { success: false, message: 'Invalid location provided. Allowed values: melbourne, adelaide.' } };
  if (!MEETING_TYPES.has(String(body.meeting_type || ''))) {
    return { status: 422, body: { success: false, message: 'Please select a meeting type.' } };
  }
  if (!language) return { status: 422, body: { success: false, message: 'Please select a preferred language.' } };
  if (!ENQUIRY_TYPES.has(enquiryTypeInput)) {
    return { status: 422, body: { success: false, message: 'Please select a valid enquiry type.' } };
  }
  if (!details) return { status: 422, body: { success: false, message: 'Please provide details about the enquiry.' } };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date <= melbourneToday()) {
    return { status: 422, body: { success: false, message: 'Appointment date must be tomorrow or later. Same-day booking is not available.' } };
  }
  if (!/^\d{2}:\d{2}$/.test(time)) {
    return { status: 422, body: { success: false, message: 'Please select a valid appointment time.' } };
  }

  const isPaid = crmIsPaid(body);
  if (meetingType === 'video-call' && !isPaid) {
    return { status: 422, body: { success: false, message: 'Paid service is required for video call appointments.' } };
  }
  const enquiryType = resolveCrmEnquiryType(body.service_type, enquiryTypeInput, location, isPaid) || enquiryTypeInput;
  const status = body.status ? String(body.status) : 'pending';
  if (!STATUSES.has(status)) return { status: 422, body: { success: false, message: 'Invalid status.' } };
  if (status === 'cancelled' && !String(body.cancellation_reason || '').trim()) {
    return { status: 422, body: { success: false, message: 'Cancellation reason is required when status is cancelled.' } };
  }

  const slotOverwrite = Number(body.slot_overwrite || 0) === 1;
  let duration = Number(body.duration_minutes || 0);
  if (!slotOverwrite) {
    const slot = await resolveSlotAvailability({
      date,
      time,
      location,
      serviceType: String(body.service_type || enquiryType),
      specificService: String(body.specific_service || (isPaid ? 'paid-consultation' : 'consultation')),
    });
    if (!slot.ok) {
      return { status: 422, body: { success: false, message: 'The selected time slot is not available.' } };
    }
    if (!duration) duration = slot.duration;
  }
  if (!duration) duration = 30;

  const amount = isPaid ? 150 : 0;
  const token = randomBytes(32).toString('hex');
  const db = getDb();
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO enhanced_appointments (
        full_name, email, phone, location, meeting_type, preferred_language,
        enquiry_type, service_type, specific_service, enquiry_details,
        appointment_date, appointment_time, appointment_datetime, duration_minutes,
        status, is_paid, amount, discount_amount, final_amount, confirmation_token,
        email_action_version, cancellation_reason, confirmed_at, cancelled_at, form_data,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, 1, ?, ?, ?, ?, NOW(), NOW())`,
    [
      fullName,
      email,
      phone,
      location,
      meetingType,
      language,
      enquiryType,
      body.service_type ? String(body.service_type) : null,
      body.specific_service ? String(body.specific_service) : null,
      details,
      date,
      `${time}:00`,
      `${date} ${time}:00`,
      duration,
      status,
      isPaid ? 1 : 0,
      amount,
      amount,
      token,
      status === 'cancelled' ? String(body.cancellation_reason || '') : null,
      ['confirmed', 'completed', 'in_progress', 'paid'].includes(status) ? new Date() : null,
      status === 'cancelled' ? new Date() : null,
      JSON.stringify(body),
    ]
  );

  return {
    status: 201,
    body: {
      success: true,
      message: 'Appointment created successfully.',
      data: await formatAppointmentById(result.insertId),
    },
  };
}

export async function updateCrmAppointment(raw: unknown) {
  const body = asRecord(raw);
  const id = Number(body.appointment_id);
  const row = await loadAppointmentRow(id);
  if (!row) return { status: 404, body: { success: false, message: 'Appointment not found' } };

  const meetingType = normalizeMeeting(body.meeting_type);
  const language = String(body.preferred_language || '').trim();
  if (!MEETING_TYPES.has(String(body.meeting_type || '')) || !language) {
    return { status: 422, body: { success: false, message: 'Validation failed' } };
  }
  const location = body.location ? mapCrmLocation(body.location) : (row.location as 'melbourne' | 'adelaide');
  if (!location) return { status: 422, body: { success: false, message: 'Invalid location provided. Allowed values: melbourne, adelaide.' } };
  const isPaid = Object.prototype.hasOwnProperty.call(body, 'is_paid') ? crmIsPaid(body) : Boolean(row.is_paid);
  if (meetingType === 'video-call' && !isPaid) {
    return { status: 422, body: { success: false, message: 'Paid service is required for video call appointments.' } };
  }

  const newDate = body.appointment_date ? String(body.appointment_date) : String(row.appointment_date).slice(0, 10);
  const newTime = body.appointment_time ? String(body.appointment_time).slice(0, 5) : String(row.appointment_time).slice(0, 5);
  const serviceType = body.service_type != null && String(body.service_type) !== '' ? String(body.service_type) : row.service_type;
  const enquiryType = resolveCrmEnquiryType(serviceType, row.enquiry_type, location, isPaid) || row.enquiry_type;
  const rescheduling = Boolean(body.appointment_date || body.appointment_time);
  let duration = Number(row.duration_minutes || 30);

  if (rescheduling) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate) || newDate <= melbourneToday()) {
      return { status: 422, body: { success: false, message: 'Appointment date must be tomorrow or later. Same-day booking is not available.' } };
    }
    const slot = await resolveSlotAvailability({
      date: newDate,
      time: newTime,
      location,
      serviceType: String(serviceType || enquiryType),
      specificService: isPaid ? 'paid-consultation' : 'consultation',
    });
    if (!slot.ok && !(newDate === String(row.appointment_date).slice(0, 10) && newTime === String(row.appointment_time).slice(0, 5))) {
      return { status: 422, body: { success: false, message: 'The selected time slot is not available.' } };
    }
    duration = slot.duration || duration;
  }

  const db = getDb();
  await db.execute(
    `UPDATE enhanced_appointments
     SET appointment_date = ?, appointment_time = ?, appointment_datetime = ?, duration_minutes = ?,
         location = ?, meeting_type = ?, preferred_language = ?, is_paid = ?, enquiry_type = ?,
         service_type = ?, updated_at = NOW()
     WHERE id = ?`,
    [
      newDate,
      `${newTime}:00`,
      `${newDate} ${newTime}:00`,
      duration,
      location,
      meetingType,
      language,
      isPaid ? 1 : 0,
      enquiryType,
      serviceType,
      id,
    ]
  );

  return {
    status: 200,
    body: {
      success: true,
      message: 'Appointment updated successfully.',
      data: await formatAppointmentById(id),
    },
  };
}

export async function updateCrmAppointmentOtherDetails(raw: unknown) {
  const body = asRecord(raw);
  if (body.language && !body.preferred_language) body.preferred_language = body.language;
  const id = Number(body.appointment_id);
  const row = await loadAppointmentRow(id);
  if (!row) return { status: 404, body: { success: false, message: 'Appointment not found' } };

  const updates: string[] = [];
  const values: Array<string | null> = [];
  if (body.meeting_type != null) {
    const meetingType = normalizeMeeting(body.meeting_type);
    if (!['phone', 'in-person', 'video-call'].includes(meetingType)) {
      return { status: 422, body: { success: false, message: 'Validation failed' } };
    }
    updates.push('meeting_type = ?');
    values.push(meetingType);
  }
  if (Object.prototype.hasOwnProperty.call(body, 'preferred_language')) {
    updates.push('preferred_language = ?');
    values.push(body.preferred_language == null ? null : String(body.preferred_language));
  }
  if (Object.prototype.hasOwnProperty.call(body, 'enquiry_details')) {
    updates.push('enquiry_details = ?');
    values.push(body.enquiry_details == null ? null : String(body.enquiry_details).slice(0, 2000));
  }
  if (!updates.length) return { status: 422, body: { success: false, message: 'No updates provided.' } };

  const db = getDb();
  await db.execute(`UPDATE enhanced_appointments SET ${updates.join(', ')}, updated_at = NOW() WHERE id = ?`, [
    ...values,
    id,
  ]);
  return {
    status: 200,
    body: {
      success: true,
      message: 'Appointment details updated successfully.',
      data: await formatAppointmentById(id),
    },
  };
}
