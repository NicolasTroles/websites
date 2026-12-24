import Image from 'next/image';
import Link from 'next/link';
import { Play, Plus } from 'lucide-react';
import { faq, steps } from '@/config/content';
import { policiesPath, site } from '@/config/site.config';
import { Parallax } from './Parallax';
import { Reveal } from './Reveal';
import { TarotCard } from './TarotCard';

export function AboutTarot() {
  return (
    <section className="bg-paper text-ink overflow-clip py-24 lg:py-36">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_8fr] lg:gap-20">
        <Parallax speed={0.14} className="mx-auto w-44 lg:w-full lg:max-w-sm">
          <Image
            src="/images/logo.webp"
            alt="Símbolo da marca: uma chama que nasce de uma rosa dos ventos de oito pétalas"
            width={853}
            height={1171}
            sizes="(min-width: 1024px) 384px, 176px"
            className="w-full"
          />
        </Parallax>
        <div>
          <h2 className="text-[clamp(2rem,4.2vw,3.5rem)]">
            O tarot guia, auxilia e revela, mas nunca diz o que você deve fazer.
          </h2>
          <div className="mt-8 max-w-[62ch] space-y-5">
            <p>
              Cada tiragem de tarot narra uma história. Carrega sonhos, medos, desejos e
              expectativas, mostra aquilo que está na nossa frente e também aquilo que não queremos
              enxergar.
            </p>
            <p>
              A grande magia do tarot é trazer para a consciência o que precisamos saber para tomar
              as melhores decisões possíveis. Mas a decisão precisa ser sempre nossa, porque o
              aprendizado de vida é sempre nosso.
            </p>
            <p>
              Viva suas experiências de forma plena e conte com o tarot como um amigo de caminhada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const WAVE = [
  6, 11, 18, 9, 22, 14, 26, 17, 10, 21, 28, 15, 8, 19, 24, 12, 7, 16, 22, 11, 18, 9, 13, 6,
];

function AudioBubble({ length, played }: { length: string; played: number }) {
  return (
    <div className="bg-paper text-ink flex items-center gap-3 rounded-2xl rounded-tl-sm px-4 py-3">
      <Play className="fill-copper text-copper h-6 w-6 shrink-0" />
      <span className="flex h-8 flex-1 items-center gap-[3px]">
        {WAVE.map((height, i) => (
          <span
            key={i}
            className={`w-[3px] flex-1 rounded-full ${i < played ? 'bg-copper' : 'bg-copper/35'}`}
            style={{ height }}
          />
        ))}
      </span>
      <span className="text-base tabular-nums">{length}</span>
    </div>
  );
}

/** Numbered like the cards. */
export const NUMERALS = ['I', 'II', 'III', 'IV'];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-wall-deep py-24 lg:py-36">
      <div className="shell grid items-center gap-16 lg:grid-cols-[7fr_5fr] lg:gap-24">
        <div>
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)]">Da mensagem até a leitura</h2>
          <ol className="mt-10">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="border-paper/20 grid grid-cols-[3.5rem_1fr] border-t py-6 lg:grid-cols-[5rem_1fr]"
              >
                <span aria-hidden="true" className="font-display text-gold text-4xl leading-none">
                  {NUMERALS[i]}
                </span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="mt-2 max-w-[52ch]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Reveal>
          <figure>
            <div aria-hidden="true" className="space-y-3">
              <div className="bg-paper rounded-2xl rounded-tl-sm p-2.5">
                <div className="table-light flex justify-center gap-[4%] rounded-xl px-[8%] py-[11%]">
                  <TarotCard name="moon" sizes="140px" className="w-[28%] -rotate-3" />
                  <TarotCard name="star" sizes="140px" className="w-[28%] -translate-y-2" />
                  <TarotCard name="hermit" sizes="140px" className="w-[28%] rotate-2" />
                </div>
              </div>
              <AudioBubble length="4:12" played={9} />
              <AudioBubble length="3:38" played={0} />
            </div>
            <figcaption className="mt-5 text-base">
              Exemplo ilustrativo: a consulta chega como foto do jogo e áudios, para você ouvir
              quando quiser.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="bg-wall overflow-clip py-24 lg:py-36">
      <div className="shell grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div>
          <Image
            src="/images/nathalia-ferreira.webp"
            alt="Nathalia Ferreira, de blusa preta de gola alta, em uma sala de parede verde com plantas, livros e uma luminária acesa"
            width={1024}
            height={1280}
            sizes="(min-width: 1024px) 520px, 90vw"
            className="w-full rounded-[1.25rem]"
          />
        </div>
        <div>
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)]">
            Me chamo {site.person}. Seja muito bem-vinda!
          </h2>
          <div className="mt-8 max-w-[60ch] space-y-5">
            <p>
              Sou a cartomante do {site.brand}. Desenvolvi este projeto para ajudar pessoas a se
              compreenderem melhor, com direcionamentos em aspectos da vida que muitas vezes temos
              dificuldade em perceber.
            </p>
            <p>
              Desde muito nova sou uma entusiasta da mente e das emoções, da percepção e da
              intuição, da dinâmica das relações e de como o visível se relaciona com o invisível.
              Sou apaixonada pela sincronicidade, pela simbologia e pela magia da vida.
            </p>
            <p>Foi na cartomancia que encontrei um meio de me expressar no mundo.</p>
          </div>
          <figure className="mt-10">
            <blockquote className="font-display text-gold text-[clamp(1.5rem,2.4vw,2.125rem)] leading-snug italic">
              “O que está em cima é como o que está embaixo.”
            </blockquote>
            <figcaption className="mt-3 max-w-[52ch] text-base">
              Lei Hermética da Correspondência, Caibalion. Acredito nisso: o que mudamos por dentro
              reflete do lado de fora.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="duvidas" className="bg-paper text-ink py-24 lg:py-36">
      <div className="shell grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div>
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)]">Antes de contratar</h2>
          <p className="mt-6 max-w-[34ch]">
            As regras completas, com cancelamento e uso dos seus dados, estão nas{' '}
            <Link href={policiesPath} className="link-line text-copper font-bold">
              políticas de serviço
            </Link>
            .
          </p>
        </div>
        <div className="border-ink/25 border-b">
          {faq.map((item) => (
            <details key={item.question} className="group border-ink/25 border-t">
              <summary className="flex min-h-16 items-center justify-between gap-6 py-4">
                <h3 className="text-[1.375rem] leading-snug">{item.question}</h3>
                <Plus
                  className="text-copper h-6 w-6 shrink-0 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[60ch] pr-10 pb-6">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
