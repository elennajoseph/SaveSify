import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Icon3DBadge } from '@/components/Icon3DBadge';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'How to Save Public Instagram Posts by Device | Savesify',
  description:
    'Step-by-step instructions for saving public Instagram videos, Reels, and photos you own or have permission to use on iPhone, Android, Windows, and Mac.',
  pathname: '/how-to',
});

const DEVICE_GUIDES = [
  {
    id: 'iphone',
    iconName: 'smartphone' as const,
    variant: 'pink' as const,
    title: 'iPhone & iPad (iOS / iPadOS Safari)',
    summary:
      'iOS Safari saves downloaded MP4 videos and images directly to the Apple Files app under On My iPhone → Downloads.',
    steps: [
      'Open the Instagram app and navigate to a public post, Reel, Story, or profile you own or have permission to save.',
      'Tap the Share icon (or three-dot menu) and choose Copy link.',
      'Open Safari, visit Savesify, paste the link into the input box, and tap Fetch Media Info.',
      'Read the responsible-use notice, check the confirmation box, and tap Download.',
      'When Safari prompts to confirm, tap Download, then tap the downward arrow in Safari’s address bar to open the file in Files or save it to Photos.',
    ],
  },
  {
    id: 'android',
    iconName: 'smartphone' as const,
    variant: 'black' as const,
    title: 'Android (Chrome & Firefox)',
    summary:
      'Android browsers save files straight into your internal Downloads folder, where your Gallery or Google Files app indexes them automatically.',
    steps: [
      'In the Instagram app, open the public post or Reel and tap Share → Copy link.',
      'Switch to Chrome or Firefox on Android and paste the URL into Savesify.',
      'Tap Fetch Media Info and wait for the public preview card to appear.',
      'Confirm ownership or permission, then tap Download to save the media directly to your Downloads directory.',
    ],
  },
  {
    id: 'windows',
    iconName: 'laptop' as const,
    variant: 'pink' as const,
    title: 'Windows 10 & Windows 11',
    summary:
      'Desktop browsers on Windows provide the fastest way to save multi-slide carousels or archive campaign folders cleanly.',
    steps: [
      'Open the public post at instagram.com in Edge, Chrome, or Firefox and copy the URL from the address bar.',
      'Paste the URL into Savesify and press Enter.',
      'Confirm the responsible-use notice and click Download on the file or slide you need.',
      'Locate your saved MP4 or image inside C:\\Users\\<YourName>\\Downloads.',
    ],
  },
  {
    id: 'mac',
    iconName: 'laptop' as const,
    variant: 'black' as const,
    title: 'Mac (macOS Safari, Chrome & Firefox)',
    summary:
      'Saved MP4 clips open natively in QuickTime Player and Finder Preview on macOS without extra codecs.',
    steps: [
      'Copy a public instagram.com link from your Mac browser address bar.',
      'Paste the link into Savesify and click Fetch Media Info.',
      'Confirm permission, click Download, and inspect the file inside your ~/Downloads folder.',
    ],
  },
];

export default function HowToPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'How-To Guides', item: buildCanonicalUrl('/how-to') },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'How-To Guides' }]} />

        <div className="space-y-4">
          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            How to save public Instagram posts on iPhone, Android, Windows, and Mac
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Savesify works inside any standard web browser without installing extensions or
            signing into your Instagram account. Follow the device instructions below to
            save public content you own or have permission to archive.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {DEVICE_GUIDES.map((guide) => (
            <section
              key={guide.id}
              id={guide.id}
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <Icon3DBadge name={guide.iconName} variant={guide.variant} size={42} />
                <h2 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                  {guide.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {guide.summary}
              </p>
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {guide.steps.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#e1306c] tabular-nums">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4 text-sm font-semibold">
          <Link
            href="/"
            className="text-[#e1306c] underline underline-offset-4 hover:text-[#c8235b]"
          >
            Back to Savesify Tool
          </Link>
          <Link
            href="/responsible-use"
            className="text-[#e1306c] underline underline-offset-4 hover:text-[#c8235b]"
          >
            Read Responsible Use Guidelines
          </Link>
        </div>
      </div>
    </>
  );
}
