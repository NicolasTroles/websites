import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '@/config/content';
import { whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Reveal } from './Reveal';
import { ServiceArt } from './ServiceArt';

/**
 * The rest of what the shop does, one illustrated card per service: what it
 * is, the signs that you need it, and what is actually done. Wheel repair and
 * diamond cutting have their own sections, so they are not repeated here.
 */
export function Services() {
  const items = services.filter((s) => s.art);

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="bg-paper text-paper-ink py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal variant="face">
          <p className="eyebrow text-accent-deep">Outros serviços</p>
          <h2 id="servicos-title" className="display mt-3 max-w-3xl text-[clamp(2.6rem,6vw,5rem)]">
            Cuidamos do carro inteiro
          </h2>
          <p className="text-paper-mute mt-5 max-w-2xl text-lg leading-relaxed">
            Alinhamento, suspensão, freios, óleo, rodas e pneus. Tudo no mesmo endereço, no Bairro
            Alto.
          </p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((service, i) => (
            <li
              key={service.id}
              className={`min-w-0 ${i === items.length - 1 && items.length % 2 === 1 ? 'md:col-span-2' : ''}`}
            >
              <Reveal delay={(i % 2) * 80} className="h-full [&>*]:h-full">
                <article className="border-paper-line bg-chrome flex h-full flex-col overflow-hidden rounded-3xl border">
                  <div className="bg-paper-deep text-paper-ink flex items-center justify-between gap-6 px-7 py-6">
                    <div className="min-w-0">
                      <p className="text-accent-deep text-xs font-semibold tracking-widest">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="display mt-2 text-xl min-[360px]:text-2xl min-[420px]:text-3xl sm:text-4xl">
                        {service.title}
                      </h3>
                    </div>
                    <ServiceArt
                      kind={service.art!}
                      className="h-16 w-16 shrink-0 min-[360px]:h-20 min-[360px]:w-24 min-[420px]:h-24 min-[420px]:w-32 sm:h-28 sm:w-36"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-6 p-7">
                    <p className="text-paper-mute leading-relaxed">{service.text}</p>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <h4 className="eyebrow text-accent-deep">Quando procurar</h4>
                        <ul className="mt-3 space-y-2">
                          {service.signs?.map((sign) => (
                            <li key={sign} className="flex gap-2.5 text-[0.95rem] leading-snug">
                              <span
                                aria-hidden="true"
                                className="bg-accent-deep mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              />
                              {sign}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="eyebrow text-accent-deep">O que fazemos</h4>
                        <ul className="mt-3 space-y-2">
                          {service.does?.map((item) => (
                            <li key={item} className="flex gap-2.5 text-[0.95rem] leading-snug">
                              <Check
                                className="text-accent-deep mt-0.5 h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="bg-paper-ink text-chrome mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="display text-3xl sm:text-4xl">Não sabe o que o carro precisa?</p>
              <p className="text-mute mt-2 max-w-xl leading-relaxed">
                Conte o sintoma pelo WhatsApp, com o modelo e o ano do carro. A gente diz por onde
                começar.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-ink inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-6 font-semibold"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chamar no WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
