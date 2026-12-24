import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { consultations } from '@/config/content';
import {
  consultationUrl,
  requestPath,
  site,
  whatsappHelpUrl,
  whatsappUrl,
} from '@/config/site.config';
import { Scene } from './Scene';
import { TarotCard } from './TarotCard';
import { WhatsAppButton } from './WhatsAppButton';

const FAN = [-3, -2, -1, 1, 2, 3];
/** Static cards step aside once the WebGL scene is running. */
const STATIC = 'transition-opacity duration-500 group-data-[live=true]/scene:opacity-0';
const PANEL =
  'shell relative grid min-h-svh grid-rows-[40svh_auto] content-start gap-y-4 pt-18 pb-24 lg:grid-cols-[1fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-x-12 lg:pb-0';

/**
 * Hero and consultations as a single tarot reading: the canvas is pinned while
 * the panels scroll over it, and each panel turns one card.
 */
export function Reading() {
  return (
    <div data-scene-track className="group/scene relative overflow-x-clip">
      <div className="absolute inset-0">
        <div className="table-light sticky top-0 h-svh overflow-hidden">
          <Scene />
        </div>
      </div>

      <section data-scene-panel className={PANEL}>
        <div
          aria-hidden="true"
          className={`relative h-full lg:order-2 lg:h-[min(70svh,42vw)] ${STATIC}`}
        >
          {FAN.map((i) => (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center"
              style={{ transform: `rotate(${i * 7}deg)`, transformOrigin: '50% 130%' }}
            >
              <TarotCard name="back" sizes="240px" eager className="h-[62%] w-auto" />
            </div>
          ))}
          <div className="absolute inset-0 flex -translate-y-[6%] items-center justify-center">
            <TarotCard name="star" sizes="260px" eager className="h-[66%] w-auto" />
          </div>
        </div>
        <div className="max-lg:text-center">
          <h1 className="text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[1.02]">{site.brand}</h1>
          <p className="mx-auto mt-5 max-w-[29rem] text-[clamp(1.1875rem,1.6vw,1.4375rem)] leading-normal lg:mx-0 lg:mt-7 lg:max-xl:max-w-[23rem]">
            Consultas canalizadas de tarot com {site.person}, para o seu relacionamento, a sua vida
            profissional e financeira e o seu desenvolvimento pessoal.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 max-lg:justify-center lg:mt-9">
            <WhatsAppButton href={whatsappUrl} className="max-lg:hidden">
              Solicitar consulta
            </WhatsAppButton>
            <a href="#consultas" className="link-line inline-flex min-h-11 items-center gap-2">
              Ver as consultas
              <ArrowDown className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="consultas" aria-labelledby="consultas-titulo" className="relative scroll-mt-0">
        <h2 id="consultas-titulo" className="sr-only">
          Consultas de tarot
        </h2>
        {consultations.map((item) => (
          <article key={item.id} id={item.id} data-scene-panel className={`${PANEL} scroll-mt-0`}>
            <div
              className={`flex h-full items-center justify-center lg:order-2 lg:h-[min(74svh,52vw)] ${STATIC}`}
            >
              <TarotCard
                name={item.card}
                alt={item.cardAlt}
                sizes="(min-width: 1024px) 380px, 220px"
                className="h-[84%] w-auto lg:h-full"
              />
            </div>
            <div className="max-lg:text-center">
              <h3 className="text-[clamp(2.5rem,5.2vw,4.5rem)]">{item.title}</h3>
              <p className="text-gold mt-4 text-[clamp(1.25rem,1.8vw,1.5625rem)] leading-snug lg:mt-6">
                {item.lead}
              </p>
              <p className="mx-auto mt-3 max-w-[32rem] lg:mx-0">{item.text}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 max-lg:justify-center lg:mt-8">
                <WhatsAppButton href={consultationUrl(item.title)}>
                  Quero esta consulta
                </WhatsAppButton>
                <Link
                  href={requestPath}
                  className="link-line inline-flex min-h-11 items-center max-lg:hidden"
                >
                  Como solicitar
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section
        data-scene-panel
        aria-labelledby="escolher-titulo"
        className="shell relative flex min-h-svh flex-col items-center gap-6 pt-26 pb-28 text-center max-lg:justify-end lg:pt-28"
      >
        <div
          aria-hidden="true"
          className={`flex w-full max-w-4xl items-center justify-center gap-[3%] lg:order-2 lg:mt-6 ${STATIC}`}
        >
          {consultations.map((item) => (
            <TarotCard key={item.id} name={item.card} sizes="220px" className="w-[21%]" />
          ))}
        </div>
        <div>
          <h2 id="escolher-titulo" className="text-[clamp(2.25rem,4.4vw,3.75rem)]">
            Não sabe qual escolher?
          </h2>
          <p className="mx-auto mt-4 max-w-[36rem]">
            Me conte a situação pelo WhatsApp antes de contratar e eu indico a consulta que combina
            com ela.
          </p>
          <WhatsAppButton href={whatsappHelpUrl} className="mt-6">
            Pedir ajuda para escolher
          </WhatsAppButton>
        </div>
      </section>
    </div>
  );
}
