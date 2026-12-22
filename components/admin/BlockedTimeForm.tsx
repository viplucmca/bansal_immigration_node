import { BLOCK_ENQUIRY_TYPES, LEGACY_BLOCK_ENQUIRY_TYPES, enquiryLabel } from '@/lib/admin/appointments';
import {
  BLOCK_TYPE_LABELS,
  BLOCK_TYPES,
  RECURRENCE_TYPE_LABELS,
  RECURRENCE_TYPES,
  blockedDateInput,
  blockedTimeInput,
  isAllDay,
  selectedCalendars,
  selectedOffices,
} from '@/lib/admin/blockedTimes';
import { secondaryButtonClass } from '@/components/admin/ui';

export type BlockedTimeFormValues = {
  id?: number;
  title?: string | null;
  description?: string | null;
  blocked_date?: unknown;
  start_time?: unknown;
  end_time?: unknown;
  is_all_day?: unknown;
  block_type?: string | null;
  blocked_locations?: unknown;
  blocked_enquiry_types?: unknown;
  recurrence_type?: string | null;
  recurrence_end_date?: unknown;
};

export function BlockedTimeForm({
  action,
  block,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  block?: BlockedTimeFormValues;
  submitLabel: string;
}) {
  const offices = selectedOffices(block?.blocked_locations);
  const calendars = selectedCalendars(block?.blocked_enquiry_types);
  const preservedCalendars = calendars.filter((item) =>
    LEGACY_BLOCK_ENQUIRY_TYPES.includes(item as (typeof LEGACY_BLOCK_ENQUIRY_TYPES)[number])
  );
  const recurrence = RECURRENCE_TYPES.includes(block?.recurrence_type as (typeof RECURRENCE_TYPES)[number])
    ? (block?.recurrence_type as (typeof RECURRENCE_TYPES)[number])
    : 'none';

  return (
    <form action={action} className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
      {block?.id ? <input type="hidden" name="id" value={block.id} /> : null}
      <label className="text-sm text-slate-700 sm:col-span-2">
        Title
        <input
          name="title"
          required
          defaultValue={block?.title || ''}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="text-sm text-slate-700">
        Date
        <input
          type="date"
          name="blocked_date"
          required
          defaultValue={blockedDateInput(block?.blocked_date)}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="text-sm text-slate-700">
        Type
        <select
          name="block_type"
          defaultValue={block?.block_type || 'unavailable'}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {BLOCK_TYPES.map((type) => (
            <option key={type} value={type}>
              {BLOCK_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm text-slate-700">
        Start
        <input
          type="time"
          name="start_time"
          defaultValue={blockedTimeInput(block?.start_time)}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="text-sm text-slate-700">
        End
        <input
          type="time"
          name="end_time"
          defaultValue={blockedTimeInput(block?.end_time)}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" name="is_all_day" value="1" defaultChecked={isAllDay(block?.is_all_day)} />
        All day
      </label>
      <label className="text-sm text-slate-700">
        Recurrence
        <select
          name="recurrence_type"
          defaultValue={recurrence}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {RECURRENCE_TYPES.map((type) => (
            <option key={type} value={type}>
              {RECURRENCE_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm text-slate-700">
        Recurrence End Date
        <input
          type="date"
          name="recurrence_end_date"
          defaultValue={blockedDateInput(block?.recurrence_end_date)}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <span className="mt-1 block text-xs text-slate-500">Needed when the block repeats.</span>
      </label>
      <fieldset className="text-sm text-slate-700">
        <legend>Office</legend>
        <p className="mt-1 text-xs text-slate-500">Leave both unticked for both offices.</p>
        <div className="mt-2 flex flex-wrap gap-4">
          {(['melbourne', 'adelaide'] as const).map((office) => (
            <label key={office} className="flex items-center gap-2 capitalize">
              <input type="checkbox" name="location" value={office} defaultChecked={offices.includes(office)} />
              {office}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="text-sm text-slate-700 sm:col-span-2">
        <legend>Calendar</legend>
        <p className="mt-1 text-xs text-slate-500">Leave all unticked for every calendar.</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {BLOCK_ENQUIRY_TYPES.map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input type="checkbox" name="enquiry_type" value={item} defaultChecked={calendars.includes(item)} />
              {enquiryLabel(item)}
            </label>
          ))}
        </div>
        {preservedCalendars.map((item) => (
          <input key={item} type="hidden" name="enquiry_type" value={item} />
        ))}
      </fieldset>
      <label className="text-sm text-slate-700 sm:col-span-2">
        Note
        <input
          name="description"
          defaultValue={block?.description || ''}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <div>
        <button className={secondaryButtonClass} type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
