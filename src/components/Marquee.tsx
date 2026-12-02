'use client';

import { Nut } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { marqueeItems } from '@/config/site.config';
import { prefersReducedMotion } from '@/lib/useParallax';

const BASE_SPEED = 48; // px per second, to the left

/**
 * Ticker between the dark band and the product grid. It drifts on its own, but
 * the page's scroll pushes it: scrolling down speeds it up, scrolling up makes
 * it run backwards, and it leans (skew) with the speed, like a ribbon being
 * pulled. Reduced motion: static strip.
 */
export function Marquee() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const row = [...marqueeItems, ...marqueeItems];

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track || prefersReducedMotion()) return;

    let frame = 0;
    let running = false;
    let offset = 0;
    let velocity = 0; // smoothed scroll px per frame
    let lastY = window.scrollY;
    let last = performance.now();

    const tick = (now: number) => {
      frame = 0;
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const y = window.scrollY;
      velocity += (y - lastY - velocity) * 0.12;
      lastY = y;

      const half = track.scrollWidth / 2;
      offset += BASE_SPEED * dt + velocity * 1.4;
      offset = ((offset % half) + half) % half;
      const skew = Math.max(-14, Math.min(14, -velocity * 0.45));
      track.style.transform = `translate3d(${-offset}px,0,0) skewX(${skew}deg)`;
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          last = performance.now();
          lastY = window.scrollY;
          frame = requestAnimationFrame(tick);
        } else if (!entry.isIntersecting) {
          running = false;
          if (frame) cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { rootMargin: '100px 0px' },
    );
    observer.observe(wrap);
    return () => {
      observer.disconnect();
      running = false;
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="bg-leaf text-chestnut overflow-hidden py-4"
      style={{ maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)' }}
    >
      <div ref={trackRef} className="flex w-max gap-10 whitespace-nowrap will-change-transform">
        {[...row, ...row].map((item, i) => (
          <span key={i} className="display flex items-center gap-10 text-2xl">
            {item}
            <Nut className="h-5 w-5" />
          </span>
        ))}
      </div>
    </div>
  );
}
