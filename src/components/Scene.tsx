'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';

function supportsWebGL() {
  try {
    const ctx = document.createElement('canvas').getContext('webgl2');
    if (!ctx) return false;
    ctx.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Canvas behind the reading track (see lib/readingScene.ts). It is a layer, not
 * content: every panel renders its own card as an image, and those images only
 * fade out once `data-live` lands on the track, after the first WebGL frame.
 * With reduced motion or without WebGL they stay, and three.js is never fetched.
 */
export function Scene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = canvas?.closest<HTMLElement>('[data-scene-track]');
    if (!canvas || !track || prefersReducedMotion() || !supportsWebGL()) return;

    let disposed = false;
    let handle: { dispose: () => void } | undefined;

    const mount = () => {
      import('@/lib/readingScene')
        .then(({ mountReadingScene }) => {
          if (disposed) return;
          handle = mountReadingScene(canvas, {
            track,
            onReady: () => {
              track.dataset.live = 'true';
            },
          });
        })
        .catch(() => {
          // Chunk failed to load: the static cards stay.
        });
    };

    // After load, so the scene never competes with the hero text and images.
    const timer = window.setTimeout(mount, document.readyState === 'complete' ? 0 : 400);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      delete track.dataset.live;
      handle?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 group-data-[live=true]/scene:opacity-100"
    />
  );
}
