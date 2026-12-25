import { after } from 'next/server';
import { formatAppointmentById } from '@/lib/crm/formatAppointment';

export type CrmAppointmentEvent = 'booked' | 'confirmed' | 'cancelled' | 'rescheduled';

function webhookConfig() {
  const url = process.env.MIGRATION_CRM_WEBHOOK_URL?.trim() || '';
  const token = process.env.MIGRATION_CRM_WEBHOOK_TOKEN?.trim() || '';
  const timeout = Number(process.env.MIGRATION_CRM_WEBHOOK_TIMEOUT || 10);
  return { url, token, timeout: Number.isFinite(timeout) && timeout > 0 ? timeout : 10 };
}

export function crmPushConfigured() {
  const { url, token } = webhookConfig();
  return Boolean(url && token);
}

export async function pushAppointmentToCrm(appointmentId: number, event: CrmAppointmentEvent): Promise<boolean> {
  const { url, token, timeout } = webhookConfig();
  if (!url || !token || !appointmentId) return false;

  try {
    const appointment = await formatAppointmentById(appointmentId);
    if (!appointment) return false;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ event, appointment }),
      signal: AbortSignal.timeout(timeout * 1000),
    });

    if (!response.ok) {
      console.warn('CRM appointment push failed', appointmentId, event, response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.warn('CRM appointment push exception', appointmentId, event, error);
    return false;
  }
}

/** Queue a CRM push after the current response. Failures never affect booking. */
export function pushAppointmentToCrmAfterResponse(appointmentId: number, event: CrmAppointmentEvent) {
  if (!appointmentId || !crmPushConfigured()) return;
  try {
    after(() => {
      void pushAppointmentToCrm(appointmentId, event);
    });
  } catch {
    void pushAppointmentToCrm(appointmentId, event);
  }
}
