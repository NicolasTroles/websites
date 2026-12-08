'use client';

import type { ElementType, ReactNode } from 'react';
import { useReveal } from '@/lib/useParallax';

type RevealProps = {
  children: ReactNode;
  /** 'mask' wipes the block in from the top, like a coat being applied; 'up' fades and lifts. */
  variant?: 'mask' | 'up';
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Scroll reveal. Content is in the HTML from the first byte (SEO, no-JS);
 * only the visual state waits for the observer (see globals.css).
 */
export function Reveal({ children, variant = 'up', delay = 0, as, className }: RevealProps) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.15);
  const Tag = as ?? 'div';

  // The mask variant clips the block itself, and a clipped element never
  // looks visible to the observer, so the observer watches an unclipped wrapper.
  if (variant === 'mask') {
    return (
      <Tag ref={ref} className={className}>
        <div
          data-shown={shown}
          className="reveal-mask"
          style={delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
          {children}
        </div>
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      data-shown={shown}
      className={`reveal-up ${className ?? ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
