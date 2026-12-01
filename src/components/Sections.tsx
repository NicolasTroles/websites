import {
  ArrowUpRight,
  Microwave,
  Plus,
  Refrigerator,
  Snowflake,
  WashingMachine,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import { applianceNames, faqs, services, type ApplianceId } from '@/config/content';
import { whatsappUrl } from '@/config/site.config';
import { Bolt } from './Brand';
import { Reveal } from './Reveal';

const icons: Record<ApplianceId, LucideIcon> = {
  geladeira: Refrigerator,
  freezer: Snowflake,
  lavadora: WashingMachine,
  secadora: Wind,
  microondas: Microwave,
};

/** Orange ticker with the five appliances. The second copy is hidden from assistive tech. */
export function Marquee() {
  const row = applianceNames.map((name) => (
    <li key={name} className="flex shrink-0 items-center gap-8 pr-8">
      <span className="display text-ink text-3xl tracking-[-0.03em] sm:text-4xl">{name}</span>
      <Bolt className="text-ink/70 h-6 w-6" />
    </li>
  ));

  return (
    <div className="bg-volt overflow-hidden py-4" aria-label="Aparelhos que o Donizete conserta">
      <div className="marquee-track flex w-max">
        <ul className="flex shrink-0">{row}</ul>
        <ul className="flex shrink-0" aria-hidden="true">
          {row}
        </ul>
      </div>
    </div>
  );
}

// Bento: one tall dark card, one icy, two white, one orange — each appliance
// gets its own surface so the grid reads as five separate machines.
const cardStyle: Record<ApplianceId, string> = {
  geladeira:
    'bg-ink text-cream lg:row-span-2 lg:min-h-[34rem] [--sub:var(--color-mute)] [--chip:var(--color-bench-lift)] [--accent:var(--color-volt)]',
  freezer:
    'bg-[#cfe9f4] text-frost-ink [--sub:var(--color-frost-mute)] [--chip:rgb(255_255_255/0.6)] [--accent:#0b5d80]',
  lavadora:
    'bg-white text-frost-ink [--sub:var(--color-frost-mute)] [--chip:var(--color-frost)] [--accent:var(--color-volt-deep)]',
  secadora:
    'bg-volt text-ink [--sub:rgb(20_17_15/0.82)] [--chip:rgb(20_17_15/0.1)] [--accent:var(--color-ink)]',
  microondas:
    'bg-white text-frost-ink [--sub:var(--color-frost-mute)] [--chip:var(--color-frost)] [--accent:var(--color-volt-deep)]',
};

export function Appliances() {
  return (
    <section
      id="aparelhos"
      aria-labelledby="aparelhos-titulo"
      className="bg-frost text-frost-ink py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="tag text-volt-deep">Aparelhos atendidos</p>
          <h2
            id="aparelhos-titulo"
            className="display mt-4 text-[clamp(2.2rem,5vw,4rem)] text-balance"
          >
            Cinco aparelhos de casa. Um técnico só.
          </h2>
          <p className="text-frost-mute mt-5 text-lg leading-relaxed text-pretty">
            Se o aparelho é de refrigeração ou uma máquina residencial, o Donizete olha. Veja o que
            ele costuma resolver em cada um.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {services.map((service, i) => {
            const Icon = icons[service.id];
            return (
              <li
                key={service.id}
                className={`flex ${service.id === 'geladeira' ? 'lg:row-span-2' : ''}`}
              >
                <Reveal variant="rise" delay={i * 70} className="flex w-full">
                  <article
                    className={`relative flex w-full flex-col overflow-hidden rounded-[1.75rem] p-7 sm:p-8 ${cardStyle[service.id]}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="tag text-(--sub)">
                        {String(i + 1).padStart(2, '0')} / 05
                      </span>
                      <Icon
                        className={`text-(--accent) ${service.id === 'geladeira' ? 'h-16 w-16' : 'h-10 w-10'}`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      className={`display mt-auto pt-12 ${service.id === 'geladeira' ? 'text-5xl' : 'text-3xl'}`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-(--sub)">{service.text}</p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="rounded-full bg-(--chip) px-3 py-1.5 text-sm font-medium"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex min-h-11 items-center gap-1.5 self-start font-semibold underline decoration-current/40 underline-offset-4 transition-[text-decoration-color] hover:decoration-current"
                    >
                      Pedir orçamento
                      <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
                      <span className="sr-only">
                        para {service.title.toLowerCase()} no WhatsApp (abre em nova aba)
                      </span>
                    </a>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="bg-frost-deep text-frost-ink py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="tag text-volt-deep">Dúvidas frequentes</p>
          <h2
            id="duvidas-titulo"
            className="display mt-4 text-[clamp(2.1rem,4.6vw,3.5rem)] text-balance"
          >
            Antes de chamar, vale saber.
          </h2>
          <p className="text-frost-mute mt-5 max-w-md text-lg leading-relaxed text-pretty">
            Não achou a sua dúvida? Pergunte direto no WhatsApp.
          </p>
        </Reveal>

        <Reveal>
          <div className="divide-frost-line border-frost-line divide-y border-y">
            {faqs.map((faq) => (
              <details key={faq.q} name="faq" className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus
                    className="faq-plus text-volt-deep h-6 w-6 shrink-0 transition-transform duration-300"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-frost-mute pb-6 text-lg leading-relaxed text-pretty">{faq.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
