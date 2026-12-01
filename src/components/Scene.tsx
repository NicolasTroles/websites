'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';
import { WheelGraphic } from './WheelGraphic';

function supportsWebGL() {
  try {
    const probe = document.createElement('canvas');
    const ctx = probe.getContext('webgl2');
    if (!ctx) return false;
    ctx.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Backdrop of the restoration track: a three.js wheel (see lib/wheelScene.ts).
 * It is a layer, not content:
 *  - the SVG wheel below is always rendered, so the section is complete with
 *    reduced motion, without WebGL, or before the chunk arrives;
 *  - three.js is fetched with import() only when the track gets close to the
 *    viewport, so it never competes with the hero (LCP);
 *  - the canvas fades in after its first frame.
 *
 * Must live inside an element marked `data-scene-track`.
 */
export function Scene() {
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
        import('@/lib/wheelScene')
          .then(({ mountWheelScene }) => {
            if (disposed) return;
            handle = mountWheelScene(canvas, { track, onReady: () => setLive(true) });
          })
          .catch(() => {
            // Chunk failed to load: the SVG fallback simply stays.
          });
      },
      { rootMargin: '800px 0px' },
    );
    loader.observe(track);

    return () => {
      disposed = true;
      loader.disconnect();
      handle?.dispose();
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Fallback: the flat wheel, tinted per step by CSS. */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 lg:justify-end lg:pr-[8%] ${live ? 'opacity-0' : 'opacity-100'}`}
      >
        <WheelGraphic className="h-[52vmin] w-[52vmin] max-lg:-translate-y-[18%]" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgb(255_90_31/0.09),transparent_55%)]" />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${live ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
