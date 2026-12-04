import { videos } from '@/config/content';
import { LoopVideo } from './LoopVideo';
import { Reveal } from './Reveal';

/** Two short clips from the shop floor, in phone-shaped cards. */
export function Videos() {
  return (
    <section id="oficina" aria-labelledby="oficina-title" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-8 lg:grid-cols-[1fr_auto]">
        <Reveal variant="face">
          <p className="eyebrow text-accent">Na oficina</p>
          <h2 id="oficina-title" className="display mt-3 max-w-xl text-[clamp(2.6rem,6vw,5rem)]">
            Dá para ver o trabalho sendo feito
          </h2>
          <p className="text-mute mt-5 max-w-md text-lg leading-relaxed">
            Solda, lixamento, pintura e o torno da diamantação, filmados na oficina.
          </p>
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2">
          {videos.map((video, i) => (
            <li key={video.id} className="mx-auto w-full max-w-[19rem]">
              <Reveal delay={i * 100}>
                <figure>
                  <LoopVideo
                    src={video.src}
                    poster={video.poster}
                    label={video.label}
                    className="border-line bg-steel aspect-[9/16] w-full rounded-3xl border object-cover"
                  />
                  <figcaption className="mt-4">
                    <p className="display text-2xl">{video.title}</p>
                    <p className="text-mute mt-1 text-[0.95rem] leading-relaxed">{video.text}</p>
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
