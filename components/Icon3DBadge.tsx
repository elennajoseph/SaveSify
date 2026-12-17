'use client';

import { motion, useReducedMotion } from 'motion/react';
import {
  Ban,
  Clock,
  Copy,
  Download,
  FileCheck2,
  Laptop,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

export type IconBadgeName =
  | 'copy'
  | 'scan'
  | 'download'
  | 'lock'
  | 'clock'
  | 'ban'
  | 'shield'
  | 'smartphone'
  | 'laptop'
  | 'file-check';

const ICON_MAP: Record<IconBadgeName, LucideIcon> = {
  copy: Copy,
  scan: ScanSearch,
  download: Download,
  lock: LockKeyhole,
  clock: Clock,
  ban: Ban,
  shield: ShieldCheck,
  smartphone: Smartphone,
  laptop: Laptop,
  'file-check': FileCheck2,
};

export function Icon3DBadge({
  name,
  variant = 'pink',
  size = 44,
  className = '',
}: {
  name: IconBadgeName;
  variant?: 'pink' | 'black';
  size?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = ICON_MAP[name] || ShieldCheck;
  const iconPx = Math.max(16, Math.round(size * 0.45));
  const radiusClass = size >= 44 ? 'rounded-2xl' : 'rounded-xl';

  return (
    <motion.span
      aria-hidden="true"
      style={{ width: size, height: size, perspective: 600 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.06, rotateX: 6, rotateY: -6 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${radiusClass} ${
        variant === 'pink' ? 'icon-3d-pink' : 'icon-3d-black'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-t-[inherit] bg-gradient-to-b from-white/25 to-transparent"
      />
      <Icon
        style={{ width: iconPx, height: iconPx }}
        className={`relative z-10 drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.45)] ${
          variant === 'pink' ? 'text-white' : 'text-[#ff5c93]'
        }`}
      />
    </motion.span>
  );
}
