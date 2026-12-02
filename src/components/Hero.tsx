import { Microwave, Refrigerator, Snowflake, WashingMachine, Wind } from 'lucide-react';
import Image from 'next/image';
import { site, whatsappUrl } from '@/config/site.config';
import { Bolt, WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';

const chips = [
  { label: 'Geladeira', Icon: Refrigerator },
  { label: 'Freezer', Icon: Snowflake },
  { label: 'Máquina de lavar', Icon: WashingMachine },
  { label: 'Secadora', Icon: Wind },
  { label: 'Micro-ondas', Icon: Microwave },
];

/**
 * Hero: Donizete in his workshop as a full-bleed background. The photo's left
 * half is deliberately dark and empty, so the headline sits there on wide
 * screens; on phones the photo is a block on top and the text follows it.
 * The photo drifts slowly with the scroll (parallax) and is the LCP element:
 * `priority`, fixed box, no WebGL anywhere near the top of the page.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden lg:flex lg:min-h-[max(100svh,40rem)] lg:items-center">
      {/* Phone: a block on top. Wide: a 16:9 frame pinned top-right, so the whole photo shows (no zoom) and the man stays small enough not to crowd the headline. */}
      <div className="relative mt-[4.25rem] h-[46svh] min-h-[20rem] overflow-hidden md:max-lg:h-[60svh] lg:absolute lg:top-0 lg:right-0 lg:-z-10 lg:mt-0 lg:aspect-video lg:h-auto lg:min-h-0 lg:w-[92%] lg:max-w-[1900px]">
        <Parallax speed={0.04} className="absolute inset-0">
          {/* Phone/tablet: the 16:9 photo is sized by the box height and shifted so Donizete (66.7% across the frame) sits dead centre. Wide: it simply fills the 16:9 frame. */}
          <div className="absolute inset-y-0 left-1/2 aspect-video -translate-x-[66.7%] md:max-lg:hidden lg:inset-0 lg:left-0 lg:aspect-auto lg:translate-x-0">
            <Image
              src="/brand/donizete-hero.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 92vw, (min-width: 640px) 840px, 664px"
              className="object-cover"
            />
            {/* On tablets the photo can end before the screen does: melt its right edge into the page. */}
            <div className="from-ink absolute inset-y-0 right-0 w-[18%] bg-linear-to-l to-transparent lg:hidden" />
          </div>
          {/* Tablet: a dedicated 5:4 crop of the photo, just him and the appliances behind him. */}
          <div className="absolute inset-x-0 top-16 bottom-0 hidden md:max-lg:block">
            <Image
              src="/brand/donizete-hero-tablet.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-top"
            />
            {/* The crop starts below the header; melt its top edge into the page. */}
            <div className="from-ink absolute inset-x-0 top-0 h-20 bg-linear-to-b to-transparent" />
          </div>
        </Parallax>
        {/* Phone: the photo fades into the page below it. Wide: left and bottom edges melt into the page. */}
        <div className="from-ink via-ink/25 absolute inset-0 bg-linear-to-t to-transparent lg:hidden" />
        <div className="from-ink via-ink/60 absolute inset-y-0 left-0 hidden w-2/5 bg-linear-to-r to-transparent lg:block" />
        <div className="from-ink via-ink/50 absolute inset-x-0 bottom-0 hidden h-1/3 bg-linear-to-t to-transparent lg:block" />
      </div>

      <div className="relative mx-auto -mt-20 w-full max-w-7xl px-4 pb-14 sm:px-8 lg:mt-0 lg:py-36">
        <div className="max-w-xl lg:max-w-[36rem]">
          <p className="tag text-volt inline-flex items-center gap-2">
            <Bolt className="h-3.5 w-3.5" />
            Refrigeração e máquinas residencial
          </p>

          <h1 className="display mt-5 text-[clamp(2.5rem,6.4vw,4.7rem)] text-balance">
            Parou de gelar, lavar ou esquentar?{' '}
            <span className="text-volt">Quem resolve é o Donizete.</span>
          </h1>

          <p className="text-mute mt-6 max-w-lg text-lg leading-relaxed text-pretty">
            {site.tagline}: conserto de geladeira, freezer, máquina de lavar, secadora de roupa e
            micro-ondas. Conte o problema pelo WhatsApp e peça o orçamento.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-volt text-ink hover:bg-volt-soft inline-flex min-h-14 items-center gap-2.5 rounded-full px-7 text-base font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Pedir orçamento no WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a
              href={site.phoneHref}
              className="border-line-bright text-cream hover:border-cream bg-ink/40 inline-flex min-h-14 items-center rounded-full border px-6 font-medium backdrop-blur-sm transition-colors"
            >
              {site.phone}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-2" aria-label="Aparelhos atendidos">
            {chips.map(({ label, Icon }) => (
              <li
                key={label}
                className="border-line bg-bench/70 text-mute inline-flex items-center gap-2 rounded-full border py-2 pr-4 pl-3 text-sm backdrop-blur-sm"
              >
                <Icon className="text-volt h-4 w-4" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
