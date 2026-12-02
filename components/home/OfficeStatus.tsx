'use client';

import React, { useEffect, useState } from 'react';
import { officeStatus } from '@/lib/officeStatus';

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
