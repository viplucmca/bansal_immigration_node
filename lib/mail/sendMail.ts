import nodemailer from 'nodemailer';

export type OutgoingMail = {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

function smtpReady() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function fromAddress() {
  return process.env.SMTP_FROM_EMAIL?.trim() || 'Bansal Immigration <info@bansalimmigration.com.au>';
}

/** Send one email through the configured SMTP account. Returns false when mail is not configured or sending fails. */
export async function sendMail(message: OutgoingMail): Promise<boolean> {
  if (!smtpReady()) {
    console.error('Booking email skipped: SMTP is not configured.');
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: fromAddress(),
      replyTo: message.replyTo || fromAddress(),
      to: message.to,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
    return true;
  } catch (error) {
    console.error('Booking email failed', error);
    return false;
  }
}
