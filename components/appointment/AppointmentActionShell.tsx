import type { ReactNode } from 'react';

export default function AppointmentActionShell({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f4f4f4] px-4 py-10">
      <div className="mx-auto max-w-[560px] overflow-hidden rounded-lg bg-white shadow-md">
        <div className="bg-[#1c2a3a] px-6 py-6 text-center text-white">
          <h1 className="text-xl font-bold">Bansal Immigration</h1>
          <p className="mt-1 text-sm text-[#c8d4df]">{heading}</p>
        </div>
        <div className="p-6">{children}</div>
        <div className="px-4 py-4 text-center text-xs text-slate-500">Registered Migration Agents</div>
      </div>
    </main>
  );
}
