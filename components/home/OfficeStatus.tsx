'use client';

import React, { useEffect, useState } from 'react';

/** Hours: Monday to Friday, 9:30 am to 6:00 pm, in the office's own time zone. */
export function officeStatus(timeZone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-AU', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = get('weekday');
  const mins = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10);
  const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
  const opens = 9 * 60 + 30;
  const closes = 18 * 60;
  if (weekday && mins >= opens && mins < closes) {
    return { open: true, label: 'Open now' };
  }
  if (weekday && mins < opens) {
    return { open: false, label: 'Opens today at 9:30 am' };
  }
  if (day === 'Fri' || day === 'Sat' || day === 'Sun') {
    return { open: false, label: 'Opens Monday at 9:30 am' };
  }
  return { open: false, label: 'Opens tomorrow at 9:30 am' };
}

export default function OfficeStatus({ timeZone }: { timeZone: string }) {
  const [text, setText] = useState(() => officeStatus(timeZone));

  useEffect(() => {
    const compute = () => setText(officeStatus(timeZone));
    compute();
    const id = setInterval(compute, 60000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
        text.open
          ? 'border-[#1d5fa6]/25 bg-[#e3edf9] text-[#0d2a4b]'
          : 'border-[#d9e3f0] bg-[#f3f4f6] text-[#5b6b80]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${text.open ? 'bg-[#1d5fa6]' : 'bg-[#66768d]'}`}
      />
      {text.label}
    </span>
  );
}
