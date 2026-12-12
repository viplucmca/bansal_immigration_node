import type React from 'react';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/common/Breadcrumbs';

/** T1 — crumbs + preview-themed marketing/hub page wrapper */
export default function MarketingPageShell({
  crumbs,
  children,
  className = '',
}: {
  crumbs: BreadcrumbItem[];
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`home-preview contact-preview bg-white text-[#33445c] ${className}`.trim()}>
      <div className="cp-crumbs">
        <Breadcrumbs items={crumbs} className="hp-wrap" />
      </div>
      {children}
    </div>
  );
}