'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { btnPrimaryLight, focusRing } from '@/components/ui/brand';
import { acceptAnalyticsCookies } from '@/lib/site/cookieConsentActions';

type Props = {
  className?: string;
};

export default function CookieConsentAccept({ className = '' }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      className={`${btnPrimaryLight} mt-3 w-full !min-h-9 text-xs sm:text-sm sm:!min-h-10 ${focusRing} ${className}`.trim()}
      onClick={() =>
        startTransition(async () => {
          await acceptAnalyticsCookies();
          router.refresh();
        })
      }
    >
      Accept analytics cookies
    </button>
  );
}