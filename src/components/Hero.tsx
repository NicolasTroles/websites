import { ArrowDown } from 'lucide-react';
import Image from 'next/image';
import { site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';

export function Hero() {
  return (
    <section
      id="topo"
      className="bg-ink relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-18"
      aria-labelledby="hero-title"
    >
      {/* Full photo on phones, the right half on desktop. Slow parallax. */}
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[58%]">
        <Parallax speed={0.18} className="absolute inset-x-0 -top-4 -bottom-24">
          <Image
            src="/fotos/banner.jpg"
            alt="Professor do Studio Billy Boxing segurando a manopla enquanto o aluno solta um soco"
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </Parallax>
        <div
          aria-hidden="true"
          className="from-ink via-ink/75 to-ink/10 lg:via-ink/35 absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="from-ink/70 absolute inset-x-0 top-0 h-40 bg-gradient-to-b to-transparent"
        />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-end px-5 pb-14 lg:items-center lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-red-bright text-xs font-bold tracking-[0.3em] uppercase sm:text-sm">
            Treino de boxe · Desde {site.foundedYear}
          </p>
          <h1
            id="hero-title"
            className="font-display mt-5 text-[16vw] leading-[0.88] uppercase sm:text-[11vw] lg:text-[7.4rem]"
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
              className="border-chalk/30 hover:border-chalk bg-ink/40 inline-flex min-h-14 items-center justify-center gap-2 border-2 px-7 font-bold tracking-wider uppercase backdrop-blur-sm transition-colors duration-200"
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
      </div>
    </section>
  );
}
