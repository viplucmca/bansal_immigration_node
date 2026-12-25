import type { RowDataPacket } from 'mysql2';
import { sendMail } from '@/lib/mail/sendMail';
import { getDb } from '@/lib/db';
import { emailButtonUrls } from '@/lib/appointment/actionLink';
import {
  bringItems,
  bringTitle,
  dateLabel,
  durationNote,
  escapeHtml,
  hi,
  meetingTypeLabel,
  officeAddress,
  officePhone,
  officePhoneTel,
  reminderBody,
  reminderTitle,
  resumeSubject,
  serviceTypeDisplay,
  startTimeLabel,
  wrapEmailHtml,
  ymd,
} from '@/lib/appointment/mailPresentation';

type AppointmentMailRow = RowDataPacket & {
  id: number;
  full_name: string;
  email: string;
  location: string;
  meeting_type: string;
  service_type: string;
  appointment_date: string | Date;
  appointment_time: string | Date;
  is_paid: number | boolean;
  final_amount: string | number;
  amount: string | number;
  discount_amount: string | number;
  promo_code: string | null;
  status: string;
  confirmation_token: string | null;
  email_action_version: number | null;
};

function detailsCard(row: AppointmentMailRow) {
  const date = dateLabel(ymd(row.appointment_date));
  const time = startTimeLabel(hi(row.appointment_time));
  const service = serviceTypeDisplay(row.service_type);
  const meeting = meetingTypeLabel(row.meeting_type);
  const address = officeAddress(row.location);
  const promo = String(row.promo_code || '').trim();
  const discount = Number(row.discount_amount) || 0;

  return `
    <tr>
      <td style="padding:0 24px 16px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e6eaf0; border-radius:8px; overflow:hidden;">
          <tr>
            <td style="background:#1c2a3a; padding:12px 16px;">
              <p style="margin:0; font-size:15px; font-weight:bold; color:#f5a623;">&#128197; Appointment Details</p>
            </td>
          </tr>
          <tr>
            <td style="padding:0; background:#ffffff;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128197;</td>
                  <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;">
                    <strong style="color:#555;">Date:</strong> ${escapeHtml(date)}
                  </td>
                </tr>
                <tr>
                  <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128336;</td>
                  <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;">
                    <strong style="color:#555;">Time:</strong> ${escapeHtml(time)}
                  </td>
                </tr>
                <tr>
                  <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128196;</td>
                  <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;">
                    <strong style="color:#555;">Service Type:</strong> ${escapeHtml(service)}
                  </td>
                </tr>
                <tr>
                  <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128100;</td>
                  <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;">
                    <strong style="color:#555;">Type:</strong>
                    <span style="display:inline-block; background:#f5a623; color:#1c2a3a; font-size:12px; font-weight:bold; padding:4px 12px; border-radius:20px; margin-left:4px;">${escapeHtml(meeting)}</span>
                  </td>
                </tr>
                ${
                  promo
                    ? `<tr>
                  <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#127915;</td>
                  <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;">
                    <strong style="color:#555;">Promo code:</strong> ${escapeHtml(promo)}${discount > 0 ? ` (saved $${discount.toFixed(2)})` : ''}
                  </td>
                </tr>`
                    : ''
                }
                <tr>
                  <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128205;</td>
                  <td style="padding:12px 14px 12px 6px; font-size:14px; color:#333;">
                    <strong style="color:#555;">Location:</strong> ${escapeHtml(address)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0; background:#fff8e1; border-top:1px solid #f5d48a;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#c47d0e; font-size:14px; line-height:1.4;">&#9432;</td>
                  <td style="padding:12px 14px 12px 6px; font-size:13px; line-height:1.5; color:#5a3e00;">
                    ${escapeHtml(durationNote())}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function confirmationHtml(row: AppointmentMailRow) {
  const name = row.full_name || 'Valued Client';
  const paid = Boolean(row.is_paid) && Number(row.final_amount || row.amount) > 0;
  const amount = Number(row.final_amount || row.amount) || 0;
  const dateYmd = ymd(row.appointment_date);
  const subjectLine = resumeSubject(name, dateYmd);
  const mailto = `mailto:info@bansalimmigration.com.au?subject=${encodeURIComponent(subjectLine)}`;
  const phone = officePhone(row.location);
  const phoneTel = officePhoneTel(row.location);
  const items = bringItems(row.meeting_type)
    .map(
      (item) => `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:8px;">
          <tr>
            <td width="22" valign="top" style="color:#f5a623; font-size:14px; font-weight:bold; padding-top:1px;">&#10003;</td>
            <td style="font-size:13px; line-height:1.5; color:#333;">${escapeHtml(item)}</td>
          </tr>
        </table>`
    )
    .join('');
  const buttons = emailButtonUrls({
    id: Number(row.id),
    version: Number(row.email_action_version) || 1,
    token: String(row.confirmation_token || ''),
  });

  const paymentBox = paid
    ? `<tr>
        <td style="padding:0 24px 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fff8e1; border:1px solid #f5a623; border-radius:8px;">
            <tr>
              <td style="padding:14px 16px;">
                <p style="margin:0; font-size:13px; line-height:1.6; color:#92400e;">
                  <strong>Payment received:</strong> We have received your payment of <strong>$${amount.toFixed(2)}</strong> AUD. Your booking is now confirmed.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>`
    : Boolean(row.is_paid) && Number(row.final_amount) === 0
      ? `<tr>
        <td style="padding:0 24px 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fff8e1; border:1px solid #f5a623; border-radius:8px;">
            <tr>
              <td style="padding:14px 16px;">
                <p style="margin:0; font-size:13px; line-height:1.6; color:#92400e;">
                  <strong>Free consultation:</strong> Your promo code has been applied. This consultation is free of charge and your booking is confirmed.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>`
      : '';

  const actionButtons = buttons
    ? `<tr>
        <td align="center" style="padding:18px 16px 8px 16px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
            <tr>
              <td align="center" style="padding:4px;">
                <a href="${escapeHtml(buttons.cancel)}" style="display:inline-block; padding:11px 16px; border:2px solid #e74c3c; border-radius:8px; color:#e74c3c; font-family:Arial, Helvetica, sans-serif; font-size:14px; font-weight:bold; text-decoration:none;">&#10005; Cancel</a>
              </td>
              <td align="center" style="padding:4px;">
                <a href="${escapeHtml(buttons.reschedule)}" style="display:inline-block; padding:11px 16px; border:2px solid #f5a623; border-radius:8px; color:#d48b0a; font-family:Arial, Helvetica, sans-serif; font-size:14px; font-weight:bold; text-decoration:none;">&#128197; Reschedule</a>
              </td>
              <td align="center" style="padding:4px;">
                <a href="${escapeHtml(buttons.confirm)}" style="display:inline-block; padding:11px 16px; border:2px solid #27ae60; border-radius:8px; background:#27ae60; color:#ffffff; font-family:Arial, Helvetica, sans-serif; font-size:14px; font-weight:bold; text-decoration:none;">&#10003; Confirm</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>`
    : '';

  return wrapEmailHtml(
    'Appointment Confirmation - Bansal Immigration',
    `
      <tr>
        <td style="padding:8px 24px 18px 24px;">
          <p style="margin:0 0 10px 0; font-size:14px; line-height:1.7; color:#333;">Dear ${escapeHtml(name)},</p>
          <p style="margin:0; font-size:14px; line-height:1.7; color:#333;">
            Thank you for choosing <strong>Bansal Immigration</strong>. This email confirms your upcoming appointment.
          </p>
        </td>
      </tr>
      ${paymentBox}
      <tr>
        <td style="padding:0 24px 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fff8e1; border:1px solid #f5d48a; border-radius:8px;">
            <tr>
              <td style="padding:14px 16px;">
                <p style="margin:0 0 8px 0; font-size:10px; font-weight:bold; color:#ffffff; background:#f5a623; display:inline-block; padding:3px 8px; border-radius:12px; letter-spacing:0.4px;">FIRST-TIME CLIENTS ONLY</p>
                <p style="margin:0 0 8px 0; font-size:14px; font-weight:bold; color:#1c2a3a;">Please submit your resume prior to your appointment</p>
                <p style="margin:0 0 8px 0; font-size:12px; font-style:italic; color:#7a5c00;">Returning clients may disregard this section.</p>
                <p style="margin:0; font-size:13px; line-height:1.6; color:#333;">
                  Please
                  <a href="${escapeHtml(mailto)}" style="color:#c47d0e; font-weight:bold; text-decoration:none;">email us</a>
                  your up-to-date resume/CV
                  with the subject <em>&quot;${escapeHtml(subjectLine)}&quot;</em>
                  at least <strong>48 hours before</strong> your appointment.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      ${detailsCard(row)}
      <tr>
        <td style="padding:0 24px 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#eef6fb; border-radius:8px;">
            <tr>
              <td valign="top" width="44" style="padding:16px 0 16px 16px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" width="32" height="32" style="width:32px; height:32px; background:#1c2a3a; border-radius:16px; color:#ffffff; font-size:16px;">&#128339;</td>
                  </tr>
                </table>
              </td>
              <td style="padding:16px 16px 16px 10px;">
                <p style="margin:0 0 6px 0; font-size:14px; font-weight:bold; color:#1c2a3a;">${escapeHtml(reminderTitle(row.meeting_type))}</p>
                <p style="margin:0; font-size:13px; line-height:1.6; color:#1a4a6a;">${escapeHtml(reminderBody(row.meeting_type))}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border:1px solid #e6eaf0; border-radius:8px;">
            <tr>
              <td valign="top" width="44" style="padding:16px 0 16px 16px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" width="32" height="32" style="width:32px; height:32px; background:#1c2a3a; border-radius:16px; color:#ffffff; font-size:16px;">&#128203;</td>
                  </tr>
                </table>
              </td>
              <td style="padding:16px 16px 16px 10px;">
                <p style="margin:0 0 10px 0; font-size:14px; font-weight:bold; color:#1c2a3a;">${escapeHtml(bringTitle(row.meeting_type))}</p>
                ${items}
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border:1px solid #e6eaf0; border-radius:8px;">
            <tr>
              <td valign="top" width="44" style="padding:16px 0 16px 16px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" valign="middle" width="32" height="32" style="width:32px; height:32px; background:#1c2a3a; border-radius:16px; color:#ffffff; font-size:16px;">&#127911;</td>
                  </tr>
                </table>
              </td>
              <td style="padding:16px 16px 16px 10px;">
                <p style="margin:0 0 10px 0; font-size:14px; font-weight:bold; color:#1c2a3a;">Need to Reschedule or Have Questions?</p>
                <p style="margin:0 0 6px 0; font-size:13px; line-height:1.6; color:#333;">
                  &#128222; <a href="tel:${escapeHtml(phoneTel)}" style="color:#1c2a3a; text-decoration:none; font-weight:bold;">${escapeHtml(phone)}</a>
                </p>
                <p style="margin:0 0 10px 0; font-size:13px; line-height:1.6; color:#333;">
                  &#127760; <a href="https://bansalimmigration.com.au" target="_blank" style="color:#1c2a3a; text-decoration:none; font-weight:bold;">bansalimmigration.com.au</a>
                </p>
                <p style="margin:0; font-size:12px; color:#5a7080;">Please provide at least 24 hours' notice if you need to reschedule.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 8px 24px;">
          <p style="margin:0 0 8px 0; font-size:10px; color:#9aa6b2; line-height:1.6;">
            By booking this appointment, you acknowledge the following: This appointment is considered confirmed upon receipt of this email.
            Bansal Immigration reserves the right to cancel or reschedule any appointment at any time, with or without prior notice, due to unforeseen operational circumstances.
            Phone and video consultations may be subject to delays or interruptions beyond our control.
            Clients arriving more than 10 minutes late may be required to reschedule. Failure to attend without prior notice may result in forfeiture of the appointment slot.
          </p>
          <p style="margin:0; font-size:10px; color:#9aa6b2; line-height:1.6;">
            Bansal Immigration operates in full compliance with OMARA and the Code of Conduct for Registered Migration Agents.
            Consumer Guide:
            <a href="https://www.mara.gov.au/get-help-visa-subsite/Files/consumer_guide_english.pdf" target="_blank" style="color:#7a8a98;">English</a>.
          </p>
        </td>
      </tr>
      ${actionButtons}
      <tr>
        <td style="padding:10px 24px 24px 24px;">
          <p style="margin:0 0 6px 0; font-size:14px; line-height:1.7; color:#333;">We look forward to assisting you with your immigration journey.</p>
          <p style="margin:0; font-size:14px; line-height:1.7; color:#333;">Warm regards,</p>
          <p style="margin:6px 0 0 0; font-size:14px; font-weight:bold; color:#1c2a3a;">Bansal Immigration Consultant</p>
        </td>
      </tr>
    `
  );
}

