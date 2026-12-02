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
 * Backdrop of the dark chestnut band. Interchangeable three.js scenes:
 *  - 'dust' (default): a cloud of flour dust that gathers into a nut (lib/dustScene.ts);
 *  - 'jar': flour poured into a glass jar (lib/flourScene.ts), kept for later;
 *  - 'nuts': the rotating cluster of nuts (lib/nutScene.ts), kept for later.
 * Switch with e.g. <Scene variant="jar" />. It is a layer, not content:
 *  - the flat gradient below always renders, so the section is
 *    complete with reduced motion, without WebGL, or before the chunk arrives;
 *  - three.js is fetched with import() only when the band gets close to the
 *    viewport, and never takes part in the LCP (the hero text paints first);
 *  - the canvas fades in after its first frame.
 *
 * Must live inside an element marked `data-scene-track`.
 */
export function Scene({ variant = 'dust' }: { variant?: 'dust' | 'jar' | 'nuts' }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const track = wrap?.closest<HTMLElement>('[data-scene-track]');
    if (!wrap || !canvas || !track) return;
    if (prefersReducedMotion() || !supportsWebGL()) return;

    let disposed = false;
    let handle: { dispose: () => void } | undefined;

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        const load =
          variant === 'nuts'
            ? import('@/lib/nutScene').then((m) => m.mountNutScene)
            : variant === 'jar'
              ? import('@/lib/flourScene').then((m) => m.mountFlourScene)
              : import('@/lib/dustScene').then((m) => m.mountDustScene);
        load
          .then((mount) => {
            if (disposed) return;
            handle = mount(canvas, { track, onReady: () => setLive(true) });
          })
          .catch(() => {
            // Chunk failed to load: the static fallback simply stays.
          });
      },
      { rootMargin: '600px 0px' },
    );
    loader.observe(track);

    return () => {
      disposed = true;
      loader.disconnect();
      handle?.dispose();
    };
  }, [variant]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* The stage is sticky so the nuts stay on screen while the band scrolls past. */}
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgb(141_198_63/0.14),transparent_55%),radial-gradient(ellipse_at_15%_85%,rgb(224_161_58/0.12),transparent_50%)]" />
        {/* Veil: keeps the headline and body copy readable over the nuts. */}
        <div className="from-chestnut/85 via-chestnut/45 max-lg:from-chestnut/70 max-lg:via-chestnut/60 absolute inset-0 z-10 bg-gradient-to-r to-transparent" />
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${live ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    </div>
  );
}
