'use client';

import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';

/**
 * Publishes page-wide scroll state to the <html> element, so CSS can react to
 * it without any component re-rendering:
 *   --scroll-p          0..1, how far down the page you are
 *   data-scroll-dir     'up' | 'down', the last direction of travel
 *   data-scrolled       'true' once you have left the very top
 * With reduced motion nothing is written: the header stays put, the bar stays
 * empty and the back-to-top ring is never shown.
 */
export function ScrollFx() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = document.documentElement;
    let frame = 0;
    let last = window.scrollY;
    let dir = 'up';

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      root.style.setProperty('--scroll-p', Math.min(1, Math.max(0, y / max)).toFixed(4));
      const dy = y - last;
      if (Math.abs(dy) > 3) {
        const next = dy > 0 ? 'down' : 'up';
        if (next !== dir) {
          dir = next;
          root.dataset.scrollDir = next;
        }
        last = y;
      }
      root.dataset.scrolled = y > 160 ? 'true' : 'false';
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
      delete root.dataset.scrollDir;
      delete root.dataset.scrolled;
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="scroll-bar" />
      <a href="#conteudo" aria-label="Voltar ao topo" className="to-top">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 19V5M5 12l7-7 7 7"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </>
  );
}
