import { sendMail } from '@/lib/mail/sendMail';
import { emailButtonUrls } from '@/lib/appointment/actionLink';
import {
  dateLabel,
  durationNote,
  escapeHtml,
  meetingTypeLabel,
  officeAddress,
  officePhone,
  officePhoneTel,
  serviceTypeDisplay,
  startTimeLabel,
  wrapEmailHtml,
} from '@/lib/appointment/mailPresentation';
import type { ActionAppointment } from '@/lib/appointment/clientActions';

function detailsRows(appointment: ActionAppointment) {
  return `
    <tr>
      <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128197;</td>
      <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;"><strong style="color:#555;">Date:</strong> ${escapeHtml(dateLabel(appointment.date))}</td>
    </tr>
    <tr>
      <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128336;</td>
      <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;"><strong style="color:#555;">Time:</strong> ${escapeHtml(startTimeLabel(appointment.time))}</td>
    </tr>
    <tr>
      <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128196;</td>
      <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;"><strong style="color:#555;">Service Type:</strong> ${escapeHtml(serviceTypeDisplay(appointment.serviceType))}</td>
    </tr>
    <tr>
      <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128100;</td>
      <td style="padding:12px 14px 12px 6px; border-bottom:1px solid #eee; font-size:14px; color:#333;">
        <strong style="color:#555;">Type:</strong>
        <span style="display:inline-block; background:#f5a623; color:#1c2a3a; font-size:12px; font-weight:bold; padding:4px 12px; border-radius:20px; margin-left:4px;">${escapeHtml(meetingTypeLabel(appointment.meetingType))}</span>
      </td>
    </tr>
    <tr>
      <td width="28" valign="top" style="padding:12px 0 12px 14px; color:#1c2a3a; font-size:14px;">&#128205;</td>
      <td style="padding:12px 14px 12px 6px; font-size:14px; color:#333;"><strong style="color:#555;">Location:</strong> ${escapeHtml(officeAddress(appointment.location))}</td>
    </tr>
  `;
}

