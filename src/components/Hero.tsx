import { MapPin, Star } from 'lucide-react';
import { directionsUrl, site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { OpenNow } from './OpenNow';
import { Parallax } from './Parallax';
import { Reveal } from './Reveal';
import { NutMark } from './Brand';
import { HeroImage } from './HeroImage';
import { ScrubText } from './ScrubText';

const manifesto = [
  ...'Aqui você leva'.split(' ').map((w) => ({ w })),
  ...'só o que vai usar.'.split(' ').map((w) => ({ w, em: true })),
  ...'Sem embalagem sobrando, sem exagero na despensa — e com a conversa de quem conhece o produto.'
    .split(' ')
    .map((w) => ({ w })),
];

const headline = [
  { w: 'Natural', em: false },
  { w: 'de', em: false },
  { w: 'ponta', em: false },
  { w: 'a', em: false },
  { w: 'ponta.', em: true },
];

/**
 * The dark chestnut band: a still hero (no motion) followed by the manifesto,
 * whose words light up with the scroll. Page-wide scroll effects live in
 * ScrollFx, Marquee, Drift and Parallax; the 3D scenes in lib/ are kept for
 * later use (see Scene.tsx).
 */
export function Band() {
  return (
    <div className="bg-chestnut relative isolate overflow-clip">
      {/* ---------------- Hero ---------------- */}
      <section className="relative z-10 flex min-h-svh items-center px-4 pt-24 pb-24 sm:px-8 lg:pb-12">
        <HeroImage />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="tag text-leaf hero-in" style={{ animationDelay: '60ms' }}>
              Loja de produtos naturais · Bairro Alto, Curitiba
            </p>

            <h1 className="display mt-4 text-[clamp(2.5rem,min(6.4vw,10.5svh),5.8rem)] text-balance">
              {headline.map(({ w, em }, i) => (
                <span
                  key={i}
                  className={`hero-in mr-[0.22em] inline-block ${em ? 'text-leaf italic' : ''}`}
                  style={{ animationDelay: `${160 + i * 90}ms` }}
                >
                  {w}
                </span>
              ))}
              <br />
              <span className="hero-in inline-block" style={{ animationDelay: '700ms' }}>
                Do granel à cesta.
              </span>
            </h1>

            <p
              className="text-mute hero-in mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ animationDelay: '820ms' }}
            >
              Castanhas, chás, temperos, suplementos e aromaterapia: leve só a quantidade que
              precisa.
            </p>

            <div
              className="hero-in mt-6 flex flex-row flex-wrap gap-3"
              style={{ animationDelay: '940ms' }}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-leaf text-chestnut hover:bg-leaf-soft inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 text-base font-extrabold transition-colors sm:px-7"
              >
                <WhatsAppIcon />
                Chamar no WhatsApp
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-line-bright text-cream hover:border-leaf hover:text-leaf inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border px-7 text-base font-bold transition-colors"
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
                Como chegar
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>

            <div
              className="hero-in mt-5 flex flex-wrap items-center gap-x-6 gap-y-2"
              style={{ animationDelay: '1060ms' }}
            >
              <span className="text-cream inline-flex items-center gap-2 text-sm font-bold">
                <span className="text-amber flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                {site.rating.value} no Google · {site.rating.count} avaliações
              </span>
              <OpenNow className="text-cream" />
            </div>
          </div>

          {/* Static seal, bottom-right over the photo. */}
          <div className="hidden justify-end self-end lg:flex" aria-hidden="true">
            <div className="h-44 w-44">
              <div className="relative grid h-80 w-80 origin-top-left scale-[0.55] place-items-center">
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(141_198_63/0.16),transparent_68%)]" />
                <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
                  <defs>
                    <path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                  </defs>
                  <circle cx="100" cy="100" r="96" fill="none" stroke="#8dc63f" strokeWidth="2" />
                  <text className="fill-cream" fontSize="12.5" fontWeight="800">
                    <textPath href="#ring" textLength="508" lengthAdjust="spacing">
                      CASTANHAS • CHÁS • TEMPEROS • GRANEL • CESTAS •{' '}
                    </textPath>
                  </text>
                </svg>
                <div className="bg-chestnut-2 ring-leaf/40 grid h-52 w-52 place-items-center rounded-full text-center ring-1">
                  <div>
                    <NutMark className="text-leaf mx-auto h-9 w-9" />
                    <p className="display text-leaf mt-1 text-6xl">{site.rating.value}</p>
                    <p className="text-mute text-xs font-bold tracking-widest uppercase">
                      nota no Google
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Manifesto ---------------- */}
      <section id="sobre" className="relative z-10 overflow-hidden px-4 py-28 sm:px-8 lg:py-40">
        <Parallax
          speed={0.28}
          mode="x"
          className="pointer-events-none absolute top-6 -left-10 whitespace-nowrap select-none"
        >
          <span className="display ghost-word text-[clamp(7rem,24vw,22rem)]">granel</span>
        </Parallax>

        <div className="relative mx-auto max-w-7xl lg:*:max-w-[52%]">
          <Reveal>
            <p className="tag text-leaf">Por que granel?</p>
          </Reveal>
          <Reveal delay={80}>
            <ScrubText
              className="display mt-6 text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.12] text-balance"
              words={manifesto}
            />
          </Reveal>
          <Reveal delay={160}>
            <dl className="[&>div]:bg-chestnut-2/80 mt-14 grid gap-px overflow-hidden rounded-3xl sm:grid-cols-3 [&>div]:p-7 [&>div]:backdrop-blur-sm">
              <div>
                <dt className="tag text-dim">Quantidade</dt>
                <dd className="display mt-2 text-2xl">A que você precisar</dd>
              </div>
              <div>
                <dt className="tag text-dim">Variedade</dt>
                <dd className="display mt-2 text-2xl">Do chá ao suplemento</dd>
              </div>
              <div>
                <dt className="tag text-dim">Presentes</dt>
                <dd className="display mt-2 text-2xl">Cestas personalizadas</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
