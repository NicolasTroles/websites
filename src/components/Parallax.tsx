'use client';

import type { ReactNode } from 'react';
import { useParallax } from '@/lib/useParallax';

/** Moves its children vertically at a different speed than the page scroll. */
export function Parallax({
  speed = 0.15,
  className,
  children,
}: {
  speed?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useParallax<HTMLDivElement>(speed);
  return (
    <div
      ref={ref}
      className={className}
      style={{ transform: 'translate3d(0, var(--parallax, 0px), 0)', willChange: 'transform' }}
    >
      {children}
    </div>
  );
}
