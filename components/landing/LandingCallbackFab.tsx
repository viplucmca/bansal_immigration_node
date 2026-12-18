'use client';

import { Phone } from 'lucide-react';
import { CONTACT } from '@/lib/nav';

export default function LandingCallbackFab() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={CONTACT.phoneHref}
        className="bg-sg-light-blue hover:bg-sg-navy text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center min-w-[56px] min-h-[56px]"
        aria-label={`Call us at ${CONTACT.phone}`}
        data-analytics-event="phone_click"
        data-analytics-location="landing_fab"
      >
        <Phone className="h-6 w-6" aria-hidden />
      </a>
    </div>
  );
}