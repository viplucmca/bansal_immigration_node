import type { Metadata } from 'next';
import AppointmentActionDetails from '@/components/appointment/AppointmentActionDetails';
import { RescheduleAppointmentForm } from '@/components/appointment/AppointmentActionForms';
import AppointmentActionShell from '@/components/appointment/AppointmentActionShell';
import { loadActionPage } from '@/lib/appointment/actionPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Reschedule appointment',
  robots: { index: false, follow: false },
};

export default async function RescheduleAppointmentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ v?: string; exp?: string; sig?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const { appointment, blockedMessage } = await loadActionPage(id, 'reschedule', query);

  return (
    <AppointmentActionShell heading="Reschedule Appointment">
      {blockedMessage || !appointment ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {blockedMessage || 'This link is invalid or has expired.'}
        </div>
      ) : (
        <>
          <p className="mb-3 text-sm text-slate-600">Current appointment</p>
          <AppointmentActionDetails appointment={appointment} />
          <RescheduleAppointmentForm
            appointmentId={appointment.id}
            query={{ v: query.v || '', exp: query.exp || '', sig: query.sig || '' }}
          />
        </>
      )}
    </AppointmentActionShell>
  );
}
