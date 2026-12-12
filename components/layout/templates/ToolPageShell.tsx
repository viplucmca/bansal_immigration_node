import type React from 'react';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/common/Breadcrumbs';

/** T2 — tool / calculator pages: crumbs + full-width hero slot + sections */
export default function ToolPageShell({
  crumbs,
  hero,
  children,
}: {
  crumbs: BreadcrumbItem[];
  hero: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="home-preview bg-white text-[#33445c]">
      <div className="cp-crumbs bg-[#f3f4f6] border-b border-[#d9e3f0]">
        <Breadcrumbs items={crumbs} className="hp-wrap" />
      </div>
      {hero}
      {children}
    </div>
  );
}