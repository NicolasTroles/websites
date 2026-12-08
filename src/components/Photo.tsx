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
};

/**
 * Photo, or the placeholder that holds its place until the client sends one.
 * The placeholder keeps the same box, says what goes there and carries a
 * ready prompt for an image generator.
 */
export function Photo({ src, alt, prompt, caption, className = '', sizes }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  if (src && !failed) {
    return (
      <div className={`relative overflow-hidden rounded-3xl ${className}`}>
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
      // Clipboard blocked: the prompt is still visible in the details.
    }
  };

  return (
    <div
      className={`border-ink/25 bg-paper-deep flex flex-col justify-between rounded-3xl border-2 border-dashed p-6 ${className}`}
    >
      <p className="font-display text-ink text-3xl leading-none font-bold uppercase">
        Aqui vai uma foto
      </p>
      <div>
        <p className="text-ink-soft text-sm">{caption}</p>
        {prompt && (
          <details className="mt-3 text-sm">
            <summary className="text-copper cursor-pointer font-semibold">
              Prompt para gerar a imagem
            </summary>
            <p className="text-ink-soft mt-2 text-xs leading-relaxed">{prompt}</p>
            <button
              type="button"
              onClick={copy}
              className="bg-ink text-paper mt-2 min-h-10 rounded-full px-4 text-xs font-semibold"
            >
              {copied ? 'Copiado' : 'Copiar prompt'}
            </button>
          </details>
        )}
      </div>
    </div>
  );
}
