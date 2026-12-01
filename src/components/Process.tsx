import { steps } from '@/config/content';
import { Reveal } from './Reveal';
import { Scene } from './Scene';
import { ScrollTrack } from './ScrollTrack';

const parts = steps.map((s) => s.part);

/**
 * The service as a refrigeration circuit. A tall track pins a stage while the
 * four steps go by; the 3D circuit behind goes from stalled and hot (the
 * defect) to flowing and cold (fixed) with the scroll position.
 */
export function Process() {
  return (
    <section id="atendimento" aria-labelledby="atendimento-titulo" className="bg-ink">
      <ScrollTrack className="circuit-track" parts={parts}>
        <div className="circuit-stage relative overflow-hidden">
          <Scene />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center gap-8 px-4 pt-20 pb-24 sm:px-8 lg:grid lg:grid-cols-[minmax(0,27rem)_1fr] lg:items-center lg:gap-16 lg:py-0">
            <div>
              <Reveal>
                <p className="tag text-volt">Como funciona</p>
                <h2
                  id="atendimento-titulo"
                  className="display mt-3 text-[clamp(1.7rem,4.4vw,3.4rem)] text-balance"
                >
                  Do aparelho parado ao funcionando, em quatro passos.
                </h2>
              </Reveal>

              <ol className="relative mt-5 space-y-2 pl-6 lg:mt-8 lg:space-y-3">
                <span
                  aria-hidden="true"
                  className="bg-line absolute top-2 bottom-2 left-0 w-0.5 overflow-hidden rounded-full"
                >
                  <span className="progress-fill bg-volt block h-full" />
                </span>
                {steps.map((step, i) => (
                  <li
                    key={step.title}
                    data-i={i}
                    className="step-item bg-ink/55 rounded-r-2xl border-l-2 py-2 pr-4 pl-5 backdrop-blur-[2px] lg:py-3"
                  >
                    <p className="tag text-dim">{step.kicker}</p>
                    <h3 className="display mt-0.5 text-xl lg:mt-1 lg:text-2xl">{step.title}</h3>
                    <div className="step-text">
                      <p className="text-mute overflow-hidden leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Readout: the circuit's temperature and the part being looked at. */}
            <div
              aria-hidden="true"
              className="border-line-bright bg-ink/80 w-fit rounded-2xl border px-4 py-3 backdrop-blur lg:mb-16 lg:ml-auto lg:self-end lg:px-5 lg:py-4"
            >
              <p className="tag text-dim">Temperatura do circuito</p>
              <p
                data-readout
                className="text-ice mt-0.5 font-mono text-3xl font-bold tracking-tight tabular-nums lg:mt-1 lg:text-5xl"
              >
                +58 °C
              </p>
              <p className="tag text-mute mt-2">
                <span className="text-volt">●</span> <span data-part>{steps[0].part}</span>
              </p>
              <p className="text-dim mt-3 hidden max-w-56 text-xs leading-snug lg:block">
                Ilustração do circuito de refrigeração: laranja é o defeito, azul é o aparelho
                funcionando.
              </p>
            </div>
          </div>
        </div>
      </ScrollTrack>
    </section>
  );
}
