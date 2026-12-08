import { videos } from '@/config/content';
import { LoopVideo } from './LoopVideo';
import { Reveal } from './Reveal';

/** Three clips from a real job, side by side, all looping together while on screen. */
export function Videos() {
  return (
    <section
      id="na-obra"
      aria-labelledby="na-obra-titulo"
      className="bg-wood-2 on-dark text-paper py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-glow text-sm font-semibold tracking-wide uppercase">Na obra</p>
          <h2
            id="na-obra-titulo"
            className="font-display mt-3 max-w-3xl text-5xl leading-[0.95] font-bold uppercase sm:text-7xl"
          >
            Dá para ver a lixa trabalhando
          </h2>
          <p className="text-paper/80 mt-5 max-w-lg text-lg leading-relaxed">
            Trechos de uma obra do Marcos: a lixadeira passando pelo salão, o piso já lixado e o pó
            que sai da madeira.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-3">
          {videos.map((video, i) => (
            <li
              key={video.id}
              className={`mx-auto w-full max-w-[20rem] ${i === 1 ? 'sm:mt-14' : ''}`}
            >
              <Reveal delay={i * 100}>
                <figure>
                  <LoopVideo
                    src={video.src}
                    poster={video.poster}
                    label={video.label}
                    className="border-line-dark bg-wood aspect-[9/16] w-full rounded-3xl border object-cover"
                  />
                  <figcaption className="mt-4">
                    <p className="font-display text-3xl leading-none font-bold uppercase">
                      {video.title}
                    </p>
                    <p className="text-paper/75 mt-1.5 text-[0.95rem] leading-relaxed">
                      {video.text}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
