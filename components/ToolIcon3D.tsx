'use client';

import { motion, useReducedMotion } from 'motion/react';
import {
  Clapperboard,
  Film,
  History,
  Images,
  UserRound,
} from 'lucide-react';
import type { MediaToolKind } from '@/lib/url-validator';

const TOOL_LABELS: Record<MediaToolKind, string> = {
  video: 'Video',
  reels: 'Reels',
  photo: 'Photo & Carousel',
  story: 'Story',
  profile_picture: 'Profile Picture',
};

function ToolLucideGlyph({
  kind,
  size,
  active,
}: {
  kind: MediaToolKind;
  size: number;
  active: boolean;
}) {
  const iconPx = Math.max(15, Math.round(size * 0.46));
  const cls = `drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.45)] ${
    active ? 'text-white' : 'text-[#ff5c93] group-hover:text-white transition-colors'
  }`;

  switch (kind) {
    case 'video':
      return <Film style={{ width: iconPx, height: iconPx }} className={cls} aria-hidden="true" />;
    case 'reels':
      return (
        <Clapperboard
          style={{ width: iconPx, height: iconPx }}
          className={cls}
          aria-hidden="true"
        />
      );
    case 'photo':
      return (
        <Images style={{ width: iconPx, height: iconPx }} className={cls} aria-hidden="true" />
      );
    case 'story':
      return (
        <History style={{ width: iconPx, height: iconPx }} className={cls} aria-hidden="true" />
      );
    case 'profile_picture':
      return (
        <UserRound
          style={{ width: iconPx, height: iconPx }}
          className={cls}
          aria-hidden="true"
        />
      );
  }
}

export function ToolIcon3D({
  kind,
  size = 40,
  active = false,
  className = '',
}: {
  kind: MediaToolKind;
  size?: number;
  active?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const radiusClass = size >= 44 ? 'rounded-2xl' : 'rounded-xl';

  return (
    <motion.span
      role="img"
      aria-label={`${TOOL_LABELS[kind]} 3D icon`}
      style={{ width: size, height: size, perspective: 600 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.06, rotateX: 8, rotateY: -6 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${radiusClass} ${
        active ? 'icon-3d-pink' : 'icon-3d-black'
      } ${className}`}
    >
      {/* Top specular highlight bevel */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-t-[inherit] bg-gradient-to-b from-white/25 to-transparent"
      />
      {/* Subtle pink ambient rim on black icons */}
      {!active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -bottom-2 h-5 w-5 rounded-full bg-[#e1306c]/35 blur-[5px]"
        />
      )}
      <span className="relative z-10 flex items-center justify-center">
        <ToolLucideGlyph kind={kind} size={size} active={active} />
      </span>
    </motion.span>
  );
}
