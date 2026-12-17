import { serverConfig } from '@/lib/config';
import type { MediaToolKind, ValidatedInstagramUrl } from '@/lib/url-validator';

/**
 * Documented MediaProvider Contract
 * -----------------------------------------------------------------------------
 * Any implementation of `MediaProvider` MUST obey these rules:
 * 1. Public-only: Never accept user cookies, login tokens, or session IDs.
 * 2. No circumvention: Never use proxy rotation, fingerprint spoofing, or fake
 *    accounts to bypass access controls, blocks, or rate limits.
 * 3. Explicit refusal mapping: Return structured refusal reasons for private,
 *    login_required, deleted, blocked, or unsupported_type states.
 * 4. No media persistence: Return ephemeral metadata and direct/streamable asset
 *    descriptors only; never persist media files on server disk.
 */

export type ProviderRefusalCode =
  | 'private'
  | 'login_required'
  | 'deleted'
  | 'blocked'
  | 'removed_by_rightsholder'
  | 'rate_limited'
  | 'unsupported_type'
  | 'live_lookup_disabled';

export interface MediaAssetVariant {
  id: string;
  label: string;
  format: 'MP4' | 'JPG' | 'WEBP' | 'SVG';
  mimeType: string;
  dimensions: string;
  approximateSize: string;
  downloadUrl: string;
  filename: string;
}

export interface MediaPreviewResult {
  isDemoData: boolean;
  providerName: string;
  mediaType: MediaToolKind;
  title: string;
  creatorLabel: string;
  captionExcerpt: string;
  aspectRatio: '16:9' | '4:5' | '1:1' | '9:16';
  previewLabel: string;
  items: MediaAssetVariant[];
  cachedUntilIso: string;
}

export type MediaProviderResponse =
  | { ok: true; data: MediaPreviewResult }
  | {
      ok: false;
      code: ProviderRefusalCode;
      message: string;
    };

export interface MediaProvider {
  readonly id: string;
  readonly isStub: boolean;
  resolve(input: ValidatedInstagramUrl): Promise<MediaProviderResponse>;
}

