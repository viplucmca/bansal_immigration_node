import { loadActionAppointment, canAct, linkIsValid, type ActionAppointment } from '@/lib/appointment/clientActions';
import type { AppointmentAction } from '@/lib/appointment/actionLink';

export type ActionQuery = { v?: string; exp?: string; sig?: string };

export async function loadActionPage(idRaw: string, action: AppointmentAction, query: ActionQuery) {
  const id = Number(idRaw);
  const appointment = await loadActionAppointment(id);
  if (!appointment || !linkIsValid(appointment, action, query)) {
    return {
      appointment: null as ActionAppointment | null,
      blockedMessage: `This link is invalid or has expired. Please contact our office if you still need to ${action} your appointment.`,
    };
  }

  if (!canAct(appointment) && !(action === 'cancel' && appointment.status === 'cancelled')) {
    const actionLabel = action === 'cancel' ? 'cancelled' : action === 'confirm' ? 'confirmed' : 'rescheduled';
    return {
      appointment,
      blockedMessage: `This appointment can no longer be ${actionLabel}.`,
    };
  }

  return { appointment, blockedMessage: '' };
}
