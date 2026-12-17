'use client';

import Image from 'next/image';
import { useState } from 'react';

type PhotoProps = {
  src: string;
  alt: string;
  /** English prompt for an image generator; shown only while `src` is empty. */
  prompt: string;
  caption: string;
  className?: string;
  sizes?: string;
  tone?: 'light' | 'dark';
};

/**
 * Photo, or the placeholder that holds its place until the client sends one.
 * The placeholder keeps the same box, says what goes there and carries a
 * ready prompt for an image generator.
 */
export function Photo({
  src,
  alt,
  prompt,
  caption,
  className = '',
  sizes,
  tone = 'light',
}: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the prompt is still readable in the details.
    }
  };

  const dark = tone === 'dark';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden border-2 border-dashed p-5 ${
        dark ? 'border-chalk/25 bg-navy text-chalk' : 'border-ink/25 bg-paper-deep text-ink'
      } ${className}`}
    >
      <div aria-hidden="true" className="halftone absolute inset-0 opacity-[0.08]" />
      <p className="font-display relative text-2xl leading-none uppercase">Aqui vai uma foto</p>
      <div className="relative">
        <p className={`text-sm ${dark ? 'text-mist' : 'text-ink-soft'}`}>{caption}</p>
        {prompt && (
          <details className="mt-3 text-sm">
            <summary
              className={`cursor-pointer font-semibold ${dark ? 'text-red-bright' : 'text-red-deep'}`}
            >
              Prompt para gerar a imagem
            </summary>
            <p className={`mt-2 text-xs leading-relaxed ${dark ? 'text-mist' : 'text-ink-soft'}`}>
              {prompt}
            </p>
            <button
              type="button"
              onClick={copy}
              className={`mt-2 min-h-10 px-4 text-xs font-bold tracking-wider uppercase ${
                dark ? 'bg-chalk text-ink' : 'bg-ink text-paper'
              }`}
            >
              {copied ? 'Copiado' : 'Copiar prompt'}
            </button>
          </details>
        )}
      </div>
    </div>
  );
}
