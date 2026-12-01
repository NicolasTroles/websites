'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * The tall scroll track of the restoration section. It only publishes the
 * scroll progress to CSS (`--p`, and `data-step` 0–3); the 3D scene reads the
 * same track on its own. Marked `data-scene-track` so Scene.tsx can find it.
 */
export function ScrollTrack({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      el.dataset.step = String(p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3);
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} data-scene-track data-step="0" className={className}>
      {children}
    </div>
  );
}
