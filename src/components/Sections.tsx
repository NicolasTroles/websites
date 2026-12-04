import { diamondFacts, diamondLimits, faqs, restorationSteps, wheelTypes } from '@/config/content';
import { Reveal } from './Reveal';
import { Scene } from './Scene';
import { ScrollTrack } from './ScrollTrack';

/** Ember ticker between the hero and the restoration scene. */
export function Marquee() {
  const items = [...wheelTypes, ...wheelTypes];
  return (
    <div className="bg-accent text-ink overflow-hidden py-3.5" aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="display flex items-center gap-10 text-2xl">
            {item}
            <span className="bg-ink inline-block h-2 w-2 rounded-full" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The scroll story: a tall track with a sticky stage. The 3D wheel (Scene)
 * is restored step by step as the visitor scrolls; the text list highlights
 * the current step. All four steps are always in the HTML.
 */
export function Restoration() {
  return (
    <section id="restauracao" aria-labelledby="restauracao-title" className="bg-ink">
      <ScrollTrack className="restoration-track">
        <div className="restoration-stage relative isolate overflow-hidden">
          <Scene />

          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-start px-4 pt-24 pb-6 max-lg:pb-28 sm:px-8 lg:justify-center lg:pt-[max(7rem,15svh)]">
            <div className="max-w-md max-lg:mt-[36svh] lg:mt-0">
              <p className="eyebrow text-accent">Restauração de rodas</p>
              <h2
                id="restauracao-title"
                className="display mt-3 text-[clamp(2.2rem,min(6vw,9.5svh),4.6rem)] max-lg:text-[1.9rem]"
              >
                Do estrago ao espelho
              </h2>

              <ol className="step-list mt-6 space-y-1 lg:mt-8">
                {restorationSteps.map((step, i) => (
                  <li key={step.id} data-i={i} className="step-item border-line border-l-2 pl-5">
                    <p className="flex items-baseline gap-3">
                      <span className="text-accent text-xs font-semibold tracking-widest">
                        {step.kicker}
                      </span>
                      <span className="display text-xl lg:text-3xl">{step.title}</span>
                    </p>
                    <div className="step-text">
                      <p className="text-mute overflow-hidden pt-1 text-[0.95rem] leading-relaxed lg:text-base">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="text-dim mt-auto hidden pt-6 text-sm lg:block">
              Role a página para restaurar a roda. Se você subir, ela volta a ficar estragada.
            </p>
          </div>

          {/* progress rail */}
          <div
            aria-hidden="true"
            className="bg-line absolute top-0 right-0 hidden h-full w-0.5 sm:block"
          >
            <div className="progress-fill bg-accent h-full w-full origin-top" />
          </div>
        </div>
      </ScrollTrack>
    </section>
  );
}

/** Diamond-cut explainer + FAQ, on the light "brushed steel" paper. */
export function Diamond() {
  return (
    <section
      id="diamantacao"
      aria-labelledby="diamantacao-title"
      className="bg-paper text-paper-ink py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <Reveal variant="face">
            <p className="eyebrow text-accent-deep">Diamantação</p>
            <h2 id="diamantacao-title" className="display mt-3 text-[clamp(2.6rem,6vw,5rem)]">
              O brilho que só o diamante dá
            </h2>
            <p className="text-paper-mute mt-6 max-w-lg text-lg leading-relaxed">
              Diamantar é usinar a face da roda de liga em um torno, com uma ferramenta de ponta de
              diamante. O resultado é um alumínio liso, de reflexo espelhado, que contrasta com o
              fundo pintado, como nas rodas esportivas.
            </p>
          </Reveal>

          <dl className="mt-10 space-y-8">
            {diamondFacts.map((fact, i) => (
              <Reveal key={fact.title} delay={i * 80}>
                <div className="border-paper-line border-t pt-5">
                  <dt className="display text-2xl">{fact.title}</dt>
                  <dd className="text-paper-mute mt-2 leading-relaxed">{fact.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal>
            <p className="bg-paper-ink text-chrome mt-10 rounded-2xl p-6 leading-relaxed">
              <strong className="text-accent">Antes de diamantar, a gente avalia.</strong>{' '}
              {diamondLimits}
            </p>
          </Reveal>
        </div>

        <div id="duvidas" className="lg:pt-6">
          <Reveal>
            <h3 className="display text-3xl">Perguntas frequentes</h3>
          </Reveal>
          <div className="mt-6">
            {faqs.map((faq) => (
              <details key={faq.q} className="faq border-paper-line group border-b py-1">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-left font-semibold">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="bg-paper-deep text-paper-ink grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-paper-mute pb-5 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
