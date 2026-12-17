'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<'general' | 'bug' | 'privacy' | 'press'>('general');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessRef(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        message?: string;
      };
      if (!data.ok) {
        setError(data.message || 'Unable to submit message.');
      } else {
        setSuccessRef(data.referenceId || 'RECEIVED');
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setError('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successRef) {
    return (
      <div role="status" className="surface-card-pink rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#e1306c]" />
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950 dark:text-white">
              Message received ({successRef})
            </h2>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Thank you for contacting Savesify. We review all support and privacy inquiries
              within two business days.
            </p>
            <button
              type="button"
              onClick={() => setSuccessRef(null)}
              className="text-sm font-semibold text-[#e1306c] underline underline-offset-4"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card space-y-4 rounded-2xl p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-topic"
          className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value as typeof topic)}
          className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
        >
          <option value="general">General question</option>
          <option value="bug">Report a broken link or issue</option>
          <option value="privacy">Privacy / data request</option>
          <option value="press">Editorial &amp; press inquiry</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-neutral-300 bg-white p-3.5 text-sm text-neutral-950 focus:border-[#e1306c] focus:outline-none dark:border-neutral-700 dark:bg-[#080808] dark:text-white"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-semibold text-[#e1306c]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#e1306c] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(225,48,108,0.6)] transition-colors hover:bg-[#c8235b] disabled:opacity-70"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
      </button>
    </form>
  );
}
