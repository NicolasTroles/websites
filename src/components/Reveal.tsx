'use client';

import type { ElementType, ReactNode } from 'react';
import { useReveal } from '@/lib/useParallax';

type RevealProps = {
  children: ReactNode;
  /** 'rise' fades and lifts; 'wipe' opens from the bottom edge, like a door being lifted. */
  variant?: 'rise' | 'wipe';
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Scroll reveal. Content is in the HTML from the first byte (SEO, no-JS);
 * only the visual state waits for the observer. Reduced motion and no-JS are
 * handled in globals.css, which shows everything immediately.
 */
export function Reveal({ children, variant = 'rise', delay = 0, as, className }: RevealProps) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.15);
  const Tag = as ?? 'div';

  return (
    <Tag
      ref={ref}
      data-shown={shown}
      className={`${variant === 'wipe' ? 'reveal-wipe' : 'reveal-rise'} ${className ?? ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
