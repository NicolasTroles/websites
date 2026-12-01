'use client';

import type { ReactNode } from 'react';
import { useParallax } from '@/lib/useParallax';

/** Wraps decorative content in a scroll-driven parallax layer. */
export function Parallax({
  children,
  speed = 0.2,
  mode = 'y',
  className = '',
}: {
  children: ReactNode;
  speed?: number;
  /** 'y' slides vertically, 'x' sideways, 'spin' drifts and rotates (for the wheel). */
  mode?: 'y' | 'x' | 'spin';
  className?: string;
}) {
  const ref = useParallax<HTMLDivElement>(speed);
  const layer = mode === 'x' ? 'parallax-x' : mode === 'spin' ? 'parallax-spin' : 'parallax';
  return (
    <div ref={ref} aria-hidden="true" className={`${layer} ${className}`}>
      {children}
    </div>
  );
}
