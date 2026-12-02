'use client';

import Image from 'next/image';
import { Check, Copy, ImageIcon } from 'lucide-react';
import { useState } from 'react';

type PhotoProps = {
  /** Path inside /public. While empty, the component renders the placeholder. */
  src?: string;
  /** Alt text in Portuguese, describing the real photo. */
  alt: string;
  /** What goes here, in Portuguese — shown on the placeholder. */
  hint: string;
  /** English prompt for an AI image generator, matching this project's palette. */
  prompt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  /** Above-the-fold image: loads eagerly. */
  priority?: boolean;
};

/**
 * Photo slot. With `src` it renders a normal optimized image; without it, it
 * renders the placeholder at the same aspect ratio, with a ready-to-copy
 * prompt for generating a stand-in image. Swapping in the client's real photo
 * is just filling `src`.
 */
export function Photo({
  src,
  alt,
  hint,
  prompt,
  width,
  height,
  className = '',
  sizes,
  priority,
}: PhotoProps) {
  const [copied, setCopied] = useState(false);

  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the prompt is still selectable in the <details>.
    }
  };

  return (
    <div
      role="img"
      aria-label={`Espaço reservado: ${hint}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      className={`border-paper-line bg-paper-deep text-chestnut-2 relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden border-2 border-dashed p-5 text-center ${className}`}
    >
      <ImageIcon className="text-leaf-deep h-8 w-8" aria-hidden="true" />
      <p className="max-w-[26ch] text-sm font-semibold">{hint}</p>
      <details className="text-paper-mute max-w-full text-left text-xs">
        <summary className="text-leaf-deep cursor-pointer text-center font-bold">
          Prompt para gerar a imagem
        </summary>
        <p className="mt-2 leading-relaxed">{prompt}</p>
        <button
          type="button"
          onClick={copy}
          className="bg-chestnut-2 text-cream mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 font-bold"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {copied ? 'Copiado' : 'Copiar prompt'}
        </button>
      </details>
    </div>
  );
}
