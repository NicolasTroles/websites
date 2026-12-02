'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';

function supportsWebGL() {
  try {
    const probe = document.createElement('canvas');
    const ctx = probe.getContext('webgl2') ?? probe.getContext('webgl');
    if (!ctx) return false;
    ctx.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * One fixed, click-through canvas that draws the page's decorative 3D nuts
 * (see lib/floatScene.ts and NutSlot). Purely ornamental: aria-hidden, no
 * pointer events, absent with reduced motion or without WebGL (the empty
 * slots then simply stay empty). three.js is fetched only when the first slot
 * is close to the viewport.
 */
export function FloatField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const slots = document.querySelectorAll<HTMLElement>('[data-nut]');
    if (!canvas || slots.length === 0) return;
    if (prefersReducedMotion() || !supportsWebGL()) return;

    let disposed = false;
    let handle: { dispose: () => void } | undefined;

    const loader = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        loader.disconnect();
        import('@/lib/floatScene')
          .then((m) => {
            if (disposed) return;
            handle = m.mountFloatScene(canvas, { onReady: () => setLive(true) });
          })
          .catch(() => {
            // Chunk failed to load: the page is complete without the nuts.
          });
      },
      { rootMargin: '900px 0px' },
    );
    slots.forEach((slot) => loader.observe(slot));

    return () => {
      disposed = true;
      loader.disconnect();
      handle?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 h-full w-full transition-opacity duration-700 ${live ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