function detailsCard(appointment: ActionAppointment) {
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
                ${detailsRows(appointment)}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 16px; background:#fff8e1; border-top:1px solid #f5d48a; font-size:13px; color:#5a3e00;">
              ${escapeHtml(durationNote())}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

export async function sendCancellationEmail(appointment: ActionAppointment, reason: string) {
  const name = appointment.fullName || 'Valued Client';
  const html = wrapEmailHtml(
    'Appointment Cancellation - Bansal Immigration',
    `
      <tr>
        <td style="padding:8px 24px 18px 24px;">
          <p style="margin:0 0 10px 0; font-size:14px; line-height:1.7; color:#333;">Dear ${escapeHtml(name)},</p>
          <p style="margin:0; font-size:14px; line-height:1.7; color:#333;">Your appointment with <strong>Bansal Immigration</strong> has been cancelled.</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 16px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fdf2f2; border:1px solid #f5c6c2; border-radius:8px;">
            <tr>
              <td align="center" style="padding:16px;">
                <p style="margin:0 0 6px 0; font-size:11px; letter-spacing:0.8px; text-transform:uppercase; color:#888;">Appointment Status</p>
                <p style="margin:0; font-size:20px; font-weight:900; letter-spacing:1px; color:#e74c3c;">CANCELLED</p>
                <p style="margin:10px 0 0 0; font-size:14px; font-weight:bold; color:#1c2a3a;">${escapeHtml(dateLabel(appointment.date))} &nbsp;|&nbsp; ${escapeHtml(startTimeLabel(appointment.time))}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      ${detailsCard(appointment)}
      <tr>
        <td style="padding:0 24px 24px 24px;">
          <p style="margin:0; font-size:13px; color:#333;">Reason: ${escapeHtml(reason)}</p>
        </td>
      </tr>
    `
  );
  return sendMail({
    to: appointment.email,
    subject: 'Appointment Cancellation - Bansal Immigration',
    text: `Dear ${name},\n\nYour appointment on ${dateLabel(appointment.date)} at ${startTimeLabel(appointment.time)} has been cancelled.\n\nBansal Immigration`,
    html,
  });
}

export async function sendClientConfirmedEmail(appointment: ActionAppointment) {
  const name = appointment.fullName || 'Valued Client';
  const html = wrapEmailHtml(
    'Appointment Confirmed - Bansal Immigration',
    `
      <tr>
        <td style="padding:8px 24px 18px 24px;">
          <p style="margin:0 0 10px 0; font-size:14px; line-height:1.7; color:#333;">Dear ${escapeHtml(name)},</p>
          <p style="margin:0; font-size:14px; line-height:1.7; color:#333;">Thank you. Your appointment with <strong>Bansal Immigration</strong> is now confirmed.</p>
        </td>
      </tr>
      ${detailsCard(appointment)}
    `
  );
  return sendMail({
    to: appointment.email,
    subject: 'Appointment Confirmed - Bansal Immigration',
    text: `Dear ${name},\n\nThank you. Your appointment on ${dateLabel(appointment.date)} at ${startTimeLabel(appointment.time)} is now confirmed.\n\nBansal Immigration`,
    html,
  });
}

export async function sendRescheduleEmail(appointment: ActionAppointment, oldDate: string, oldTime: string) {
  const name = appointment.fullName || 'Valued Client';
  const buttons = emailButtonUrls({
    id: appointment.id,
    version: appointment.emailActionVersion,
    token: appointment.confirmationToken,
  });
  const html = wrapEmailHtml(
    'Appointment Rescheduled - Bansal Immigration',
    `
      <tr>
        <td style="padding:8px 24px 18px 24px;">
          <p style="margin:0 0 10px 0; font-size:14px; line-height:1.7; color:#333;">Dear ${escapeHtml(name)},</p>
          <p style="margin:0; font-size:14px; line-height:1.7; color:#333;">Your appointment with <strong>Bansal Immigration</strong> has been rescheduled. Please find the updated details below.</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 16px 24px; font-size:14px; color:#c0392b;">
          Previous: ${escapeHtml(dateLabel(oldDate))} ${escapeHtml(startTimeLabel(oldTime))}
        </td>
      </tr>
      ${detailsCard(appointment)}
      ${
        buttons
          ? `<tr>
              <td align="center" style="padding:8px 16px 24px 16px;">
                <a href="${escapeHtml(buttons.cancel)}" style="display:inline-block; margin:4px; padding:11px 16px; border:2px solid #e74c3c; border-radius:8px; color:#e74c3c; font-weight:bold; text-decoration:none;">Cancel</a>
                <a href="${escapeHtml(buttons.reschedule)}" style="display:inline-block; margin:4px; padding:11px 16px; border:2px solid #f5a623; border-radius:8px; color:#d48b0a; font-weight:bold; text-decoration:none;">Reschedule</a>
                <a href="${escapeHtml(buttons.confirm)}" style="display:inline-block; margin:4px; padding:11px 16px; border:2px solid #27ae60; border-radius:8px; background:#27ae60; color:#ffffff; font-weight:bold; text-decoration:none;">Confirm</a>
              </td>
            </tr>`
          : ''
      }
      <tr>
        <td style="padding:0 24px 24px 24px; font-size:13px;">
          Questions? Call ${escapeHtml(officePhone(appointment.location))} or visit
          <a href="tel:${escapeHtml(officePhoneTel(appointment.location))}">our office</a>.
        </td>
      </tr>
    `
  );
  return sendMail({
    to: appointment.email,
    subject: 'Appointment Rescheduled - Bansal Immigration',
    text: `Dear ${name},\n\nYour appointment has been rescheduled to ${dateLabel(appointment.date)} at ${startTimeLabel(appointment.time)}.\n\nBansal Immigration`,
    html,
  });
}
