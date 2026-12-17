'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useLocale } from '@/components/LocaleProvider';
import { publicConfig } from '@/lib/config';
import { localizePath } from '@/lib/i18n';

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'savesify-cmp-consent-v2';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __tcfapi?: (...args: unknown[]) => void;
  }
}

function pushConsentModeUpdate(prefs: ConsentPreferences) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  window.gtag = gtag;

  gtag('consent', 'update', {
    ad_storage: prefs.advertising ? 'granted' : 'denied',
    ad_user_data: prefs.advertising ? 'granted' : 'denied',
    ad_personalization: prefs.advertising ? 'granted' : 'denied',
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
  });

  window.dispatchEvent(new CustomEvent('savesify:consent-updated', { detail: prefs }));
}

export function readStoredConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.analytics === 'boolean' && typeof parsed.advertising === 'boolean') {
      return {
        essential: true,
        analytics: parsed.analytics,
        advertising: parsed.advertising,
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }
  } catch {
    return null;
  }
  return null;
}

function subscribeConsentStore(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('savesify:consent-updated', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('savesify:consent-updated', callback);
    window.removeEventListener('storage', callback);
  };
}

function getClientConsentRaw(): string {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) || 'none';
  } catch {
    return 'none';
  }
}

function getServerConsentRaw(): string {
  return 'ssr';
}

export function ConsentBanner() {
  const { locale } = useLocale();
  const storedRaw = useSyncExternalStore(
    subscribeConsentStore,
    getClientConsentRaw,
    getServerConsentRaw
  );

  const [manualOpen, setManualOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    if (!publicConfig.enableCmp) return;

    window.dataLayer = window.dataLayer || [];
    const gtag =
      window.gtag ||
      function (...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    window.gtag = gtag;

    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
      region: [
        'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
        'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL',
        'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH',
      ],
    });

    const existing = readStoredConsent();
    if (existing) {
      pushConsentModeUpdate(existing);
    }

    const onOpen = () => {
      const latest = readStoredConsent();
      if (latest) {
        setAnalytics(latest.analytics);
        setAdvertising(latest.advertising);
      }
      setShowDetails(true);
      setManualOpen(true);
    };

    window.addEventListener('savesify:open-consent', onOpen);
    return () => window.removeEventListener('savesify:open-consent', onOpen);
  }, []);

  const needsInitialConsent = storedRaw === 'none';
  const visible = publicConfig.enableCmp && (needsInitialConsent || manualOpen);

  if (!visible) {
    return null;
  }

  const saveAndClose = (nextAnalytics: boolean, nextAdvertising: boolean) => {
    const prefs: ConsentPreferences = {
      essential: true,
      analytics: nextAnalytics,
      advertising: nextAdvertising,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage failures
    }
    pushConsentModeUpdate(prefs);
    setManualOpen(false);
    setShowDetails(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Privacy and cookie consent"
      className="glass-surface fixed right-3 bottom-3 left-3 z-50 mx-auto max-w-2xl rounded-2xl p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-[#e1306c]"
          aria-hidden="true"
        />
        <div className="flex-1 space-y-2">
          <h2 className="text-sm font-bold text-neutral-950 dark:text-white">
            Your privacy choices (Consent Mode v2 · IAB TCF)
          </h2>
          <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
            Savesify loads zero non-essential cookies or analytics scripts before your
            consent in the EEA, UK, and Switzerland. Essential storage is used only for
            your theme preference and this consent record.{' '}
            <Link
              href={localizePath('/cookie-policy', locale)}
              className="font-medium underline underline-offset-2 hover:text-[#e1306c]"
            >
              Read Cookie Policy
            </Link>
            .
          </p>

          {showDetails && (
            <div className="space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-xs dark:border-neutral-800 dark:bg-[#080808]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-neutral-950 dark:text-white">
                    Strictly necessary
                  </p>
                  <p className="text-neutral-500 dark:text-neutral-400">
                    Theme selection &amp; consent choice
                  </p>
                </div>
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  Always active
                </span>
              </div>

              <label className="flex cursor-pointer items-center justify-between pt-1">
                <div>
                  <span className="font-semibold text-neutral-950 dark:text-white">
                    Privacy-friendly performance metrics
                  </span>
                  <p className="text-neutral-500 dark:text-neutral-400">
                    Anonymous Core Web Vitals (LCP, INP, CLS)
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 rounded border-neutral-300 accent-[#e1306c]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between pt-1">
                <div>
                  <span className="font-semibold text-neutral-950 dark:text-white">
                    Advertising (disabled by default)
                  </span>
                  <p className="text-neutral-500 dark:text-neutral-400">
                    IAB TCF / Google Consent Mode ad preferences
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="h-4 w-4 rounded border-neutral-300 accent-[#e1306c]"
                />
              </label>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => saveAndClose(false, false)}
              className="min-h-[38px] rounded-xl border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-900 transition-colors hover:border-[#e1306c] dark:border-neutral-700 dark:bg-[#141414] dark:text-neutral-100 dark:hover:border-[#e1306c]"
            >
              Reject non-essential
            </button>
            <button
              type="button"
              onClick={() =>
                showDetails ? saveAndClose(analytics, advertising) : setShowDetails(true)
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-900 transition-colors hover:border-[#e1306c] dark:border-neutral-700 dark:bg-[#141414] dark:text-neutral-100 dark:hover:border-[#e1306c]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showDetails ? 'Save choices' : 'Manage'}</span>
            </button>
            <button
              type="button"
              onClick={() => saveAndClose(true, true)}
              className="min-h-[38px] rounded-xl bg-[#e1306c] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#c8235b]"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
