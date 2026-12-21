import { AppointmentSectionNav } from '@/components/admin/AppointmentSectionNav';
import { Notice } from '@/components/admin/ui';
import {
  DEFAULT_DATE_SELECTION_MESSAGE,
  DEFAULT_PUBLIC_NOTICE,
  loadBookingPublicSettings,
} from '@/lib/appointment/bookingPublicSettings';
import { saveBookingPublicSettingsAction } from '../actions';

export const dynamic = 'force-dynamic';

export default async function BookingPublicSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const params = await searchParams;
  const settings = await loadBookingPublicSettings();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Public booking</h1>
      <p className="mt-1 max-w-2xl text-sm text-slate-600">
        Control what visitors see on{' '}
        <a href="/book-an-appointment" className="font-medium text-blue-700 hover:underline" target="_blank" rel="noreferrer">
          Book an appointment
        </a>
        : disable paid options, pause online booking (phone-only message), or block calendar dates.
      </p>
      <AppointmentSectionNav current="/admin/appointments/settings" />
      <Notice error={params.error} saved={params.saved} />

      <form action={saveBookingPublicSettingsAction} className="mt-6 max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-5">
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-slate-900">Paid appointments</legend>
          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              name="disable_paid_online"
              value="1"
              defaultChecked={settings.disablePaidOnline}
              className="mt-1"
            />
            <span>
              <strong>Disable paid appointments online</strong>
              <span className="mt-1 block text-slate-600">
                Hides Migration Advice and Overseas ($150) on the public form. Visitors can still book free
                consultations when eligible.
              </span>
            </span>
          </label>
        </fieldset>

        <fieldset className="space-y-3 border-t border-slate-100 pt-5">
          <legend className="text-sm font-semibold text-slate-900">Pause online booking</legend>
          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              name="pause_online_booking"
              value="1"
              defaultChecked={settings.pauseOnlineBooking}
              className="mt-1"
            />
            <span>
              <strong>Show phone-only message instead of times</strong>
              <span className="mt-1 block text-slate-600">
                When enabled, selected dates in the pause range (or all dates if no range) do not load time
                slots and submissions are blocked.
              </span>
            </span>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm text-slate-700">
              Pause from (optional)
              <input
                type="date"
                name="pause_from_date"
                defaultValue={settings.pauseFromDate ?? ''}
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="text-sm text-slate-700">
              Pause until (optional)
              <input
                type="date"
                name="pause_until_date"
                defaultValue={settings.pauseUntilDate ?? ''}
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <p className="text-xs text-slate-500">Leave both dates empty to pause all future dates while the checkbox is on.</p>
        </fieldset>

        <fieldset className="space-y-3 border-t border-slate-100 pt-5">
          <legend className="text-sm font-semibold text-slate-900">Block calendar dates</legend>
          <p className="text-sm text-slate-600">
            Dates in this range cannot be selected on the public calendar (in addition to blocked times and
            weekends).
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm text-slate-700">
              Block from
              <input
                type="date"
                name="block_online_from_date"
                defaultValue={settings.blockOnlineFromDate ?? ''}
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="text-sm text-slate-700">
              Block until
              <input
                type="date"
                name="block_online_until_date"
                defaultValue={settings.blockOnlineUntilDate ?? ''}
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="space-y-3 border-t border-slate-100 pt-5">
          <legend className="text-sm font-semibold text-slate-900">Messages</legend>
          <label className="block text-sm text-slate-700">
            Notice on service step (optional)
            <textarea
              name="public_notice"
              rows={3}
              defaultValue={settings.publicNotice ?? ''}
              placeholder={DEFAULT_PUBLIC_NOTICE}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm text-slate-700">
            Message when a paused date is selected (optional)
            <textarea
              name="date_selection_message"
              rows={3}
              defaultValue={settings.dateSelectionMessage ?? ''}
              placeholder={DEFAULT_DATE_SELECTION_MESSAGE}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
        </fieldset>

        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Save public booking settings
        </button>
      </form>
    </div>
  );
}