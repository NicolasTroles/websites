'use client';

import type { ReactNode } from 'react';
import { useReveal } from '@/lib/useParallax';

/** Turns its content over like a card, once. The HTML is there from the start. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.2);
  return (
    <div
      ref={ref}
      data-shown={shown}
      className={`reveal-turn ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
