import { ArrowUpRight } from 'lucide-react';
import { works } from '@/config/content';
import { site } from '@/config/site.config';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

export function Works() {
  return (
    <section id="trabalhos" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-copper text-sm font-semibold tracking-wide uppercase">Trabalhos</p>
          <h2 className="font-display text-ink mt-3 max-w-2xl text-5xl leading-[0.95] font-bold uppercase sm:text-7xl">
            Pisos que já passaram por aqui
          </h2>
        </div>
        <a
          href={site.socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink hover:text-copper inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4"
        >
          Mais no Instagram
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </Reveal>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
        {works.map((w, i) => (
          <li key={w.caption} className={i % 2 === 1 ? 'lg:mt-14' : ''}>
            <Reveal delay={i * 90}>
              <Photo
                src={w.src}
                alt={w.alt}
                prompt={w.prompt}
                caption={w.caption}
                className={`w-full ${w.ratio}`}
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              {w.src && <p className="text-ink-soft mt-3 text-sm">{w.caption}</p>}
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
