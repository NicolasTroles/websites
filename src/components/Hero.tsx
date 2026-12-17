import { ArrowDown, MousePointerClick } from 'lucide-react';
import { site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';
import Scene from './Scene';

export function Hero() {
  return (
    <section
      id="topo"
      className="bg-ink relative isolate overflow-hidden pt-18"
      aria-labelledby="hero-title"
    >
      {/* Spot of light from above and print texture. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_72%_18%,#1d3070_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="halftone text-chalk/[0.07] absolute top-0 right-0 -z-10 h-2/3 w-1/2 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
      />

      {/* Giant outlined word sliding against the scroll. */}
      <Parallax
        axis="x"
        speed={-0.45}
        className="pointer-events-none absolute top-[14%] -left-[6%] -z-10 select-none"
      >
        <p
          aria-hidden="true"
          className="font-display type-outline text-chalk/[0.14] text-[38vw] leading-none whitespace-nowrap lg:text-[26vw]"
        >
          BOXE BOXE
        </p>
      </Parallax>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="flex flex-col justify-center pt-10 pb-4 lg:py-20">
          <p className="text-red-bright text-xs font-bold tracking-[0.3em] uppercase sm:text-sm">
            Treino de boxe · Desde {site.foundedYear}
          </p>
          <h1
            id="hero-title"
            className="font-display mt-5 text-[16vw] leading-[0.88] uppercase sm:text-[11vw] lg:text-[6.8rem]"
          >
            <span className="block">Guarda alta,</span>{' '}
            <span className="text-red block">queixo baixo.</span>
          </h1>
          <p className="text-mist mt-7 max-w-xl text-lg leading-relaxed">
            Turma às 7h, às 18h e às 19h, de segunda a sexta, e personal com horário marcado. Boxe e
            condicionamento físico com o professor do lado corrigindo a sua guarda.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red hover:bg-red-deep inline-flex min-h-14 items-center justify-center gap-3 px-7 font-bold tracking-wider uppercase transition-colors duration-200"
            >
              <WhatsAppIcon />
              Marcar primeira aula
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
            <a
              href="#horarios"
              className="border-chalk/30 hover:border-chalk inline-flex min-h-14 items-center justify-center gap-2 border-2 px-7 font-bold tracking-wider uppercase transition-colors duration-200"
            >
              Ver horários
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="text-mist mt-6 flex items-center gap-2 text-sm">
            <span className="bg-chalk text-ink px-2 py-0.5 text-xs font-bold tracking-wider uppercase">
              Wellhub
            </span>
            Aceita Wellhub e Gympass a partir do plano Silver.
          </p>
        </div>

        <div className="relative h-[68svh] min-h-[420px] lg:h-auto">
          <Scene heroId="topo" />
          <p className="text-mist/80 pointer-events-none absolute right-2 bottom-8 hidden items-center gap-2 text-xs tracking-widest uppercase lg:flex">
            <MousePointerClick className="h-4 w-4" aria-hidden="true" />
            Role a página ou bata com a luva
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
