'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  PHONE_COUNTRIES,
  cleanDigits,
  countryByDial,
  countryByIso,
  formatNational,
  guessIsoFromBrowser,
  type PhoneCountry,
} from '@/components/forms/phoneData';

function CountryFlag({ iso, className = '' }: { iso: string; className?: string }) {
  const code = iso.toLowerCase();
  return (
    <span
      className={`inline-flex w-6 h-4 shrink-0 overflow-hidden rounded-sm border border-slate-200/80 bg-slate-100 ${className}`}
      aria-hidden="true"
    >
      <img
        src={`https://flagcdn.com/w40/${code}.png`}
        srcSet={`https://flagcdn.com/w80/${code}.png 2x`}
        width={24}
        height={16}
        alt=""
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

interface PhoneFieldProps {
  /** Dial code held by the parent form, e.g. "+61". */
  dial: string;
  onDialChange: (dial: string) => void;
  /** National number as shown in the box, e.g. "412 345 678". */
  value: string;
  onValueChange: (value: string) => void;
  id: string;
  required?: boolean;
  selectClassName?: string;
  inputClassName?: string;
  /** Guess the country from the visitor's location. Default true. */
  autoDetect?: boolean;
  /** Show ISO code before dial (e.g. AU +61), like homepage / preview forms. */
  showIsoCode?: boolean;
}

/**
 * Phone input with a country picker. The country is guessed from the visitor's location
 * (hosting headers via /api/geo, then browser time zone) and can always be changed.
 * The box formats the number to the pattern of the chosen country.
 */
export default function PhoneField({
  dial,
  onDialChange,
  value,
  onValueChange,
  id,
  required,
  selectClassName = '',
  inputClassName = '',
  autoDetect = true,
  showIsoCode = false,
}: PhoneFieldProps) {
  const [iso, setIso] = useState(() => countryByDial(dial).iso);
  const touched = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const country = useMemo(() => countryByIso(iso), [iso]);

  // Keep in step if the parent changes the dial code (for example after a reset).
  useEffect(() => {
    if (countryByIso(iso).dial !== dial) setIso(countryByDial(dial).iso);
  }, [dial, iso]);

  // Detect the visitor's country once.
  useEffect(() => {
    if (!autoDetect) return;
    let cancelled = false;
    const apply = (code: string | null) => {
      if (cancelled || touched.current || !code) return;
      const c = PHONE_COUNTRIES.find((x) => x.iso === code);
      if (!c) return;
      setIso(c.iso);
      onDialChange(c.dial);
    };
    fetch('/api/geo', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => apply(d?.country || guessIsoFromBrowser()))
      .catch(() => apply(guessIsoFromBrowser()));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoDetect]);

  const digits = value.replace(/\D/g, '');
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.setCustomValidity(
      digits.length > 0 && digits.length < country.min
        ? `Enter a valid ${country.name} number, for example ${country.example}.`
        : '',
    );
  }, [digits, country]);

  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  const pickCountry = (c: PhoneCountry) => {
    touched.current = true;
    setIso(c.iso);
    onDialChange(c.dial);
    onValueChange(formatNational(cleanDigits(value, c), c));
    setPickerOpen(false);
  };

  useEffect(() => {
    if (!pickerOpen) return;
    const onPointer = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) setPickerOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [pickerOpen]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange(formatNational(cleanDigits(e.target.value, country), country));
  };

  return (
    <div className="flex gap-2">
      <div ref={pickerRef} className="relative shrink-0">
        <button
          type="button"
          aria-label={`Country code, ${country.name} ${country.dial}`}
          aria-expanded={pickerOpen}
          aria-haspopup="listbox"
          onClick={() => setPickerOpen((o) => !o)}
          className={`inline-flex items-center gap-2 pr-8 cursor-pointer relative ${selectClassName}`}
        >
          <CountryFlag iso={country.iso} />
          <span className="text-sm font-semibold text-slate-900 tabular-nums whitespace-nowrap">
            {showIsoCode ? `${country.iso} ${country.dial}` : country.dial}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-transform motion-reduce:transition-none ${pickerOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {pickerOpen && (
          <ul
            role="listbox"
            aria-label="Country code"
            className="absolute left-0 top-full z-50 mt-1 max-h-56 w-64 overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-xl"
          >
            {PHONE_COUNTRIES.map((c) => {
              const selected = c.iso === iso;
              return (
                <li key={c.iso} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => pickCountry(c)}
                    className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors motion-reduce:transition-none ${
                      selected ? 'bg-brand-50 text-brand-900 font-semibold' : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <CountryFlag iso={c.iso} />
                    <span className="min-w-0 flex-1 truncate">{c.name}</span>
                    <span className="shrink-0 text-slate-600 tabular-nums font-medium">{c.dial}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <input
        ref={inputRef}
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        required={required}
        value={value}
        onChange={handleInput}
        placeholder={country.example}
        className={`min-w-0 ${inputClassName}`}
      />
    </div>
  );
}
