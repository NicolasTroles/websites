'use client';

import type { ReactNode } from 'react';
import { useParallax } from '@/lib/useParallax';

type ParallaxProps = {
  children: ReactNode;
  speed?: number;
  axis?: 'x' | 'y';
  className?: string;
};

/** Moves its content at a different speed than the page scroll. */
export function Parallax({ children, speed = 0.2, axis = 'y', className = '' }: ParallaxProps) {
  const ref = useParallax<HTMLDivElement>(speed);
  return (
    <div ref={ref} className={`${axis === 'x' ? 'parallax-x' : 'parallax-y'} ${className}`}>
      {children}
    </div>
  );
}
