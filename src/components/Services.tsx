import { Hammer, Layers, Mountain, Paintbrush, Grid2x2 } from 'lucide-react';
import { services } from '@/config/content';
import { Reveal } from './Reveal';

const icons = {
  assoalhos: Layers,
  acabamentos: Paintbrush,
  pedras: Mountain,
  mosaico: Grid2x2,
  reformas: Hammer,
} as const;

/** Bento grid: the two main services are large, the rest are small. */
const layout: Record<string, string> = {
  assoalhos: 'lg:col-span-4 lg:row-span-2 bg-wood text-paper on-dark',
  acabamentos: 'lg:col-span-2 bg-copper text-paper',
  pedras: 'lg:col-span-2 bg-paper-deep text-ink',
  mosaico: 'lg:col-span-3 bg-paper-deep text-ink',
  reformas: 'lg:col-span-3 border border-line text-ink',
};

export function Services() {
  return (
    <section id="servicos" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <Reveal>
        <p className="text-copper text-sm font-semibold tracking-wide uppercase">O que eu faço</p>
        <h2 className="font-display text-ink mt-3 max-w-3xl text-5xl leading-[0.95] font-bold uppercase sm:text-7xl">
          Do assoalho velho ao piso pronto
        </h2>
      </Reveal>

      <ul className="mt-14 grid gap-4 lg:auto-rows-[minmax(15rem,auto)] lg:grid-cols-6">
        {services.map((s, i) => {
          const Icon = icons[s.id];
          const big = s.id === 'assoalhos';
          return (
            <li
              key={s.id}
              className={`relative overflow-hidden rounded-3xl p-7 lg:p-9 ${layout[s.id]}`}
            >
              <Reveal delay={i * 60} className="flex h-full flex-col">
                <Icon className={big ? 'text-glow h-9 w-9' : 'h-8 w-8'} aria-hidden="true" />
                <h3
                  className={`font-display mt-5 leading-none font-bold uppercase ${big ? 'text-6xl sm:text-8xl' : 'text-4xl'}`}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-4 max-w-md leading-relaxed ${big ? 'text-paper/80 text-lg' : 'opacity-90'}`}
                >
                  {s.text}
                </p>
                {s.tags.length > 0 && (
                  <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-current/30 px-4 py-1.5 text-sm font-semibold"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
              {big && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="text-glow/15 pointer-events-none absolute -right-10 -bottom-10 h-72 w-72"
                >
                  <g fill="none" stroke="currentColor" strokeWidth="12">
                    <path d="M0 60 60 0M0 100 100 0M0 140 140 0M0 180 180 0M20 200 200 20M60 200 200 60M100 200 200 100" />
                  </g>
                </svg>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
