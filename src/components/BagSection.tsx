import { MousePointerClick } from 'lucide-react';
import { whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';
import { Reveal } from './Reveal';
import Scene from './Scene';

/** The three.js heavy bag, with the glove cursor, between two sections. */
export function BagSection() {
  return (
    <section
      id="saco"
      aria-labelledby="saco-title"
      className="bg-ink relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_70%_30%,#1d3070_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="halftone text-chalk/[0.07] absolute top-0 right-0 -z-10 h-2/3 w-1/2 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
      />

      {/* Giant outlined word sliding against the scroll. */}
      <Parallax
        axis="x"
        speed={-0.45}
        className="pointer-events-none absolute top-[18%] -left-[6%] -z-10 select-none"
      >
        <p
          aria-hidden="true"
          className="font-display type-outline text-chalk/[0.14] text-[38vw] leading-none whitespace-nowrap lg:text-[26vw]"
        >
          BOXE BOXE
        </p>
      </Parallax>

      <div className="mx-auto grid max-w-7xl gap-4 px-5 pt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:px-8 lg:pt-0">
        <div className="flex flex-col justify-center lg:py-24">
          <Reveal variant="wipe">
            <h2
              id="saco-title"
              className="font-display text-6xl leading-[0.92] uppercase sm:text-7xl"
            >
              Solta <span className="text-red">a mão</span>
            </h2>
          </Reveal>
          <Reveal className="text-mist mt-6 max-w-md text-lg leading-relaxed">
            <p>
              Passe a luva em volta do saco e clique para bater. No celular, toque no saco. Aqui o
              saco é de mentira. No estúdio tem vários, de pesos diferentes, esperando você.
            </p>
          </Reveal>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red hover:bg-red-deep mt-8 inline-flex min-h-14 items-center justify-center gap-3 self-start px-7 font-bold tracking-wider uppercase transition-colors duration-200"
          >
            <WhatsAppIcon />
            Quero treinar
            <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
          </a>
        </div>

        <div className="relative h-[64svh] min-h-[420px] lg:mt-16 lg:h-[80svh] lg:max-h-[820px]">
          <Scene sectionId="saco" />
          <p className="text-mist/80 pointer-events-none absolute right-2 bottom-8 hidden items-center gap-2 text-xs tracking-widest uppercase lg:flex">
            <MousePointerClick className="h-4 w-4" aria-hidden="true" />
            Clique no saco para bater
          </p>
        </div>
      </div>

      {/* Ring ropes along the bottom edge. */}
      <Parallax speed={0.08} className="pointer-events-none relative z-10">
        <div aria-hidden="true" className="space-y-2 pb-2">
          <div className="bg-red h-1.5 shadow-[0_2px_0_rgba(0,0,0,0.35)]" />
          <div className="bg-chalk h-1.5 shadow-[0_2px_0_rgba(0,0,0,0.35)]" />
          <div className="bg-navy-soft h-1.5 shadow-[0_2px_0_rgba(0,0,0,0.35)]" />
        </div>
      </Parallax>
    </section>
  );
}
