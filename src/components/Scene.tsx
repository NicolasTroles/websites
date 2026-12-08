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
 * Backdrop of the sanding section: a three.js parquet floor (lib/floorScene.ts).
 * It is a layer, not content:
 *  - the CSS floor below is always rendered, so the section is complete with
 *    reduced motion, without WebGL, or before the chunk arrives;
 *  - three.js is fetched with import() only when the section gets close to the
 *    viewport, so it never competes with the hero (LCP);
 *  - the canvas fades in after its first frame.
 *
 * It also turns the scroll position into `--p` (0 to 1) and `data-step` on the
 * track, which the CSS and the scene both read. Must live inside an element
 * marked `data-scene-track`.
 */
export function Scene({ steps }: { steps: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const track = wrap?.closest<HTMLElement>('[data-scene-track]');
    if (!wrap || !canvas || !track) return;

    if (prefersReducedMotion()) {
      track.style.setProperty('--p', '0.6');
      track.dataset.step = 'all';
      return;
    }

    // Scroll progress through the track, one frame at a time.
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const span = Math.max(rect.height - window.innerHeight, 1);
      const p = Math.min(Math.max(-rect.top / span, 0), 1);
      track.style.setProperty('--p', p.toFixed(4));
      track.dataset.step = String(Math.min(Math.floor(p * steps), steps - 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    let disposed = false;
    let handle: { dispose: () => void } | undefined;
    const webgl = supportsWebGL();

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !webgl) return;
        loader.disconnect();
        import('@/lib/floorScene')
          .then(({ mountFloorScene }) => {
            if (disposed) return;
            handle = mountFloorScene(canvas, { track, onReady: () => setLive(true) });
          })
          .catch(() => {
            // Chunk failed to load: the CSS floor simply stays.
          });
      },
      { rootMargin: '800px 0px' },
    );
    loader.observe(track);

    return () => {
      disposed = true;
      loader.disconnect();
      handle?.dispose();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [steps]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${live ? 'opacity-0' : 'opacity-100'}`}
      >
        <div className="floor-worn absolute inset-0" />
        <div className="floor-done absolute inset-0" />
        <div className="bg-wood/55 absolute inset-0" />
      </div>
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${live ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
