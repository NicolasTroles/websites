import { ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { whatsappLink } from '@/config/site.config';
import { bodywork, bodyworkWhatsappMessage } from '@/config/services';
import { WhatsAppIcon } from './Brand';
import { Reveal } from './Reveal';

/**
 * Funilaria e martelinho de ouro. No price table on purpose: neither can be
 * quoted without seeing the car, so the section says so and sends the visitor
 * to book an in-person evaluation.
 */
export function Bodywork() {
  return (
    <section
      id="funilaria"
      aria-labelledby="funilaria-title"
      className="border-line bg-carbon/60 border-y py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow text-neon">Funilaria e martelinho de ouro</p>
          <Reveal variant="wipe">
            <h2
              id="funilaria-title"
              className="font-display mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[1.08] font-semibold tracking-tight text-balance"
            >
              Amassou? A gente tira.
            </h2>
          </Reveal>
          <p className="text-haze mt-5 text-lg leading-relaxed text-pretty">
            Funilaria e martelinho de ouro para o carro voltar a ter a lataria como era antes do
            amassado.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 lg:grid-cols-2">
          {bodywork.map((item, i) => (
            <li key={item.id} className="min-w-0">
              <Reveal delay={i * 80} className="h-full [&>*]:h-full">
                <article className="border-line bg-carbon flex h-full flex-col rounded-3xl border p-7 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {item.name}
                  </h3>
                  <p className="text-haze mt-4 leading-relaxed">{item.summary}</p>

                  <div className="mt-7 grid gap-7 sm:grid-cols-2">
                    <div>
                      <h4 className="eyebrow text-neon">Quando procurar</h4>
                      <ul className="mt-3 space-y-2.5">
                        {item.signs.map((sign) => (
                          <li key={sign} className="flex gap-2.5 text-[15px] leading-snug">
                            <span
                              aria-hidden="true"
                              className="bg-neon mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            />
                            {sign}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="eyebrow text-neon">O que fazemos</h4>
                      <ul className="mt-3 space-y-2.5">
                        {item.does.map((line) => (
                          <li key={line} className="flex gap-2.5 text-[15px] leading-snug">
                            <Check
                              className="text-neon mt-0.5 h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="border-neon/40 bg-carbon-lift mt-6 flex flex-col gap-6 rounded-3xl border p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-5">
              <ClipboardCheck
                className="text-neon mt-1 hidden h-9 w-9 shrink-0 sm:block"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  Só com o carro aqui a gente fecha
                </p>
                <p className="text-haze mt-2 max-w-2xl leading-relaxed">
                  Cada amassado é diferente. O tamanho, o lugar e o estado da pintura mudam o
                  serviço, então a avaliação é presencial: você traz o carro, a gente olha e diz o
                  que dá para fazer. Chame no WhatsApp para combinar o dia.
                </p>
              </div>
            </div>
            <a
              href={whatsappLink(bodyworkWhatsappMessage('Funilaria / Martelinho de ouro'))}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-neon text-neon-ink hover:bg-neon-soft inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-full px-6 font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Marcar avaliação
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
