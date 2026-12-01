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
  /** 'y' slides vertically, 'x' sideways. */
  mode?: 'y' | 'x';
  className?: string;
}) {
  const ref = useParallax<HTMLDivElement>(speed);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`${mode === 'x' ? 'parallax-x' : 'parallax'} ${className}`}
    >
      {children}
    </div>
  );
}
