import type { Metadata } from 'next';
import AppointmentActionDetails from '@/components/appointment/AppointmentActionDetails';
import { CancelAppointmentForm } from '@/components/appointment/AppointmentActionForms';
import AppointmentActionShell from '@/components/appointment/AppointmentActionShell';
import { loadActionPage } from '@/lib/appointment/actionPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Cancel appointment',
  robots: { index: false, follow: false },
};

export default async function CancelAppointmentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ v?: string; exp?: string; sig?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const { appointment, blockedMessage } = await loadActionPage(id, 'cancel', query);

  return (
    <AppointmentActionShell heading="Cancel Appointment">
      {blockedMessage || !appointment ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {blockedMessage || 'This link is invalid or has expired.'}
        </div>
      ) : appointment.status === 'cancelled' ? (
        <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          This appointment has already been cancelled.
        </div>
      ) : (
        <>
          <AppointmentActionDetails appointment={appointment} />
          <CancelAppointmentForm
            appointmentId={appointment.id}
            query={{ v: query.v || '', exp: query.exp || '', sig: query.sig || '' }}
          />
        </>
      )}
    </AppointmentActionShell>
  );
}
