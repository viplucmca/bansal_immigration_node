import Link from 'next/link';
import { AppointmentSectionNav } from '@/components/admin/AppointmentSectionNav';
import { BlockedTimeForm } from '@/components/admin/BlockedTimeForm';
import { Notice } from '@/components/admin/ui';
import { createBlockedTime } from '../../actions';

export const dynamic = 'force-dynamic';

export default async function NewBlockedTimePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div>
      <Link href="/admin/appointments/blocked" className="text-sm text-brand-800 hover:underline">
        Back to blocked times
      </Link>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">Block Time</h1>
      <p className="mt-1 text-sm text-slate-600">An active block is removed from the public booking calendar.</p>
      <AppointmentSectionNav current="/admin/appointments/blocked" />
      <Notice error={params.error} />
      <BlockedTimeForm action={createBlockedTime} submitLabel="Block this time" />
    </div>
  );
}
