'use client';

import type { ReactNode } from 'react';
import { useReveal } from '@/lib/useParallax';

/** Opens its content upwards once, like a blind. The HTML is there from the start. */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.15);
  return (
    <div ref={ref} data-shown={shown} className={className}>
      <div className="reveal-blind h-full">{children}</div>
    </div>
  );
}
