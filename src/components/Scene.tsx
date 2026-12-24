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
 * Canvas of the street walk (see lib/streetScene.ts). It is a layer, not
 * content: the hero photo stays in place until `data-live` lands on the track,
 * after the first WebGL frame. With reduced motion or without WebGL the photo
 * stays for good and three.js is never fetched.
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
      import('@/lib/streetScene')
        .then(({ mountStreetScene }) => {
          if (disposed) return;
          handle = mountStreetScene(canvas, {
            track,
            onReady: () => {
              track.dataset.live = 'true';
            },
          });
        })
        .catch(() => {
          // Chunk failed to load: the photo stays.
        });
    };

    // After the first paint, so the scene never competes with the hero photo.
    const timer = window.setTimeout(mount, document.readyState === 'complete' ? 0 : 400);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      delete track.dataset.live;
      handle?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
