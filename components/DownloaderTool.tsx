'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardPaste,
  Download,
  ExternalLink,
  Info,
  Loader2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLocale } from '@/components/LocaleProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ToolIcon3D } from '@/components/ToolIcon3D';
import { publicConfig } from '@/lib/config';
import { TOOL_TABS } from '@/lib/content';
import { localizePath } from '@/lib/i18n';
import type { MediaPreviewResult } from '@/lib/providers/media-provider';
import type { MediaToolKind } from '@/lib/url-validator';

interface ApiResolveSuccess {
  ok: true;
  cached?: boolean;
  data: MediaPreviewResult;
}

interface ApiResolveError {
  ok: false;
  code: string;
  message: string;
}

export function DownloaderTool({
  initialKind = 'video',
  placeholder,
  navigateTabs = false,
}: {
  initialKind?: MediaToolKind;
  placeholder?: string;
  navigateTabs?: boolean;
}) {
  const { locale, dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const [activeKind, setActiveKind] = useState<MediaToolKind>(initialKind);
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MediaPreviewResult | null>(null);
  const [isCachedResult, setIsCachedResult] = useState(false);
  const [errorState, setErrorState] = useState<{ code: string; message: string } | null>(
    null
  );
  const [confirmedRights, setConfirmedRights] = useState(false);
  const [rightsWarning, setRightsWarning] = useState(false);
  const [turnstilePlaceholderChecked, setTurnstilePlaceholderChecked] = useState(true);

  const activeTab = TOOL_TABS.find((t) => t.kind === activeKind) || TOOL_TABS[0];

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrlInput(text.trim());
        setErrorState(null);
      }
    } catch {
      // Clipboard API requires browser permission; input stays focused for Ctrl+V
    }
  };

  const submitUrl = async (candidateUrl: string, kindOverride?: MediaToolKind) => {
    const trimmed = candidateUrl.trim();
    if (!trimmed) {
      setErrorState({
        code: 'invalid_url',
        message: dict.tool.emptyInputError,
      });
      setResult(null);
      return;
    }

    setLoading(true);
    setErrorState(null);
    setResult(null);
    setConfirmedRights(false);
    setRightsWarning(false);

    try {
      const response = await fetch('/api/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: trimmed,
          preferredKind: kindOverride || activeKind,
          turnstileToken: turnstilePlaceholderChecked ? 'placeholder-ok' : '',
        }),
      });

      const payload = (await response.json()) as ApiResolveSuccess | ApiResolveError;
      if (!payload.ok) {
        setErrorState({ code: payload.code, message: payload.message });
      } else {
        setResult(payload.data);
        setIsCachedResult(Boolean(payload.cached));
      }
    } catch {
      setErrorState({
        code: 'network_error',
        message: dict.tool.networkError,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitUrl(urlInput);
  };

  const handleDownloadClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    downloadUrl: string
  ) => {
    if (!confirmedRights) {
      e.preventDefault();
      setRightsWarning(true);
      return;
    }
    setRightsWarning(false);
    void downloadUrl;
  };

  return (
    <section
      id="tool-workspace"
      aria-label={dict.tool.workspaceLabel}
      className="glass-surface relative rounded-3xl p-4 sm:p-6"
    >
      {/* Workspace controls bar: Demo status + Language switcher + Theme toggle */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#e1306c]" aria-hidden="true" />
          <span className="font-semibold text-neutral-950 dark:text-white">
            {dict.tool.modeTitle}
          </span>
          <span aria-hidden="true">·</span>
          <span>{dict.tool.modeSubtitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <LanguageSwitcher compact />
          <ThemeToggle compact />
        </div>
      </div>

      {/* Format Tabs with Sculpted Black & Pink 3D Icons */}
      <div
        role="tablist"
        aria-label="Instagram media formats"
        className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
      >
        {TOOL_TABS.map((tab, index) => {
          const isActive = activeKind === tab.kind;
          const localizedLabel = dict.tool.tabs[tab.kind] || tab.label;

          const cardInner = (
            <>
              {isActive && !shouldReduceMotion && (
                <motion.span
                  layoutId="active-tool-tab-glow"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#e1306c] bg-[#e1306c]/8 dark:bg-[#e1306c]/14"
                />
              )}
              <ToolIcon3D
                kind={tab.kind}
                size={36}
                active={isActive}
                priority={index < 2}
              />
              <span className="relative z-10 truncate">{localizedLabel}</span>
            </>
          );

          const sharedClasses = `group relative flex min-h-[56px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-start text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
            isActive
              ? 'border-[#e1306c] bg-[#e1306c]/8 text-neutral-950 shadow-[0_8px_20px_-8px_rgba(225,48,108,0.45)] dark:bg-[#e1306c]/16 dark:text-white'
              : 'border-neutral-200 bg-white text-neutral-700 hover:border-[#e1306c]/60 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:border-[#e1306c]/60 dark:hover:bg-[#161616]'
          }`;

          if (navigateTabs) {
            return (
              <Link
                key={tab.kind}
                href={localizePath(tab.href, locale)}
                className={sharedClasses}
              >
                {cardInner}
              </Link>
            );
          }

          return (
            <button
              key={tab.kind}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveKind(tab.kind);
                setErrorState(null);
              }}
              className={sharedClasses}
            >
              {cardInner}
            </button>
          );
        })}
      </div>

      {/* Paste Box Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <label htmlFor="instagram-url-input" className="sr-only">
          Public Instagram link
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <input
              id="instagram-url-input"
              type="url"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (errorState) setErrorState(null);
              }}
              placeholder={placeholder || dict.tool.placeholder}
              className="h-13 w-full rounded-2xl border border-neutral-300 bg-white pe-24 ps-4 text-sm text-neutral-950 transition-colors placeholder:text-neutral-400 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#e1306c]"
            />
            <button
              type="button"
              onClick={handlePasteClipboard}
              className="absolute top-2 end-2 inline-flex h-9 items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-100 px-3 text-xs font-semibold text-neutral-800 whitespace-nowrap shrink-0 transition-colors hover:border-[#e1306c] hover:text-[#e1306c] dark:border-neutral-800 dark:bg-[#161616] dark:text-neutral-200 dark:hover:border-[#e1306c]"
            >
              <ClipboardPaste className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.tool.pasteButton}</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-13 min-w-[180px] items-center justify-center gap-2 rounded-2xl bg-[#e1306c] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_26px_-8px_rgba(225,48,108,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#c8235b] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{dict.tool.loadingLabel}</span>
              </>
            ) : (
              <>
                <span>{dict.tool.submitButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        {/* Sample quick-test actions + Turnstile indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-neutral-600 dark:text-neutral-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>{dict.tool.trySamplesLabel}</span>
            <button
              type="button"
              onClick={() => {
                setUrlInput(activeTab.sampleUrl);
                void submitUrl(activeTab.sampleUrl, activeKind);
              }}
              className="font-semibold text-[#e1306c] underline underline-offset-4 hover:text-[#c8235b] dark:hover:text-[#ff5c93]"
            >
              {dict.tool.publicSamplePrefix} {dict.tool.tabs[activeKind]}
            </button>
            <button
              type="button"
              onClick={() => {
                const priv = 'https://www.instagram.com/p/PRIVATE_DEMO/';
                setUrlInput(priv);
                void submitUrl(priv);
              }}
              className="font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              {dict.tool.privateSampleLabel}
            </button>
            <button
              type="button"
              onClick={() => {
                const removed = 'https://www.instagram.com/p/REMOVED_DEMO/';
                setUrlInput(removed);
                void submitUrl(removed);
              }}
              className="font-medium text-neutral-700 underline underline-offset-4 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              {dict.tool.removedSampleLabel}
            </button>
          </div>

          {publicConfig.turnstileSiteKey ? (
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={turnstilePlaceholderChecked}
                onChange={(e) => setTurnstilePlaceholderChecked(e.target.checked)}
                className="h-4 w-4 rounded border-neutral-300 accent-[#e1306c]"
              />
              <span>{dict.tool.turnstileReady}</span>
            </label>
          ) : (
            <span>{dict.tool.turnstilePlaceholder}</span>
          )}
        </div>
      </form>

      {/* Refusal / Error State */}
      <AnimatePresence mode="wait">
        {errorState && (
          <motion.div
            key="error-panel"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            role="alert"
            className="mt-5 rounded-2xl border border-[#e1306c]/50 bg-[#e1306c]/8 p-4 text-sm text-neutral-950 dark:border-[#e1306c]/60 dark:bg-[#e1306c]/14 dark:text-white"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-[#e1306c]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold">
                  {dict.tool.declinedTitle} ({errorState.code.replace(/_/g, ' ')})
                </p>
                <p className="leading-relaxed text-neutral-700 dark:text-neutral-200">
                  {errorState.message}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Result Preview Card */}
        {result && (
          <motion.div
            key={`result-panel-${result.mediaType}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="surface-card mt-6 rounded-2xl p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-200 pb-4 dark:border-neutral-800">
              <div className="flex items-center gap-3.5">
                <ToolIcon3D kind={result.mediaType} size={46} active />
                <div>
                  <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {result.isDemoData
                      ? dict.tool.demoPreviewLabel
                      : dict.tool.publicPreviewLabel}{' '}
                    · {result.creatorLabel}
                    {isCachedResult ? ` · ${dict.tool.cachedLabel}` : ''}
                  </p>
                  <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                    {result.title}
                  </h3>
                </div>
              </div>
              <span className="font-mono text-xs font-medium text-[#e1306c] tabular-nums">
                {result.previewLabel}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {result.captionExcerpt}
            </p>

            {/* Mandatory responsible-use notice BEFORE download */}
            <div className="mt-5 rounded-2xl border border-[#e1306c]/30 bg-[#e1306c]/6 p-4 dark:border-[#e1306c]/40 dark:bg-[#e1306c]/10">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-neutral-900 dark:text-neutral-100">
                <input
                  type="checkbox"
                  checked={confirmedRights}
                  onChange={(e) => {
                    setConfirmedRights(e.target.checked);
                    if (e.target.checked) setRightsWarning(false);
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-neutral-400 accent-[#e1306c]"
                />
                <span>
                  <strong className="font-semibold text-neutral-950 dark:text-white">
                    {dict.tool.rightsPrefix}
                  </strong>{' '}
                  {dict.tool.rightsBody}
                </span>
              </label>
              {rightsWarning && (
                <p
                  role="status"
                  className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#e1306c]"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{dict.tool.rightsWarning}</span>
                </p>
              )}
            </div>

            {/* Available downloadable items */}
            <div className="mt-4 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
              {result.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-neutral-950 dark:text-white">
                      {item.label}
                    </p>
                    <p className="text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
                      {item.format} · {item.dimensions} · {item.approximateSize}
                    </p>
                  </div>

                  <a
                    href={item.downloadUrl}
                    download={item.filename}
                    onClick={(e) => handleDownloadClick(e, item.downloadUrl)}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                      confirmedRights
                        ? 'bg-[#e1306c] text-white shadow-[0_8px_20px_-6px_rgba(225,48,108,0.6)] hover:bg-[#c8235b]'
                        : 'border border-neutral-300 bg-neutral-100 text-neutral-800 hover:border-[#e1306c] dark:border-neutral-700 dark:bg-[#161616] dark:text-neutral-200'
                    }`}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {dict.tool.downloadPrefix} {item.format}
                    </span>
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#e1306c]" aria-hidden="true" />
                <span>
                  {dict.tool.providerLabel}: {result.providerName} · {dict.tool.zeroStoredLabel}
                </span>
              </span>
              <Link
                href={localizePath('/copyright-removal-request', locale)}
                className="inline-flex items-center gap-1 font-medium underline underline-offset-4 hover:text-[#e1306c]"
              >
                <span>{dict.tool.removalLinkLabel}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiet privacy note */}
      {!result && !errorState && (
        <p className="mt-4 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#e1306c]" aria-hidden="true" />
          <span>{dict.tool.privacyHint}</span>
        </p>
      )}
    </section>
  );
}
