'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';
import { GLOVE_H, GLOVE_REACH, GLOVE_W, GloveSvg } from './Glove';

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Static stand-in: shown while three.js loads, without WebGL, or as the poster. */
export function SceneFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-start justify-center">
      <div className="bg-mist/40 h-[22%] w-[3px]" />
      <div className="absolute top-[22%] h-[62%] w-[34%] max-w-52 bg-gradient-to-r from-[#7d151a] via-[#c8262d] to-[#6a1015] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
        <div className="bg-navy absolute inset-x-0 top-[9%] h-[8%]" />
        <div className="bg-navy absolute inset-x-0 bottom-[8%] h-[7%]" />
        <p className="font-display absolute inset-x-0 top-[38%] text-center text-3xl text-white">
          BILLY
        </p>
      </div>
    </div>
  );
}

/**
 * Heavy bag scene. Decorative: aria-hidden, never the LCP, and the page reads
 * the same without it. Runs only while on screen and with the tab visible.
 * Reduced motion draws one still frame and listens to nothing.
 */
export default function Scene({ sectionId }: { sectionId: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gloveRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'fallback'>('loading');

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    if (!hasWebGL()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off capability check
      setState('fallback');
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [{ createBagScene }, { attachGloveCursor }] = await Promise.all([
        import('@/lib/bagScene'),
        import('@/lib/gloveCursor'),
        document.fonts?.ready,
      ]);
      if (disposed) return;

      const fontFamily =
        getComputedStyle(document.documentElement).getPropertyValue('--font-anton').trim() ||
        'Impact, sans-serif';
      const lite = window.innerWidth < 768;
      const reduced = prefersReducedMotion();

      let bag: ReturnType<typeof createBagScene>;
      try {
        bag = createBagScene({ canvas, lite, fontFamily });
      } catch {
        setState('fallback');
        return;
      }

      const sizeToBox = () => bag.resize(box.clientWidth, box.clientHeight);
      sizeToBox();
      const ro = new ResizeObserver(sizeToBox);
      ro.observe(box);

      if (reduced) {
        bag.renderOnce();
        setState('ready');
        cleanup = () => {
          ro.disconnect();
          bag.dispose();
        };
        return;
      }

      const section = document.getElementById(sectionId);
      // 0 when the section's top enters at the bottom of the screen, 1 when
      // its bottom leaves at the top.
      const sectionProgress = () => {
        if (!section) return 0;
        const r = section.getBoundingClientRect();
        const vh = window.innerHeight;
        return (vh - r.top) / (vh + r.height);
      };
      let visible = true;
      let scrollFrame = 0;

      const sync = () => {
        if (visible && !document.hidden) bag.start();
        else bag.stop();
      };

      const onScroll = () => {
        if (scrollFrame) return;
        scrollFrame = requestAnimationFrame(() => {
          scrollFrame = 0;
          bag.scroll(window.scrollY, sectionProgress());
        });
      };

      // Touch: a tap hits from the side you tapped. The mouse gets the
      // glove instead (below), which throws its own punches.
      const onPointer = (e: PointerEvent) => {
        if (e.pointerType === 'mouse' && detachGlove) return;
        const rect = box.getBoundingClientRect();
        const side = e.clientX - rect.left < bag.screenTarget().x ? -1 : 1;
        bag.punch(side, 1.2);
      };

      const glove = gloveRef.current;
      const detachGlove =
        glove && window.matchMedia('(hover: hover) and (pointer: fine)').matches
          ? attachGloveCursor({
              box,
              glove,
              bag,
              width: GLOVE_W,
              height: GLOVE_H,
              reach: GLOVE_REACH,
            })
          : null;

      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          sync();
        },
        { rootMargin: '100px 0px' },
      );
      io.observe(box);

      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', sync);
      box.addEventListener('pointerdown', onPointer);

      bag.scroll(window.scrollY, sectionProgress());
      sync();
      setState('ready');

      cleanup = () => {
        io.disconnect();
        ro.disconnect();
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', sync);
        box.removeEventListener('pointerdown', onPointer);
        detachGlove?.();
        if (scrollFrame) cancelAnimationFrame(scrollFrame);
        bag.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [sectionId]);

  return (
    <div ref={boxRef} aria-hidden="true" className="absolute inset-0 cursor-pointer select-none">
      {state !== 'ready' && <SceneFallback />}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          state === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={gloveRef}
        className="pointer-events-none absolute top-0 left-0 z-10 opacity-0 transition-opacity duration-150 will-change-transform"
        style={{ width: GLOVE_W, height: GLOVE_H }}
      >
        <GloveSvg />
      </div>
    </div>
  );
}
