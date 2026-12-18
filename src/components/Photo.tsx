'use client';

import Image from 'next/image';
import { useState } from 'react';

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  tone?: 'light' | 'dark';
};

/**
 * Photo, or an empty box of the same size that holds its place until the
 * client sends one.
 */
export function Photo({ src, alt, className = '', sizes, tone = 'light' }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  const dark = tone === 'dark';

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border-2 border-dashed ${
        dark ? 'border-chalk/25 bg-navy' : 'border-ink/25 bg-paper-deep'
      } ${className}`}
    >
      <div className="halftone absolute inset-0 opacity-[0.08]" />
    </div>
  );
}
