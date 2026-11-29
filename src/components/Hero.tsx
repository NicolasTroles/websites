import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { mapsUrl, site, whatsappUrl } from '@/config/site.config';
import { Stars, WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';

/**
 * Full-bleed hero: the car photo is the background, pinned to the right; the
 * left side of the photo is empty dark space, deepened by a gradient so the
 * text always has contrast. The h1 is plain text and stays the LCP candidate
 * for text paint; the photo loads with priority.
 */
export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden pt-18"
    >
      {/* Background photo — subject on the right, drifts slowly. */}
      <Parallax
        speed={0.1}
        className="absolute inset-x-0 -top-[6%] -bottom-[6%] -z-20 lg:top-auto lg:bottom-0 lg:h-[88%]"
      >
        <Image
          src="/brand/hero.webp"
          alt="Sedan esportivo cinza escuro com pintura polida e faróis em ciano, dentro de um estúdio de estética automotiva à noite"
          fill
          priority
          sizes="100vw"
          // Mobile: cover. Desktop: contain pinned bottom-right, so the whole
          // car reads smaller/farther; the top edge melts into the page.
          className="object-cover object-[75%_center] lg:[mask-image:linear-gradient(to_bottom,transparent,#000_22%)] lg:object-contain lg:object-right-bottom"
        />
      </Parallax>
      {/* Contrast: solid on the text side, fading out over the car. */}
      <div
        aria-hidden="true"
        className="from-night via-night/90 max-lg:from-night/80 max-lg:via-night/70 max-lg:to-night/40 absolute inset-0 -z-10 bg-gradient-to-r via-45% to-transparent"
      />
      <div
        aria-hidden="true"
        className="from-night/90 to-night/50 absolute inset-0 -z-10 bg-gradient-to-t via-transparent"
      />

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center px-4 py-14 sm:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-neon flex items-center gap-3">
            <span className="bg-neon glow inline-block h-1.5 w-1.5 shrink-0 rounded-full" />
            Estética automotiva ·{' '}
            <span className="hidden sm:inline">{site.address.district}, </span>
            {site.address.city}
          </p>

          <h1
            id="hero-title"
            className="font-display mt-6 text-[clamp(2.35rem,6.4vw,5.25rem)] leading-[1.02] font-semibold tracking-tight text-balance"
          >
            Brilho de <span className="text-neon">vitrine</span>, do motor ao farol.
          </h1>

          <p className="text-haze mt-7 max-w-xl text-lg leading-relaxed text-pretty">
            Lavagem detalhada, higienização interna, vitrificação e restauração de faróis. Mande o
            modelo e o ano do seu carro e receba o orçamento pelo WhatsApp.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-neon text-neon-ink glow hover:bg-neon-soft inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 font-semibold transition-colors"
            >
              <WhatsAppIcon />
              Pedir orçamento
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
            <a
              href="#servicos"
              className="border-line-bright text-frost hover:border-frost inline-flex min-h-13 items-center justify-center rounded-full border px-7 font-medium transition-colors"
            >
              Ver serviços
            </a>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-haze hover:text-frost mt-10 inline-flex min-h-11 items-center gap-3 text-sm transition-colors"
          >
            <Stars className="text-neon" />
            <span>
              <strong className="text-frost font-semibold">{site.rating.value}</strong> no Google ·{' '}
              {site.rating.count} avaliações
              <span className="sr-only"> (abre o Google Maps em nova aba)</span>
            </span>
          </a>
        </div>
      </div>

      <a
        href="#servicos"
        className="eyebrow text-haze hover:text-neon mx-auto mb-6 inline-flex min-h-11 items-center gap-2 transition-colors"
      >
        Role para ver
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
