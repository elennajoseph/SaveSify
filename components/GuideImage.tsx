'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import imgCreatorArchive from '@/src/assets/images/guide_creator_archive_1797538336837.jpg';
import imgCopyrightRights from '@/src/assets/images/guide_copyright_rights_1797538335459.jpg';
import imgMediaFormats from '@/src/assets/images/guide_media_formats_1797538338192.jpg';
import imgVerticalReels from '@/src/assets/images/guide_vertical_reels_1797538336109.jpg';
import imgMobileBrowsers from '@/src/assets/images/guide_mobile_browsers_1797538337987.jpg';

const GUIDE_IMAGES: Record<string, StaticImageData> = {
  'how-to-archive-your-instagram-content-safely': imgCreatorArchive,
  'understanding-instagram-copyright-and-permission': imgCopyrightRights,
  'mp4-vs-jpg-best-formats-for-preserving-social-media': imgMediaFormats,
  'saving-public-reels-without-losing-quality': imgVerticalReels,
  'mobile-saving-guide-iphone-android-browsers': imgMobileBrowsers,
};

export function GuideImage({
  slug,
  alt,
  sizes = '(max-width: 768px) 100vw, 560px',
  priority = false,
  className = '',
}: {
  slug: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = GUIDE_IMAGES[slug] || imgCreatorArchive;

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#171717] via-[#0a0a0a] to-[#4a0e24] p-6 text-center ${className}`}
      >
        <span className="icon-3d-pink inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="mt-3 max-w-xs text-xs font-medium text-neutral-300">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
