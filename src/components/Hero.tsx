import { ArrowDown } from 'lucide-react';
import Image from 'next/image';
import { mapsUrl, site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';

/**
 * Photo-led hero: a diamond-cut wheel on the right, text over the dark left.
 * The 3D wheel waits further down so this section paints first.
 */
export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-[clamp(5rem,11svh,7rem)] pb-[clamp(5.5rem,9svh,6rem)] lg:pb-[clamp(2rem,6svh,5rem)]"
    >
      {/* Full-bleed photo: wheel sits on the right, the dark left half carries the text */}
      <Image
        src="/hero/roda-diamantada-azul.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[78%_center] max-lg:opacity-55"
      />
      <div className="from-ink via-ink/75 max-lg:via-ink/60 pointer-events-none absolute inset-0 -z-10 bg-linear-to-r to-transparent" />
      <div className="from-ink pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-linear-to-t to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <p className="eyebrow text-accent">
          Centro automotivo · {site.address.district}, {site.address.city}
        </p>

        <h1
          id="hero-title"
          className="display mt-[2.2svh] max-w-4xl text-[clamp(2.5rem,min(10.5vw,12.5svh),9rem)]"
        >
          Roda torta, riscada ou oxidada?
          <span className="text-accent block">A gente recupera.</span>
        </h1>

        <p className="text-mute mt-[2.6svh] max-w-xl text-base leading-relaxed sm:text-lg">
          Conserto de rodas de{' '}
          <strong className="text-chrome font-semibold">liga e de ferro</strong>, de carro e de
          moto, com <strong className="text-chrome font-semibold">diamantação</strong>. E mais:
          suspensão, freios, troca de óleo e alinhamento no mesmo endereço.
        </p>

        <div className="mt-[3.4svh] flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-ink hover:bg-accent-soft inline-flex min-h-13 items-center gap-2.5 rounded-full px-7 font-semibold transition-colors"
          >
            <WhatsAppIcon />
            Pedir orçamento no WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a
            href="#restauracao"
            className="border-line-bright text-chrome hover:border-chrome inline-flex min-h-13 items-center gap-2 rounded-full border px-6 font-medium transition-colors"
          >
            Veja como restauramos
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="text-mute mt-[3.4svh] text-sm">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-chrome underline-offset-4 hover:underline"
          >
            Bem avaliado no Google
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
