'use client';

import React, { useState } from 'react';
import { countryByIso } from '@/components/forms/phoneData';

/**
 * Rectangular country flag (flagcdn) with emoji fallback when the image cannot load.
 * Plain emoji alone often renders as "AU" letters on Windows with Inter as the page font.
 */
export default function CountryFlag({ iso, className = '' }: { iso: string; className?: string }) {
  const country = countryByIso(iso);
  const code = iso.toLowerCase();
  const [useEmoji, setUseEmoji] = useState(false);

  if (useEmoji) {
    return (
      <span
        className={`phone-flag-emoji inline-flex shrink-0 items-center justify-center leading-none ${className}`}
        aria-hidden="true"
      >
        {country.flag}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex h-4 w-6 shrink-0 overflow-hidden rounded-sm border border-slate-200/80 bg-slate-100 ${className}`}
      aria-hidden="true"
    >
      <img
        src={`/img/flags/${code}.png`}
        width={24}
        height={16}
        alt=""
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
        onError={() => setUseEmoji(true)}
      />
    </span>
  );
}