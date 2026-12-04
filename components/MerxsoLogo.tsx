'use client';

import { useId } from 'react';

const MARK_RIBBON =
  'M0 76 V24 C0 10 9 4 20 4 H46 L85.6 43.6 L72.2 62.2 L40 30 C32 22 24 28 24 40 V76 C24 80 21 82 18 82 H6 C3 82 0 80 0 76 Z';
const MARK_LEG = 'M72.2 62.2 L85.6 43.6 L124 82 H92 Z';
const MARK_SLASH = 'M44 82 H72 L128 4 H100 Z';

const RIBBON_COLOURS = {
  onLight: ['#2a3a57', '#0b1222'],
  onDark: ['#ffffff', '#cfd6e2'],
} as const;

interface MerxsoLogoProps {
  height?: number;
  tone?: 'onLight' | 'onDark';
  className?: string;
}

export default function MerxsoLogo({ height = 32, tone = 'onLight', className }: MerxsoLogoProps) {
  const id = useId().replace(/:/g, '');
  const [ribbonTop, ribbonBottom] = RIBBON_COLOURS[tone];
  const w = Math.round((height * 128) / 84);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 84"
      width={w}
      height={height}
      role="img"
      aria-label="Merxso"
      className={className}
    >
      <defs>
        <linearGradient id={`${id}-ribbon`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={ribbonTop} />
          <stop offset="1" stopColor={ribbonBottom} />
        </linearGradient>
        <linearGradient id={`${id}-slash`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset="0.55" stopColor="#ff8a1e" />
          <stop offset="1" stopColor="#f26a12" />
        </linearGradient>
        <linearGradient id={`${id}-leg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2520a" />
          <stop offset="1" stopColor="#ff7a1a" />
        </linearGradient>
        {height >= 40 && (
          <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" />
            <feOffset dx="-2" dy="2" result="blur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.38" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>
      <path d={MARK_RIBBON} fill={`url(#${id}-ribbon)`} />
      <path d={MARK_LEG} fill={`url(#${id}-leg)`} />
      <path
        d={MARK_SLASH}
        fill={`url(#${id}-slash)`}
        filter={height >= 40 ? `url(#${id}-shadow)` : undefined}
      />
    </svg>
  );
}
