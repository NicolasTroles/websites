import { results } from '@/config/content';
import { BeforeAfter } from './BeforeAfter';
import { Reveal } from './Reveal';

/** Real before/after photos, as drag-to-compare cards. */
export function Results() {
  return (
    <section id="resultados" aria-labelledby="resultados-title" className="bg-steel py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal variant="face">
          <p className="eyebrow text-accent">Resultados</p>
          <h2
            id="resultados-title"
            className="display mt-3 max-w-3xl text-[clamp(2.6rem,6vw,5rem)]"
          >
            Antes e depois de rodas da oficina
          </h2>
          <p className="text-mute mt-5 max-w-xl text-lg leading-relaxed">
            Fotos de rodas que passaram pela oficina. Arraste a barra para ver a diferença.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {results.map((item, i) => (
            <li key={item.id} className={item.featured ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Reveal delay={(i % 3) * 80}>
                <article className="border-line bg-ink/60 rounded-3xl border p-3">
                  <BeforeAfter
                    before={item.before}
                    after={item.after}
                    alt={item.alt}
                    title={item.title}
                    priority={false}
                    sizes={
                      item.featured
                        ? '(min-width: 1024px) 560px, (min-width: 768px) 45vw, 92vw'
                        : '(min-width: 1024px) 370px, (min-width: 768px) 45vw, 92vw'
                    }
                  />
                  <div className="px-3 pt-4 pb-3">
                    <h3 className="display text-2xl">{item.title}</h3>
                    <p className="text-mute mt-2 leading-relaxed">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
