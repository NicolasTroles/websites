'use client';

import type { ElementType, ReactNode } from 'react';
import { useReveal } from '@/lib/useParallax';

type RevealProps = {
  children: ReactNode;
  /** 'face' opens from the centre outward, like a surface being faced on a lathe; 'up' fades and lifts. */
  variant?: 'face' | 'up';
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Scroll reveal. Content is in the HTML from the first byte (SEO, no-JS);
 * only the visual state waits for the observer. Reduced motion and no-JS are
 * handled in globals.css, which shows everything immediately.
 */
export function Reveal({ children, variant = 'up', delay = 0, as, className }: RevealProps) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.15);
  const Tag = as ?? 'div';

  return (
    <Tag
      ref={ref}
      data-shown={shown}
      className={`${variant === 'face' ? 'reveal-face' : 'reveal-up'} ${className ?? ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
