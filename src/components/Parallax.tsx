'use client';

import type { ReactNode } from 'react';
import { useParallax } from '@/lib/useParallax';

/** Moves its content at a different speed from the page. */
export function Parallax({
  children,
  speed = 0.12,
  className = '',
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useParallax<HTMLDivElement>(speed);
  // The hook measures the outer box; the transform goes on the inner one, so
  // the element's own movement never feeds back into the measurement.
  return (
    <div ref={ref} className={className}>
      <div className="parallax h-full">{children}</div>
    </div>
  );
}
