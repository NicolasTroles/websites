'use client';

import Image from 'next/image';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

/**
 * Full-bleed hero background. Set HERO_SRC (a file in /public) to show the
 * real photo; until then only the dark gradient renders, plus a small chip
 * with the image prompt and size.
 *
 * Image spec: 2560 x 1440 px (16:9), JPG/WebP, subject on the RIGHT 45% of the
 * frame, calm dark space on the LEFT 55% (the headline sits there).
 */
const HERO_SRC: string | undefined = '/brand/hero.webp';

const PROMPT =
  'Wide cinematic editorial photo, 16:9, of a rustic natural-products shop counter. ALL the subject matter on the right 45% of the frame: wooden scoops and open kraft bags overflowing with Brazil nuts, cashews, almonds and pumpkin seeds, glass jars of loose-leaf tea and dried herbs, a small gift basket with a ribbon. The left 55% is calm, dark, out-of-focus chestnut-brown wood and shadow with room for a headline. Soft golden window light from the right, deep chestnut brown and fresh leaf green accents, shallow depth of field, photorealistic, no text, no people.';

export function HeroImage() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the prompt is still in the page source.
    }
  };

  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 z-0">
        {HERO_SRC && (
          <Image
            src={HERO_SRC}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[80%_center]"
          />
        )}
        {/* Veil: keeps the headline readable; stronger on phones, where the text spans the width. */}
        <div className="from-chestnut via-chestnut/70 max-lg:bg-chestnut/55 absolute inset-0 bg-gradient-to-r to-transparent" />
        <div className="to-chestnut absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent" />
      </div>
      {!HERO_SRC && (
        <button
          type="button"
          onClick={copy}
          className="border-line-bright text-mute hover:text-cream absolute right-4 bottom-4 z-20 inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-bold max-lg:hidden"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {copied ? 'Prompt copiado' : 'Foto do banner: copiar prompt (2560×1440)'}
        </button>
      )}
    </>
  );
}
