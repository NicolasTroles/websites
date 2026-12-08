import { process } from '@/config/content';
import { Scene } from './Scene';

/**
 * Tall track with a sticky viewport. The three.js floor sits behind the text;
 * scrolling down moves the sanding line across the floor and scrolling up
 * brings the old floor back.
 */
export function Process() {
  return (
    <section
      id="processo"
      data-scene-track
      className="bg-wood on-dark text-paper relative h-[280svh]"
      aria-labelledby="processo-titulo"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <Scene steps={process.length} />
        <div className="from-wood via-wood/70 lg:via-wood/60 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent lg:bg-gradient-to-r" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pt-24 pb-28 lg:justify-center lg:px-8 lg:pb-10">
          <p className="text-glow text-sm font-semibold tracking-wide uppercase">Como é feito</p>
          <h2
            id="processo-titulo"
            className="font-display mt-3 max-w-xl text-5xl leading-[0.92] font-bold uppercase sm:text-7xl"
          >
            Role para ver o piso mudar
          </h2>

          <ol className="mt-8 grid max-w-xl gap-5 lg:mt-12">
            {process.map((s, i) => (
              <li key={s.n} data-i={i} className="process-step grid grid-cols-[3.5rem_1fr] gap-3">
                <span className="font-display text-glow text-4xl leading-none font-bold">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-3xl leading-none font-bold uppercase">
                    {s.title}
                  </h3>
                  <p className="text-paper/80 mt-1.5 text-[0.95rem] leading-relaxed max-lg:hidden">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
