import { readFileSync } from 'fs';
import path from 'path';

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function ymd(value: string | Date) {
  if (value instanceof Date) {
    return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
  }
  return String(value).slice(0, 10);
}

export function hi(value: string | Date) {
  if (value instanceof Date) {
    return `${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}`;
  }
  const match = String(value).match(/(\d{2}):(\d{2})/);
  return match ? `${match[1]}:${match[2]}` : String(value).slice(0, 5);
}

export function dateLabel(ymdValue: string) {
  const date = new Date(`${ymdValue}T12:00:00`);
  if (Number.isNaN(date.getTime())) return ymdValue;
  const weekday = new Intl.DateTimeFormat('en-AU', { weekday: 'long' }).format(date);
  const day = new Intl.DateTimeFormat('en-AU', { day: 'numeric' }).format(date);
  const month = new Intl.DateTimeFormat('en-AU', { month: 'long' }).format(date);
  const year = new Intl.DateTimeFormat('en-AU', { year: 'numeric' }).format(date);
  return `${weekday}, ${day} ${month} ${year}`;
}

export function startTimeLabel(hiValue: string) {
  const [hourText, minute] = hiValue.split(':');
  const hour = Number(hourText);
  if (!Number.isFinite(hour) || !minute) return hiValue;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minute} ${suffix}`;
}

export function locationKey(location: string | null | undefined) {
  return String(location || '').toLowerCase() === 'adelaide' ? 'adelaide' : 'melbourne';
}

export function officeAddress(location: string | null | undefined) {
  return locationKey(location) === 'adelaide'
    ? 'Unit 5, 55 Gawler Pl, Adelaide SA 5000, Australia'
    : 'Level 8/278 Collins St, Melbourne VIC 3000, Australia';
}

export function officePhone(location: string | null | undefined) {
  return locationKey(location) === 'adelaide' ? '08 8317 1340' : '03 9602 1330';
}

export function officePhoneTel(location: string | null | undefined) {
  return locationKey(location) === 'adelaide' ? '+61883171340' : '+61396021330';
}

export function durationNote() {
  return 'Free appointment is of 10 mins and Paid is of 30 mins.';
}

export function serviceTypeDisplay(value: string | null | undefined) {
  const raw = String(value || '').trim();
  if (!raw) return 'N/A';
  const normalized = raw.toLowerCase();
  const labels: Record<string, string> = {
    free: 'Free consultation',
    paid: 'Paid consultation',
    'permanent-residency': 'GSM Visas: 491, 190, 189, 191',
    'eoi-roi': 'EOI/ROI',
    'temporary-residency': 'TR: 485 visa',
    'employer-sponsored-visas': 'Employer Sponsored Visas: 494, 482, 186, DAMA',
    'jrp-skill-assessment': 'JRP/Skill Assessment',
    'tourist-visa': 'Tourist Visa',
    'education-visa':
      'Education/Course Change/Student Visa/Student Dependent Visa (for education selection for Australian onshore clients only)',
    'complex-matters': 'Complex matters: ART, Protection visa',
    'visa-cancellation': 'Visa Cancellation/ NOICC/ Visa refusals',
    'family-visas': 'Family Visas (Parent Visa, Partner Visa, Child Visa)',
    citizenship: 'Citizenship',
    'international-migration': 'Anyone who is outside Australia',
  };
  return labels[normalized] || raw.replace(/[-_]/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

export type MeetingKind = 'phone' | 'video' | 'in_person';

export function meetingKind(meetingType: string | null | undefined): MeetingKind {
  const type = String(meetingType || '')
    .toLowerCase()
    .replace(/[-\s]/g, '_');
  if (type === 'phone' || type === 'phone_call' || type === 'phonecall') return 'phone';
  if (type === 'video' || type === 'video_call' || type === 'videocall' || type === 'zoom' || type === 'online') {
    return 'video';
  }
  return 'in_person';
}

export function meetingTypeLabel(meetingType: string | null | undefined) {
  const kind = meetingKind(meetingType);
  if (kind === 'phone') return 'Phone Call';
  if (kind === 'video') return 'Video Call';
  return 'In-Person';
}

export function reminderTitle(meetingType: string | null | undefined) {
  const kind = meetingKind(meetingType);
  if (kind === 'phone') return 'Phone Appointment Reminder';
  if (kind === 'video') return 'Video Call Appointment Reminder';
  return 'In-Person Appointment Reminder';
}

export function reminderBody(meetingType: string | null | undefined) {
  const kind = meetingKind(meetingType);
  if (kind === 'phone') {
    return 'Please be available to take our call at the scheduled time. Keep your phone on and be in a quiet place so we can speak without interruption.';
  }
  if (kind === 'video') {
    return 'Please join from a quiet location with a stable internet connection a few minutes before your scheduled time. Test your camera and microphone beforehand.';
  }
  return 'Please aim to arrive at least 10 minutes before your scheduled appointment time to allow time for check-in and ensure your consultation begins promptly.';
}

export function bringTitle(meetingType: string | null | undefined) {
  return meetingKind(meetingType) === 'in_person' ? 'What to Bring' : 'What to Have Ready';
}

export function bringItems(meetingType: string | null | undefined) {
  const kind = meetingKind(meetingType);
  if (kind === 'phone') {
    return [
      'Have your phone charged and nearby at the scheduled time.',
      "Valid photo identification details (Passport or Driver's License).",
      'All relevant documents related to your visa inquiry within easy reach.',
      'Any previous correspondence from immigration authorities.',
    ];
  }
  if (kind === 'video') {
    return [
      'A working camera, microphone, and stable internet connection.',
      "Valid photo identification (Passport or Driver's License).",
      'All relevant documents related to your visa inquiry (digital or printed).',
      'Any previous correspondence from immigration authorities.',
    ];
  }
  return [
    "Valid photo identification (Passport, Driver's License).",
    'All relevant documents related to your visa inquiry.',
    'Any previous correspondence from immigration authorities.',
  ];
}

export function resumeSubject(fullName: string, ymdValue: string) {
  const date = new Date(`${ymdValue}T12:00:00`);
  const fragment = Number.isNaN(date.getTime())
    ? ymdValue
    : new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  return `Resume – ${fullName || '[Your Full Name]'} – ${fragment} Appointment`;
}

let cachedLogo = '';

export function emailLogoDataUri() {
  if (cachedLogo) return cachedLogo;
  try {
    const file = path.join(process.cwd(), 'public', 'img', 'logo.png');
    cachedLogo = `data:image/png;base64,${readFileSync(file).toString('base64')}`;
    return cachedLogo;
  } catch {
    return '';
  }
}

export function emailBrandingHeader() {
  const logo = emailLogoDataUri();
  return `
    <tr>
      <td style="padding:22px 24px 8px 24px; background:#ffffff;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td width="50%" valign="middle" align="left" style="width:50%; padding-right:12px;">
              ${
                logo
                  ? `<img src="${logo}" alt="Bansal Immigration Consultants" style="display:block; border:0; outline:none; text-decoration:none; max-width:240px; width:240px; height:auto;" />`
                  : ''
              }
            </td>
            <td width="50%" valign="middle" align="left" style="width:50%; padding-left:12px;">
              <p style="margin:0; font-size:16px; font-weight:bold; color:#1c2a3a; line-height:1.35;">Bansal Immigration Consultants</p>
              <p style="margin:4px 0 0 0; font-size:12px; color:#5a7080; line-height:1.35;">Registered Migration Agents</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

export function emailFooter() {
  return `
    <tr>
      <td style="background:#1c2a3a; padding:16px 20px; text-align:center;">
        <p style="margin:0; font-size:11px; color:#8fa3b3;">&copy; ${new Date().getFullYear()} Bansal Immigration. All rights reserved.</p>
      </td>
    </tr>
  `;
}

export function wrapEmailHtml(title: string, inner: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0; padding:0; background:#f4f4f4; color:#1c2a3a; font-family:Arial, Helvetica, sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f4f4;">
  <tr>
    <td align="center" style="padding:24px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; background:#ffffff; border-radius:8px; overflow:hidden;">
        ${emailBrandingHeader()}
        ${inner}
        ${emailFooter()}
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
