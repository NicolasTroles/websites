'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const TEMP_HOT = 58;
const TEMP_COLD = -6;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * The tall scroll track of the circuit section. It only publishes the scroll
 * progress to CSS (`--p`, and `data-step` 0–3) and writes the temperature
 * readout into `[data-readout]` / `[data-part]`; the 3D scene reads the same
 * track on its own. Marked `data-scene-track` so Scene.tsx can find it.
 */
export function ScrollTrack({
  children,
  className,
  parts,
}: {
  children: ReactNode;
  className?: string;
  /** Name of the circuit part shown in the readout for each step. */
  parts: readonly string[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const readout = el.querySelector<HTMLElement>('[data-readout]');
    const part = el.querySelector<HTMLElement>('[data-part]');
    let frame = 0;
    let lastTemp = '';
    let lastStep = -1;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      const step = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;

      el.style.setProperty('--p', p.toFixed(3));
      if (step !== lastStep) {
        lastStep = step;
        el.dataset.step = String(step);
        if (part) part.textContent = parts[step] ?? '';
      }

      // Hot while the defect is there, cold once the circuit runs again.
      const t = Math.round(TEMP_HOT + (TEMP_COLD - TEMP_HOT) * smooth(0.12, 0.92, p));
      const text = `${t > 0 ? '+' : t < 0 ? '−' : ''}${Math.abs(t)} °C`;
      if (readout && text !== lastTemp) {
        lastTemp = text;
        readout.textContent = text;
      }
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
  }, [parts]);

  return (
    <div ref={ref} data-scene-track data-step="0" className={className}>
      {children}
    </div>
  );
}
