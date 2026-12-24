import Image from 'next/image';
import type { CardName } from '@/config/content';

/** A drawn card as a flat image. The art comes from scripts/cards. */
export function TarotCard({
  name,
  alt = '',
  sizes,
  className = '',
  eager = false,
}: {
  name: CardName | 'back';
  alt?: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={`/cards/${name}.webp`}
      alt={alt}
      width={600}
      height={1040}
      sizes={sizes}
      // Already small webp files, and the 3D scene reuses the same download.
      unoptimized
      loading={eager ? 'eager' : 'lazy'}
      className={`${name === 'back' ? 'bg-wall-deep' : 'bg-paper'} rounded-[4%/2.3%] shadow-[0_18px_40px_-12px_rgb(8_22_16/0.65)] ${className}`}
    />
  );
}
