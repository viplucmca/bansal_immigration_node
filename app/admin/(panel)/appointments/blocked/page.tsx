import Link from 'next/link';
import { Eye, Pencil, Power } from 'lucide-react';
import { AppointmentSectionNav } from '@/components/admin/AppointmentSectionNav';
import { Notice, Pager, buttonClass } from '@/components/admin/ui';
import { clock, dayLabel } from '@/lib/admin/appointments';
import {
  blockTypeLabel,
  calendarsLabel,
  isActiveBlock,
  officesLabel,
} from '@/lib/admin/blockedTimes';
import { getDb } from '@/lib/db';
import { toggleBlockedTime } from '../actions';

export const dynamic = 'force-dynamic';

function listHref(status: string, page?: number) {
  const query = new URLSearchParams();
  if (status) query.set('status', status);
  if (page && page > 1) query.set('page', String(page));
  const text = query.toString();
  return `/admin/appointments/blocked${text ? `?${text}` : ''}`;
}

export default async function BlockedTimesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; status?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = params.status === 'active' || params.status === 'inactive' ? params.status : '';
  const limit = 20;
  const where = status === 'active' ? 'WHERE is_active = 1' : status === 'inactive' ? 'WHERE is_active = 0' : '';
  const db = getDb();
  const [countRows] = await db.query<any[]>(`SELECT COUNT(*) AS total FROM blocked_times ${where}`);
  const total = Number(countRows[0]?.total || 0);
  const pages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(Math.max(1, Number(params.page) || 1), pages);
  const [rows] = await db.query<any[]>(
    `SELECT id, title, description, blocked_date, start_time, end_time, is_all_day, blocked_enquiry_types, blocked_locations, is_active, block_type
     FROM blocked_times
     ${where}
     ORDER BY blocked_date DESC, id DESC
     LIMIT ? OFFSET ?`,
    [limit, (page - 1) * limit]
  );

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Blocked times</h1>
          <p className="mt-1 text-sm text-slate-600">An active block is removed from the public booking calendar.</p>
        </div>
        <Link href="/admin/appointments/blocked/new" className={buttonClass}>
          Block Time
        </Link>
      </div>
      <AppointmentSectionNav current="/admin/appointments/blocked" />
      <Notice error={params.error} saved={params.saved} />

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-slate-700">Filter by status</span>
          {[
            ['', 'All'],
            ['active', 'Active'],
            ['inactive', 'Inactive'],
          ].map(([value, label]) => (
            <Link
              key={label}
              href={listHref(value)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                status === value ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-3 py-3 font-medium">Title</th>
              <th className="px-3 py-3 font-medium">Date & Time</th>
              <th className="px-3 py-3 font-medium">Type</th>
              <th className="px-3 py-3 font-medium">Affects</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-slate-500">
                  No blocked times found.
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const active = isActiveBlock(row.is_active);
                return (
                  <tr key={row.id} className="border-b border-slate-100">
                    <td className="px-3 py-3">
                      <div className="font-medium text-slate-900">{row.title}</div>
                      {row.description ? <div className="text-xs text-slate-500">{row.description}</div> : null}
                    </td>
                    <td className="px-3 py-3">
                      <div>{dayLabel(row.blocked_date)}</div>
                      <div className="text-xs text-slate-500">
                        {row.is_all_day ? 'All day' : `${clock(row.start_time)} – ${clock(row.end_time)}`}
                      </div>
                    </td>
                    <td className="px-3 py-3 capitalize text-slate-700">{blockTypeLabel(row.block_type)}</td>
                    <td className="px-3 py-3 text-xs text-slate-600">
                      {officesLabel(row.blocked_locations)}
                      <br />
                      {calendarsLabel(row.blocked_enquiry_types)}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/admin/appointments/blocked/${row.id}`}
                          className="text-brand-800 hover:text-brand-900"
                          title="View"
                          aria-label={`View ${row.title}`}
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/appointments/blocked/${row.id}/edit`}
                          className="text-brand-800 hover:text-brand-900"
                          title="Edit"
                          aria-label={`Edit ${row.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <form action={toggleBlockedTime}>
                          <input type="hidden" name="id" value={row.id} />
                          <input type="hidden" name="is_active" value={active ? '1' : '0'} />
                          <button
                            className="text-brand-800 hover:text-brand-900"
                            type="submit"
                            title={active ? 'Turn off' : 'Turn on'}
                            aria-label={active ? `Make ${row.title} inactive` : `Make ${row.title} active`}
                          >
                            <Power className="h-4 w-4" />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <Pager page={page} pages={pages} hrefFor={(next) => listHref(status, next)} />
    </div>
  );
}
