'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';

/** Track progress at which each stop begins. Before the first one: the hero. */
const STOPS = [0.15, 0.37, 0.58, 0.8];

/**
 * Scroll track of the hero. Writes the photo zoom (`--zoom`, 0 to 1) and the
 * current stop (`data-stop`, 0 = hero) straight to the DOM, so scrolling never
 * re-renders React. All the visual states live in globals.css.
 */
export function Walk({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track || prefersReducedMotion()) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const progress = -rect.top / Math.max(1, rect.height - window.innerHeight);
      const zoom = Math.min(1, Math.max(0, progress / 0.13));
      track.style.setProperty('--zoom', zoom.toFixed(4));
      track.dataset.stop = String(STOPS.filter((stop) => progress >= stop).length);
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
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} id="inicio" data-scene-track data-stop="0" className="walk">
      {children}
    </section>
  );
}
