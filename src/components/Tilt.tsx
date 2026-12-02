'use client';

import { useRef, type ReactNode } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';

/**
 * Pointer-driven 3D tilt with a soft sheen that follows the cursor. Fine
 * pointers only (the CSS in globals.css is gated by `hover: hover`), and
 * nothing is written under reduced motion.
 */
export function Tilt({
  children,
  className = '',
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="tilt-stage h-full">
      <div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        className={`tilt h-full ${className}`}
      >
        {children}
        <span aria-hidden="true" className="tilt-sheen" />
      </div>
    </div>
  );
}
