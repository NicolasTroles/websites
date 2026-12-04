'use client';

import Image from 'next/image';
import { useId, useState } from 'react';

type BeforeAfterProps = {
  before: string;
  after: string;
  alt: string;
  title: string;
  /** Images above the fold load eagerly; the rest are lazy. */
  priority?: boolean;
  sizes: string;
};

/**
 * Drag-to-compare slider. The native range input does the work, so mouse,
 * touch and keyboard (arrows, Home/End) all behave, and screen readers get a
 * real control. touch-action: pan-y keeps vertical page scroll working.
 */
export function BeforeAfter({ before, after, alt, title, priority, sizes }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <div
      className="compare relative aspect-[9/8] w-full overflow-hidden rounded-2xl select-none"
      style={{ '--pos': `${pos}%` } as React.CSSProperties}
    >
      <Image
        src={after}
        alt={`Depois: ${alt}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      <div className="compare-before absolute inset-0" aria-hidden="true">
        <Image
          src={before}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>

      <span className="bg-ink/80 text-chrome absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm">
        Antes
      </span>
      <span className="bg-accent text-ink absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold tracking-widest uppercase">
        Depois
      </span>

      <div
        aria-hidden="true"
        className="compare-handle pointer-events-none absolute inset-y-0 w-0.5 bg-white/90"
      >
        <span className="bg-accent text-ink absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-lg ring-4 ring-black/30">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        {`Comparar antes e depois: ${title}`}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${pos}% do antes visível`}
        className="absolute inset-0 h-full w-full cursor-ew-resize [touch-action:pan-y] opacity-0"
      />
    </div>
  );
}
