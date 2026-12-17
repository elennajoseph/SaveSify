import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-4 py-20 sm:px-6">
      <p className="font-mono text-sm font-semibold text-[#e1306c] tabular-nums">
        404 · Page not found
      </p>
      <h1 className="mt-3 font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
        We could not find that page
      </h1>
      <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
        The link you followed may have moved or does not exist. Return to the Savesify
        home tool or browse our device guides below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#e1306c] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(225,48,108,0.6)] transition-colors hover:bg-[#c8235b]"
        >
          Back to Home Tool
        </Link>
        <Link
          href="/how-to"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:border-[#e1306c] dark:border-neutral-700 dark:bg-[#141414] dark:text-white dark:hover:border-[#e1306c]"
        >
          View How-To Guides
        </Link>
      </div>
    </div>
  );
}
