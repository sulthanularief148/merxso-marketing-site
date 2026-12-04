'use client';

import { m as motion } from 'motion/react';

export type Segment = string | { text: string; className?: string; gradient?: boolean };

interface SplitRevealProps {
  segments: Segment[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  trigger?: 'mount' | 'view';
}

const word = {
  hidden: { y: '115%', rotate: 4, opacity: 0 },
  shown: {
    y: '0%',
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function SplitReveal({
  segments,
  as = 'h2',
  className = '',
  delay = 0,
  trigger = 'view',
}: SplitRevealProps) {
  const label = segments.map((s) => (typeof s === 'string' ? s : s.text)).join(' ');

  const words = segments.flatMap((segment, si) => {
    const text = typeof segment === 'string' ? segment : segment.text;
    const extra = typeof segment === 'string' ? '' : (segment.className ?? '');
    const gradient = typeof segment !== 'string' && segment.gradient;
    const parts = text.split(' ').filter(Boolean);
    return parts.map((w, wi) => ({
      key: `${si}-${wi}`,
      w,
      extra,
      color: gradient
        ? `color-mix(in srgb, var(--accent) ${Math.round(100 - (parts.length > 1 ? (wi / (parts.length - 1)) * 100 : 0))}%, var(--accent-2))`
        : undefined,
    }));
  });

  if (trigger === 'mount') {
    const Plain = as;
    return (
      <Plain aria-label={label} className={className}>
        {words.map(({ key, w, extra, color }, index) => (
          <span key={key} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className={`word-in inline-block origin-bottom-left ${extra}`}
              style={{ color, ['--d' as string]: `${delay + index * 0.045}s` }}
            >
              {w}&nbsp;
            </span>
          </span>
        ))}
      </Plain>
    );
  }

  const Tag = motion[as];
  return (
    <Tag
      aria-label={label}
      className={className}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.055, delayChildren: delay } } }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    >
      {words.map(({ key, w, extra, color }) => (
        <span key={key} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span variants={word} className={`inline-block origin-bottom-left ${extra}`} style={color ? { color } : undefined}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
