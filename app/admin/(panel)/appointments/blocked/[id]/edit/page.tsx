import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AppointmentSectionNav } from '@/components/admin/AppointmentSectionNav';
import { BlockedTimeForm } from '@/components/admin/BlockedTimeForm';
import { Notice } from '@/components/admin/ui';
import { getDb } from '@/lib/db';
import { updateBlockedTime } from '../../../actions';

export const dynamic = 'force-dynamic';

export default async function EditBlockedTimePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const blockId = Number(id);
  if (!Number.isInteger(blockId) || blockId <= 0) notFound();
  const db = getDb();
  const [rows] = await db.query<any[]>('SELECT * FROM blocked_times WHERE id = ? LIMIT 1', [blockId]);
  const block = rows[0];
  if (!block) notFound();

  return (
    <div>
      <Link href={`/admin/appointments/blocked/${block.id}`} className="text-sm text-brand-800 hover:underline">
        Back to blocked time
      </Link>
      <h1 className="mt-1 text-2xl font-semibold text-slate-900">Edit blocked time</h1>
      <p className="mt-1 text-sm text-slate-600">Changes apply to the public booking calendar when this block is active.</p>
      <AppointmentSectionNav current="/admin/appointments/blocked" />
      <Notice error={query.error} />
      <BlockedTimeForm action={updateBlockedTime} block={block} submitLabel="Save changes" />
    </div>
  );
}
