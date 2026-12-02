import { ArrowDown } from 'lucide-react';
import { site, whatsappUrl } from '@/config/site.config';
import { Stars, WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';
import { WheelGraphic } from './WheelGraphic';

/**
 * Type-led hero. The giant flat wheel and the outlined word are two parallax
 * layers moving at different speeds; the 3D wheel waits further down so this
 * section paints first (LCP is the headline text, never the canvas).
 */
export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-[clamp(5rem,11svh,7rem)] pb-[clamp(5.5rem,9svh,6rem)] lg:pb-[clamp(2rem,6svh,5rem)]"
    >
      {/* Layer 1 — outlined word, slides sideways slowly */}
      <Parallax speed={0.12} mode="x" className="absolute inset-x-0 top-[14%] -z-10">
        <p
          aria-hidden="true"
          className="display text-outline -ml-4 text-[34vw] leading-none whitespace-nowrap select-none"
        >
          Rodas
        </p>
      </Parallax>

      {/* Layer 2 — big wheel, drifts and turns with the scroll */}
      <Parallax
        speed={0.3}
        mode="spin"
        className="absolute top-1/2 -right-[28vmin] -z-10 h-[88vmin] w-[88vmin] -translate-y-1/2 opacity-90 max-lg:-right-[38vmin] max-lg:opacity-45"
      >
        <WheelGraphic className="h-full w-full" />
      </Parallax>
      <div className="from-ink via-ink/70 pointer-events-none absolute inset-0 -z-10 bg-linear-to-r to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <p className="eyebrow text-ember">
          Centro automotivo · {site.address.district}, {site.address.city}
        </p>

        <h1
          id="hero-title"
          className="display mt-[2.2svh] max-w-4xl text-[clamp(2.5rem,min(10.5vw,12.5svh),9rem)]"
        >
          Roda torta, riscada ou oxidada?
          <span className="text-ember block">A gente recupera.</span>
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
            className="bg-ember text-ink hover:bg-ember-soft inline-flex min-h-13 items-center gap-2.5 rounded-full px-7 font-semibold transition-colors"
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

        <p className="text-mute mt-[3.4svh] flex items-center gap-3 text-sm">
          <Stars className="text-ember" />
          <span>
            <strong className="text-chrome">{site.rating.value}</strong> no Google ·{' '}
            {site.rating.count} avaliações
          </span>
        </p>
      </div>
    </section>
  );
}
