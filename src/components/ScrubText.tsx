'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/useParallax';

type Word = { w: string; em?: boolean };

/**
 * Paragraph whose words light up one by one as you scroll through it (and dim
 * again going back up). All the text is in the HTML at full strength for
 * crawlers, screen readers, no-JS and reduced motion; the dimming only exists
 * once JS has marked the element `data-scrub`.
 */
export function ScrubText({ words, className = '' }: { words: Word[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    el.dataset.scrub = 'on';
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the paragraph's top is at 85% of the viewport, 1 when its bottom
      // reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45 - rect.height;
      const p = (start - rect.top) / Math.max(1, start - end);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3));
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
      delete el.dataset.scrub;
    };
  }, []);

  return (
    <p ref={ref} className={`scrub ${className}`} style={{ ['--n' as string]: words.length }}>
      {words.map(({ w, em }, i) => (
        <span
          key={i}
          className={`scrub-word ${em ? 'text-leaf' : ''}`}
          style={{ ['--i' as string]: i }}
        >
          {w}{' '}
        </span>
      ))}
    </p>
  );
}