function confirmationText(row: AppointmentMailRow) {
  const name = row.full_name || 'Valued Client';
  return [
    `Dear ${name},`,
    '',
    'Thank you for choosing Bansal Immigration. This email confirms your upcoming appointment.',
    '',
    `Date: ${dateLabel(ymd(row.appointment_date))}`,
    `Time: ${startTimeLabel(hi(row.appointment_time))}`,
    `Service Type: ${serviceTypeDisplay(row.service_type)}`,
    `Type: ${meetingTypeLabel(row.meeting_type)}`,
    `Location: ${officeAddress(row.location)}`,
    '',
    durationNote(),
    '',
    reminderTitle(row.meeting_type),
    reminderBody(row.meeting_type),
    '',
    'Need to reschedule or have questions?',
    officePhone(row.location),
    'https://bansalimmigration.com.au',
    '',
    'Bansal Immigration Consultant',
  ].join('\n');
}

/** Email the client after a free booking is saved, or after a paid booking is paid. */
export async function sendBookingConfirmationEmail(appointmentId: number): Promise<boolean> {
  if (!Number.isInteger(appointmentId) || appointmentId <= 0) return false;

  const db = getDb();
  const [rows] = await db.execute<AppointmentMailRow[]>(
    `SELECT id, full_name, email, location, meeting_type, service_type,
            appointment_date, appointment_time, is_paid, amount, final_amount, discount_amount,
            promo_code, status, confirmation_token, email_action_version
     FROM enhanced_appointments WHERE id = ? LIMIT 1`,
    [appointmentId]
  );
  const row = rows[0];
  if (!row?.email) return false;

  const paid = Boolean(row.is_paid) && Number(row.final_amount || row.amount) > 0;
  if (paid && row.status !== 'paid') return false;

  return sendMail({
    to: row.email,
    subject: 'Appointment Confirmation - Bansal Immigration',
    text: confirmationText(row),
    html: confirmationHtml(row),
  });
}
