'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';

export type PhotoProps = {
  /** Path inside /public, e.g. '/fotos/farol-depois.webp'. Empty renders the placeholder. */
  src?: string;
  /** Descriptive alt text, in Portuguese. */
  alt: string;
  /** Placeholder notice (Portuguese): what real photo goes here. */
  guide?: string;
  /** Tailwind aspect class. Reserving the box up front avoids layout shift. */
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
};

/**
 * next/image wrapper that is also its own placeholder: with no `src` (or if
 * the file is missing) it keeps the same box and says which photo goes there.
 */
export function Photo({
  src,
  alt,
  guide = 'Aqui vai uma foto de um trabalho da ANG',
  aspect = 'aspect-[4/3]',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
  imgClassName = 'object-cover',
}: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`border-line-bright bg-carbon relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed text-center ${aspect} ${className}`}
      >
        <div className="max-w-[90%] px-3 py-5">
          <Camera className="text-neon mx-auto h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
          <p className="eyebrow text-neon mt-3 text-[10px]">
            {failed ? 'Arquivo não encontrado' : 'Foto aqui'}
          </p>
          <p className="text-frost mt-2 text-sm leading-relaxed">{guide}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl ${aspect} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
