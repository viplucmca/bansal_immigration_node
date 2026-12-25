'use client';

import { useEffect, useMemo, useState } from 'react';

type Query = { v: string; exp: string; sig: string };

function queryString(query: Query) {
  return new URLSearchParams(query).toString();
}

export function CancelAppointmentForm({ appointmentId, query }: { appointmentId: number; query: Query }) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');
    const response = await fetch('/api/appointments/action/cancel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: appointmentId, reason, ...query }),
    });
    const data = await response.json().catch(() => ({}));
    setSaving(false);
    if (!response.ok || !data.ok) {
      setError(data.message || 'Unable to cancel this appointment.');
      return;
    }
    setDone(data.message || 'Your appointment has been cancelled.');
  }

  if (done) return <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">{done}</div>;

  return (
    <form onSubmit={onSubmit}>
      <div className="mb-4 rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-sky-900">
        Please tell us why you need to cancel. After you submit, this time slot will be released for other bookings.
      </div>
      {error ? <div className="mb-3 text-sm text-red-700">{error}</div> : null}
      <label className="mb-2 block text-sm font-bold text-slate-600" htmlFor="cancellation_reason">
        Cancellation reason
      </label>
      <textarea
        id="cancellation_reason"
        className="mb-4 w-full rounded-md border border-slate-300 p-3 text-sm"
        rows={4}
        required
        minLength={3}
        maxLength={255}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
      />
      <button
        className="rounded-md border-2 border-red-500 px-4 py-3 text-sm font-bold text-red-500"
        type="submit"
        disabled={saving}
      >
        {saving ? 'Cancelling...' : 'Cancel appointment'}
      </button>
    </form>
  );
}

export function ConfirmAppointmentForm({ appointmentId, query }: { appointmentId: number; query: Query }) {
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');
    const response = await fetch('/api/appointments/action/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: appointmentId, ...query }),
    });
    const data = await response.json().catch(() => ({}));
    setSaving(false);
    if (!response.ok || !data.ok) {
      setError(data.message || 'Unable to confirm this appointment.');
      return;
    }
    setDone(data.message || 'Thank you. Your appointment is now confirmed.');
  }

  if (done) return <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">{done}</div>;

  return (
    <form onSubmit={onSubmit}>
      <div className="mb-4 rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-sky-900">
        Please confirm that you will attend this appointment.
      </div>
      {error ? <div className="mb-3 text-sm text-red-700">{error}</div> : null}
      <button className="rounded-md bg-green-600 px-4 py-3 text-sm font-bold text-white" type="submit" disabled={saving}>
        {saving ? 'Confirming...' : 'Confirm booking'}
      </button>
    </form>
  );
}

export function RescheduleAppointmentForm({ appointmentId, query }: { appointmentId: number; query: Query }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [slots, setSlots] = useState<Array<{ time: string; display: string }>>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [message, setMessage] = useState('Select a date to see open slots.');
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [saving, setSaving] = useState(false);

  const minDate = useMemo(() => {
    const next = new Date();
    next.setDate(next.getDate() + 1);
    return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
  }, []);

  useEffect(() => {
    const start = minDate;
    const endDate = new Date(`${minDate}T12:00:00`);
    endDate.setDate(endDate.getDate() + 60);
    const end = `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${String(endDate.getDate()).padStart(2, '0')}`;
    fetch(`/api/appointments/action/availability?id=${appointmentId}&start_date=${start}&end_date=${end}&${queryString(query)}`)
      .then((response) => response.json())
      .then((data) => setBlocked(Array.isArray(data.blocked_dates) ? data.blocked_dates : []))
      .catch(() => undefined);
  }, [appointmentId, minDate, query.v, query.exp, query.sig]);

  async function loadSlots(nextDate: string) {
    setTime('');
    setSlots([]);
    if (!nextDate) {
      setMessage('Select a date to see open slots.');
      return;
    }
    const weekday = new Date(`${nextDate}T12:00:00`).getDay();
    if (weekday === 0 || weekday === 5 || weekday === 6 || blocked.includes(nextDate)) {
      setMessage('This date is not available. Please choose another day.');
      return;
    }
    setMessage('Loading open slots...');
    const response = await fetch(
      `/api/appointments/action/slots?id=${appointmentId}&date=${nextDate}&${queryString(query)}`
    );
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) {
      setMessage(data.message || 'Unable to load open slots.');
      return;
    }
    const nextSlots = Array.isArray(data.slots) ? data.slots : [];
    setSlots(nextSlots);
    setMessage(nextSlots.length ? '' : 'No open slots on this date. Please choose another day.');
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');
    const response = await fetch('/api/appointments/action/reschedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: appointmentId, date, time, ...query }),
    });
    const data = await response.json().catch(() => ({}));
    setSaving(false);
    if (!response.ok || !data.ok) {
      setError(data.message || 'Unable to reschedule this appointment.');
      return;
    }
    setDone(data.message || 'Your appointment has been rescheduled.');
  }

  if (done) return <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">{done}</div>;

  return (
    <form onSubmit={onSubmit}>
      <div className="mb-4 rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-sky-900">
        Choose a new date and an open time slot. Meeting type cannot be changed here.
      </div>
      {error ? <div className="mb-3 text-sm text-red-700">{error}</div> : null}
      <label className="mb-2 block text-sm font-bold text-slate-600" htmlFor="appointment_date">
        New date
      </label>
      <input
        id="appointment_date"
        type="date"
        min={minDate}
        className="mb-4 w-full rounded-md border border-slate-300 p-3 text-sm"
        value={date}
        onChange={(event) => {
          const nextDate = event.target.value;
          setDate(nextDate);
          void loadSlots(nextDate);
        }}
        required
      />
      <p className="mb-2 text-sm font-bold text-slate-600">Open slots</p>
      <div className="mb-4 space-y-2">
        {message ? <p className="text-sm text-slate-600">{message}</p> : null}
        {slots.map((slot) => (
          <button
            key={slot.time}
            type="button"
            className={`block w-full rounded-md border px-3 py-2 text-left text-sm ${
              time === slot.time ? 'border-green-600 bg-green-50' : 'border-slate-300 bg-white'
            }`}
            onClick={() => setTime(slot.time)}
          >
            {slot.display}
          </button>
        ))}
      </div>
      <button
        className="rounded-md bg-[#1c2a3a] px-4 py-3 text-sm font-bold text-white disabled:opacity-50"
        type="submit"
        disabled={saving || !date || !time}
      >
        {saving ? 'Saving...' : 'Reschedule'}
      </button>
    </form>
  );
}
