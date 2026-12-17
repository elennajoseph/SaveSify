'use client';

import { useSyncExternalStore } from 'react';
import { publicConfig } from '@/lib/config';
import { readStoredConsent } from '@/components/ConsentBanner';

function subscribeConsent(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('savesify:consent-updated', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('savesify:consent-updated', callback);
    window.removeEventListener('storage', callback);
  };
}

function getAdvertisingConsentSnapshot(): boolean {
  return Boolean(readStoredConsent()?.advertising);
}

function getAdvertisingConsentServerSnapshot(): boolean {
  return false;
}

export function AdSlot({
  slotId,
  variant = 'banner',
}: {
  slotId: string;
  variant?: 'banner' | 'rectangle';
}) {
  const adConsentGranted = useSyncExternalStore(
    subscribeConsent,
    getAdvertisingConsentSnapshot,
    getAdvertisingConsentServerSnapshot
  );

  if (!publicConfig.enableAds) {
    return null;
  }

  const heightClass =
    variant === 'rectangle'
      ? 'h-[250px] max-w-[336px]'
      : 'h-[100px] sm:h-[90px] max-w-[728px]';

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`surface-card mx-auto my-8 flex w-full flex-col items-center justify-center rounded-2xl px-4 ${heightClass}`}
    >
      <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
        Advertisement
      </span>
      <p className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
        {adConsentGranted
          ? `Reserved slot (${slotId})`
          : `Non-personalized slot (${slotId})`}
      </p>
    </aside>
  );
}
