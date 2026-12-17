'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';

export function RemovalRequestForm() {
  const [requesterName, setRequesterName] = useState('');
  const [requesterEmail, setRequesterEmail] = useState('');
  const [relationship, setRelationship] = useState<
    'copyright_owner' | 'authorized_agent' | 'featured_individual' | 'brand_representative'
  >('copyright_owner');
  const [targetUrls, setTargetUrls] = useState('');
  const [targetAccount, setTargetAccount] = useState('');
  const [reason, setReason] = useState('');
  const [goodFaithDeclaration, setGoodFaithDeclaration] = useState(false);
  const [accuracyDeclaration, setAccuracyDeclaration] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    blockedUrlsCount: number;
    blockedAccountsCount: number;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/removal-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requesterName,
          requesterEmail,
          relationship,
          targetUrls,
          targetAccount,
          reason,
          goodFaithDeclaration,
          accuracyDeclaration,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        referenceId?: string;
        blockedUrlsCount?: number;
        blockedAccountsCount?: number;
      };

      if (!data.ok) {
        setError(data.message || 'Unable to process removal request.');
      } else {
        setConfirmation({
          referenceId: data.referenceId || 'RM-CONFIRMED',
          blockedUrlsCount: data.blockedUrlsCount || 0,
          blockedAccountsCount: data.blockedAccountsCount || 0,
        });
      }
    } catch {
      setError('Network error while submitting removal request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div role="status" className="surface-card-pink rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#e1306c]" />
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950 dark:text-white">
              Blocklist updated ({confirmation.referenceId})
            </h2>
            <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              Your removal request has been applied immediately. Blocked{' '}
              <strong className="tabular-nums">{confirmation.blockedUrlsCount}</strong>{' '}
              URL(s) and{' '}
              <strong className="tabular-nums">{confirmation.blockedAccountsCount}</strong>{' '}
              account handle(s) permanently from Savesify lookups.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setTargetUrls('');
                setTargetAccount('');
                setReason('');
              }}
              className="text-sm font-semibold text-[#e1306c] underline underline-offset-4"
            >
              Submit another removal notice
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card space-y-5 rounded-2xl p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="rm-name"
            className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Full legal name or organization
          </label>
          <input
            id="rm-name"
            type="text"
            required
            minLength={2}
            value={requesterName}
            onChange={(e) => setRequesterName(e.target.value)}
            className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="rm-email"
            className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Contact email
          </label>
          <input
            id="rm-email"
            type="email"
            required
            value={requesterEmail}
            onChange={(e) => setRequesterEmail(e.target.value)}
            className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="rm-role"
            className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Relationship to content
          </label>
          <select
            id="rm-role"
            value={relationship}
            onChange={(e) => setRelationship(e.target.value as typeof relationship)}
            className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
          >
            <option value="copyright_owner">Copyright owner / creator</option>
            <option value="authorized_agent">Authorized legal agent</option>
            <option value="featured_individual">Individual depicted in media</option>
            <option value="brand_representative">Brand or trademark owner</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="rm-account"
            className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Instagram username to block (optional)
          </label>
          <input
            id="rm-account"
            type="text"
            placeholder="e.g. @yourhandle"
            value={targetAccount}
            onChange={(e) => setTargetAccount(e.target.value)}
            className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="rm-urls"
          className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
        >
          Specific Instagram URLs to block (one per line)
        </label>
        <textarea
          id="rm-urls"
          rows={3}
          placeholder="https://www.instagram.com/p/..."
          value={targetUrls}
          onChange={(e) => setTargetUrls(e.target.value)}
          className="w-full rounded-xl border border-neutral-300 bg-white p-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="rm-reason"
          className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
        >
          Description of copyrighted work or reason for removal
        </label>
        <textarea
          id="rm-reason"
          required
          minLength={10}
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full rounded-xl border border-neutral-300 bg-white p-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
        />
      </div>

      <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm dark:border-neutral-800 dark:bg-[#080808]">
        <label className="flex cursor-pointer items-start gap-2.5 text-neutral-700 dark:text-neutral-300">
          <input
            type="checkbox"
            required
            checked={goodFaithDeclaration}
            onChange={(e) => setGoodFaithDeclaration(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-neutral-300 accent-[#e1306c]"
          />
          <span>
            I have a good faith belief that blocking these URLs or accounts is authorized
            by the copyright owner, its agent, or applicable law.
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 text-neutral-700 dark:text-neutral-300">
          <input
            type="checkbox"
            required
            checked={accuracyDeclaration}
            onChange={(e) => setAccuracyDeclaration(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-neutral-300 accent-[#e1306c]"
          />
          <span>
            I state under penalty of perjury that the information in this notice is
            accurate and that I am the rightsholder or authorized to act on their behalf.
          </span>
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-[#e1306c]/50 bg-[#e1306c]/8 p-3 text-sm text-neutral-950 dark:text-white"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#e1306c]" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#e1306c] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(225,48,108,0.6)] transition-colors hover:bg-[#c8235b] disabled:opacity-70"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{submitting ? 'Applying blocklist...' : 'Submit Removal Request'}</span>
      </button>
    </form>
  );
}
