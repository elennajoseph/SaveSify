import type { Metadata } from 'next';
import { ToolPageView } from '@/components/ToolPageView';
import { TOOL_PAGES } from '@/lib/content';
import { buildPageMetadata } from '@/lib/i18n';

const data = TOOL_PAGES['instagram-reels-downloader'];

export const metadata: Metadata = buildPageMetadata({
  title: data.seoTitle,
  description: data.seoDescription,
  pathname: `/${data.slug}`,
});

export default function InstagramReelsDownloaderPage() {
  return <ToolPageView data={data} />;
}
