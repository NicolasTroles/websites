'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useParallax } from '@/lib/useParallax';

/**
 * Real content that floats at its own pace while scrolling (unlike Parallax,
 * which is decorative and aria-hidden). Keep `speed` small: it moves a few
 * dozen pixels at most.
 */
export function Drift({
  children,
  speed = 0.06,
  className = '',
  style,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useParallax<HTMLDivElement>(speed);
  return (
    <div ref={ref} className={`parallax ${className}`} style={style}>
      {children}
    </div>
  );
}
