'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { focusRing } from '@/components/ui/brand';
import { googleMapsEmbedSrc } from '@/lib/site/googleMapsEmbed';

type Props = {
  name: string;
  query: string;
  mapClassName?: string;
  placeholderClassName?: string;
};

export default function OfficeMapReveal({
  name,
  query,
  mapClassName = 'w-full h-full border-0',
  placeholderClassName = 'h-56 bg-slate-100 flex items-center justify-center',
}: Props) {
  const [show, setShow] = useState(false);

  if (!show) {
    return (
      <div className={placeholderClassName}>
        <button
          type="button"
          onClick={() => setShow(true)}
          className={`inline-flex items-center gap-2 min-h-12 px-5 rounded-xl bg-white border border-slate-300 text-sm font-bold text-brand-900 hover:border-brand-700 hover:bg-brand-50 ${focusRing}`}
        >
          <MapPin className="w-4 h-4" aria-hidden="true" />
          View map
          <span className="sr-only"> for {name}</span>
        </button>
      </div>
    );
  }

  return (
    <iframe
      title={`Map of the ${name}`}
      src={googleMapsEmbedSrc(query)}
      className={mapClassName}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}