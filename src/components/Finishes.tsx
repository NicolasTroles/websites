import { finishes } from '@/config/content';
import { Reveal } from './Reveal';

/** Three swatches, each with a different amount of reflection (the `gloss` value). */
export function Finishes() {
  return (
    <section id="acabamentos" className="bg-paper-deep">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <Reveal>
          <p className="text-copper text-sm font-semibold tracking-wide uppercase">
            Sinteco e cera
          </p>
          <h2 className="font-display text-ink mt-3 max-w-3xl text-5xl leading-[0.95] font-bold uppercase sm:text-7xl">
            Escolha o brilho do seu piso
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {finishes.map((f, i) => (
            <li key={f.id}>
              <Reveal variant="mask" delay={i * 120}>
                <div
                  aria-hidden="true"
                  className="relative aspect-[4/5] overflow-hidden rounded-3xl"
                  style={{
                    backgroundColor: '#7a3a17',
                    backgroundImage: [
                      `linear-gradient(115deg, transparent 20%, rgb(255 235 205 / ${f.gloss * 0.7}) 38%, transparent 52%)`,
                      `linear-gradient(115deg, transparent 56%, rgb(255 235 205 / ${f.gloss * 0.35}) 66%, transparent 74%)`,
                      'repeating-linear-gradient(90deg, rgb(0 0 0 / 0.22) 0 2px, transparent 2px 58px)',
                      'repeating-linear-gradient(0deg, rgb(255 190 120 / 0.10) 0 3px, rgb(0 0 0 / 0.08) 3px 7px)',
                    ].join(','),
                  }}
                />
                <h3 className="font-display text-ink mt-5 text-4xl leading-none font-bold uppercase">
                  {f.title}
                </h3>
                <p className="text-ink-soft mt-2 max-w-xs leading-relaxed">{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="text-ink-soft mt-10 max-w-xl text-sm">
          As amostras acima são uma ilustração do efeito, não fotos de trabalhos.
        </p>
      </div>
    </section>
  );
}