function buildDemoPreview(input: ValidatedInstagramUrl): MediaPreviewResult {
  const code = input.shortcode || input.accountHandle || 'sample';
  const cacheExpiry = new Date(
    Date.now() + serverConfig.metadataCacheTtlSec * 1000
  ).toISOString();

  switch (input.detectedKind) {
    case 'reels':
      return {
        isDemoData: true,
        providerName: 'Savesify Demo Provider',
        mediaType: 'reels',
        title: `Demo Public Reel (${code})`,
        creatorLabel: input.accountHandle ? `@${input.accountHandle}` : '@public_creator_demo',
        captionExcerpt:
          'Sample preview response showing how Savesify formats a public Reel when a provider is active.',
        aspectRatio: '9:16',
        previewLabel: 'Vertical Reel Preview · 1080 × 1920',
        cachedUntilIso: cacheExpiry,
        items: [
          {
            id: 'reel-hd',
            label: 'HD Video (Demo Sample)',
            format: 'MP4',
            mimeType: 'video/mp4',
            dimensions: '1080 × 1920',
            approximateSize: 'Demo file',
            downloadUrl: `/api/demo-asset?kind=reels&variant=hd&code=${encodeURIComponent(code)}`,
            filename: `savesify-demo-reel-${code}.mp4`,
          },
        ],
      };

    case 'video':
      return {
        isDemoData: true,
        providerName: 'Savesify Demo Provider',
        mediaType: 'video',
        title: `Demo Public Video Post (${code})`,
        creatorLabel: input.accountHandle ? `@${input.accountHandle}` : '@public_creator_demo',
        captionExcerpt:
          'Sample preview response for a public Instagram video post. No real Instagram media is fetched in demo mode.',
        aspectRatio: '16:9',
        previewLabel: 'Video Post Preview · 1080 × 1350',
        cachedUntilIso: cacheExpiry,
        items: [
          {
            id: 'video-hd',
            label: 'Standard HD Video (Demo Sample)',
            format: 'MP4',
            mimeType: 'video/mp4',
            dimensions: '1080 × 1350',
            approximateSize: 'Demo file',
            downloadUrl: `/api/demo-asset?kind=video&variant=hd&code=${encodeURIComponent(code)}`,
            filename: `savesify-demo-video-${code}.mp4`,
          },
        ],
      };

    case 'story':
      return {
        isDemoData: true,
        providerName: 'Savesify Demo Provider',
        mediaType: 'story',
        title: `Demo Public Highlight / Story (${code})`,
        creatorLabel: input.accountHandle ? `@${input.accountHandle}` : '@public_creator_demo',
        captionExcerpt:
          'Sample preview for a public Story or Highlight frame. Private stories and login-walled highlights are always refused.',
        aspectRatio: '9:16',
        previewLabel: 'Public Story Frame · 1080 × 1920',
        cachedUntilIso: cacheExpiry,
        items: [
          {
            id: 'story-slide-1',
            label: 'Public Story Card (Demo Sample)',
            format: 'SVG',
            mimeType: 'image/svg+xml',
            dimensions: '1080 × 1920',
            approximateSize: 'Demo file',
            downloadUrl: `/api/demo-asset?kind=story&variant=slide1&code=${encodeURIComponent(code)}`,
            filename: `savesify-demo-story-${code}.svg`,
          },
        ],
      };

    case 'profile_picture':
      return {
        isDemoData: true,
        providerName: 'Savesify Demo Provider',
        mediaType: 'profile_picture',
        title: `Demo Public Profile Avatar (@${input.accountHandle || 'demo_user'})`,
        creatorLabel: `@${input.accountHandle || 'demo_user'}`,
        captionExcerpt:
          'Sample preview for a public profile photo lookup. Private account details are never queried.',
        aspectRatio: '1:1',
        previewLabel: 'Public Profile Photo · 1080 × 1080',
        cachedUntilIso: cacheExpiry,
        items: [
          {
            id: 'avatar-full',
            label: 'Full-Resolution Avatar Card (Demo Sample)',
            format: 'SVG',
            mimeType: 'image/svg+xml',
            dimensions: '1080 × 1080',
            approximateSize: 'Demo file',
            downloadUrl: `/api/demo-asset?kind=profile_picture&variant=full&code=${encodeURIComponent(code)}`,
            filename: `savesify-demo-avatar-${code}.svg`,
          },
        ],
      };

    case 'photo':
    default:
      return {
        isDemoData: true,
        providerName: 'Savesify Demo Provider',
        mediaType: 'photo',
        title: `Demo Public Photo Carousel (${code})`,
        creatorLabel: input.accountHandle ? `@${input.accountHandle}` : '@public_creator_demo',
        captionExcerpt:
          'Sample multi-slide carousel preview demonstrating how Savesify presents individual public photo items.',
        aspectRatio: '4:5',
        previewLabel: 'Photo Carousel · 2 Demo Slides',
        cachedUntilIso: cacheExpiry,
        items: [
          {
            id: 'photo-slide-1',
            label: 'Carousel Slide 1 (Demo Sample)',
            format: 'SVG',
            mimeType: 'image/svg+xml',
            dimensions: '1080 × 1350',
            approximateSize: 'Demo file',
            downloadUrl: `/api/demo-asset?kind=photo&variant=slide1&code=${encodeURIComponent(code)}`,
            filename: `savesify-demo-photo-1-${code}.svg`,
          },
          {
            id: 'photo-slide-2',
            label: 'Carousel Slide 2 (Demo Sample)',
            format: 'SVG',
            mimeType: 'image/svg+xml',
            dimensions: '1080 × 1350',
            approximateSize: 'Demo file',
            downloadUrl: `/api/demo-asset?kind=photo&variant=slide2&code=${encodeURIComponent(code)}`,
            filename: `savesify-demo-photo-2-${code}.svg`,
          },
        ],
      };
  }
}

export class StubDemoMediaProvider implements MediaProvider {
  readonly id = 'stub-demo-provider';
  readonly isStub = true;

  async resolve(input: ValidatedInstagramUrl): Promise<MediaProviderResponse> {
    const marker = (input.shortcode || input.accountHandle || '').toUpperCase();

    if (marker.includes('PRIVATE')) {
      return {
        ok: false,
        code: 'private',
        message:
          'This account or post is marked private. Savesify only supports public Instagram posts and cannot access private content.',
      };
    }

    if (marker.includes('LOGIN')) {
      return {
        ok: false,
        code: 'login_required',
        message:
          'Instagram requires a signed-in session to view this link. Savesify never uses logins or cookies and cannot fetch login-protected posts.',
      };
    }

    if (marker.includes('DELETED')) {
      return {
        ok: false,
        code: 'deleted',
        message:
          'This post appears to have been deleted or is no longer publicly available.',
      };
    }

    if (marker.includes('BLOCKED')) {
      return {
        ok: false,
        code: 'blocked',
        message:
          'Access to this public post was declined by the origin platform. Savesify respects platform limits and will not attempt to bypass them.',
      };
    }

    return {
      ok: true,
      data: buildDemoPreview(input),
    };
  }
}

/**
 * Placeholder for an authorized public-only provider.
 * Disabled by default via ENABLE_LIVE_LOOKUP=false.
 */
class DisabledLiveMediaProvider implements MediaProvider {
  readonly id = 'disabled-live-provider';
  readonly isStub = false;

  async resolve(): Promise<MediaProviderResponse> {
    return {
      ok: false,
      code: 'live_lookup_disabled',
      message:
        'Live Instagram lookups are turned off in this deployment. Configure an authorized public MediaProvider or switch ENABLE_LIVE_LOOKUP=false to preview demo mode.',
    };
  }
}

export function getActiveMediaProvider(): MediaProvider {
  if (serverConfig.enableLiveLookup) {
    return new DisabledLiveMediaProvider();
  }
  return new StubDemoMediaProvider();
}
