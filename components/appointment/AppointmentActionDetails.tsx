import {
  dateLabel,
  meetingTypeLabel,
  officeAddress,
  serviceTypeDisplay,
  startTimeLabel,
} from '@/lib/appointment/mailPresentation';
import type { ActionAppointment } from '@/lib/appointment/clientActions';

export default function AppointmentActionDetails({ appointment }: { appointment: ActionAppointment }) {
  return (
    <div className="mb-4 space-y-2 text-sm text-slate-700">
      <p>
        <strong className="inline-block min-w-[90px] text-slate-500">Date:</strong> {dateLabel(appointment.date)}
      </p>
      <p>
        <strong className="inline-block min-w-[90px] text-slate-500">Time:</strong> {startTimeLabel(appointment.time)}
      </p>
      <p>
        <strong className="inline-block min-w-[90px] text-slate-500">Type:</strong> {meetingTypeLabel(appointment.meetingType)}
      </p>
      <p>
        <strong className="inline-block min-w-[90px] text-slate-500">Service:</strong>{' '}
        {serviceTypeDisplay(appointment.serviceType)}
      </p>
      <p>
        <strong className="inline-block min-w-[90px] text-slate-500">Location:</strong> {officeAddress(appointment.location)}
      </p>
    </div>
  );
}
