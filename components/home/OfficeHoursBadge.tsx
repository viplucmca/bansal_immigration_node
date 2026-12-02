import { officeStatus } from '@/lib/officeStatus';

/** Server-rendered office hours badge (same look as OfficeStatus). */
export default function OfficeHoursBadge({ timeZone }: { timeZone: string }) {
  const text = officeStatus(timeZone);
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