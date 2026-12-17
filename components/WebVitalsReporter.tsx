'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { readStoredConsent } from '@/components/ConsentBanner';

function reportVital(
  name: 'LCP' | 'INP' | 'CLS',
  value: number,
  path: string
) {
  const consent = readStoredConsent();
  if (!consent?.analytics) return;

  const rating =
    name === 'LCP'
      ? value <= 2500
        ? 'good'
        : value <= 4000
          ? 'needs-improvement'
          : 'poor'
      : name === 'INP'
        ? value <= 200
          ? 'good'
          : value <= 500
            ? 'needs-improvement'
            : 'poor'
        : value <= 0.1
          ? 'good'
          : value <= 0.25
            ? 'needs-improvement'
            : 'poor';

  const body = JSON.stringify({ name, value: Math.round(value * 1000) / 1000, rating, path });
  if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
    navigator.sendBeacon('/api/vitals', body);
  }
}

export function WebVitalsReporter() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    if (typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') {
      return;
    }

    let lcpValue = 0;
    let clsValue = 0;
    let maxInp = 0;

    const observers: PerformanceObserver[] = [];

    try {
      const lcpObs = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) lcpValue = last.startTime;
      });
      lcpObs.observe({ type: 'largest-contentful-paint', buffered: true });
      observers.push(lcpObs);
    } catch {
      // Browser does not support LCP observer
    }

    try {
      const clsObs = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & {
          value?: number;
          hadRecentInput?: boolean;
        })[]) {
          if (!entry.hadRecentInput && typeof entry.value === 'number') {
            clsValue += entry.value;
          }
        }
      });
      clsObs.observe({ type: 'layout-shift', buffered: true });
      observers.push(clsObs);
    } catch {
      // Browser does not support CLS observer
    }

    try {
      const inpObs = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > maxInp) {
            maxInp = entry.duration;
          }
        }
      });
      inpObs.observe({ type: 'event', buffered: true });
      observers.push(inpObs);
    } catch {
      // Browser does not support event timing
    }

    const flush = () => {
      if (lcpValue > 0) reportVital('LCP', lcpValue, pathname);
      if (clsValue >= 0) reportVital('CLS', clsValue, pathname);
      if (maxInp > 0) reportVital('INP', maxInp, pathname);
    };

    const onHidden = () => {
      if (document.visibilityState === 'hidden') {
        flush();
      }
    };
    document.addEventListener('visibilitychange', onHidden);

    return () => {
      document.removeEventListener('visibilitychange', onHidden);
      observers.forEach((o) => o.disconnect());
    };
  }, [pathname]);

  return null;
}
