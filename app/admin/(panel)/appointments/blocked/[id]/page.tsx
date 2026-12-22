import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AppointmentSectionNav } from '@/components/admin/AppointmentSectionNav';
import { Notice, secondaryButtonClass } from '@/components/admin/ui';
import { clock, dayLabel } from '@/lib/admin/appointments';
import {
  blockTypeLabel,
  calendarsLabel,
  isActiveBlock,
  officesLabel,
  recurrenceLabel,
} from '@/lib/admin/blockedTimes';
import { formatWhen } from '@/lib/admin/format';
import { getDb } from '@/lib/db';
import { toggleBlockedTime } from '../../actions';

export const dynamic = 'force-dynamic';

export default async function BlockedTimeDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const blockId = Number(id);
  if (!Number.isInteger(blockId) || blockId <= 0) notFound();
  const db = getDb();
  const [rows] = await db.query<any[]>('SELECT * FROM blocked_times WHERE id = ? LIMIT 1', [blockId]);
  const block = rows[0];
  if (!block) notFound();
  const active = isActiveBlock(block.is_active);

  const fields: Array<[string, string]> = [
    ['Date', dayLabel(block.blocked_date)],
    ['Time', block.is_all_day ? 'All day' : `${clock(block.start_time)} – ${clock(block.end_time)}`],
    ['Type', blockTypeLabel(block.block_type)],
    ['Status', active ? 'Active' : 'Inactive'],
    ['Office', officesLabel(block.blocked_locations)],
    ['Calendar', calendarsLabel(block.blocked_enquiry_types)],
    ['Repeats', recurrenceLabel(block.recurrence_type, block.recurrence_end_date)],
    ['Note', block.description || '—'],
    ['Created', formatWhen(block.created_at)],
    ['Updated', formatWhen(block.updated_at)],
  ];

  return (
    <div>
      <Link href="/admin/appointments/blocked" className="text-sm text-brand-800 hover:underline">
        Back to blocked times
      </Link>
      <div className="mt-1 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{block.title}</h1>
          <p className="mt-1 text-sm text-slate-600">Blocked time details</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/admin/appointments/blocked/${block.id}/edit`} className={secondaryButtonClass}>
            Edit
          </Link>
          <form action={toggleBlockedTime}>
            <input type="hidden" name="id" value={block.id} />
            <input type="hidden" name="is_active" value={active ? '1' : '0'} />
            <input type="hidden" name="return_to" value={`/admin/appointments/blocked/${block.id}`} />
            <button className={secondaryButtonClass} type="submit">
              {active ? 'Make inactive' : 'Make active'}
            </button>
          </form>
        </div>
      </div>
      <AppointmentSectionNav current="/admin/appointments/blocked" />
      <Notice error={query.error} saved={query.saved} />
      <dl className="mt-4 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-1 text-sm text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
