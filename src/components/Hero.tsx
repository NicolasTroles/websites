import Image from 'next/image';
import { ArrowDown, MapPin, Phone } from 'lucide-react';
import { site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';

/** Hero banner: sanded parquet on the right, dark empty space on the left for the text. */
const banner = {
  src: '/hero/piso-lixado.webp',
  alt: '',
} as const;

/** Photo-led hero: the photo on the right, the text over the dark left side. */
export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-titulo"
      className="bg-wood on-dark text-paper relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-16 lg:py-20"
    >
      <Parallax speed={0.06} className="absolute inset-0 -z-20">
        <div className="absolute inset-0">
          <Image
            src={banner.src}
            alt={banner.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_center] max-lg:opacity-50"
          />
        </div>
      </Parallax>
      <div className="from-wood via-wood/75 max-lg:via-wood/60 pointer-events-none absolute inset-0 -z-10 bg-linear-to-r to-transparent" />
      <div className="from-wood pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-linear-to-t to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <p className="text-glow flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Pinheirinho, Curitiba
        </p>
        <h1
          id="hero-titulo"
          className="font-display mt-5 max-w-4xl text-[clamp(4rem,12vw,9.5rem)] leading-[0.86] font-extrabold tracking-tight uppercase"
        >
          Seu piso
          <br />
          <span className="text-glow">novo de novo.</span>
        </h1>
        <p className="text-paper/80 mt-8 max-w-xl text-lg leading-relaxed">
          Sou o Marcos. Lixo e recupero assoalhos, tacos e decks de madeira, e deixo o piso com{' '}
          <strong className="text-paper font-semibold">sinteco ou cera</strong>. Também trabalho com
          mármore, granito, mosaico e porcelanato, e faço reforma em geral.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-glow text-wood hover:bg-paper inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-8 text-base font-bold transition-colors"
          >
            <WhatsAppIcon />
            Pedir orçamento no WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a
            href="#processo"
            className="border-line-dark hover:border-paper inline-flex min-h-13 items-center justify-center gap-2 rounded-full border px-7 font-semibold transition-colors"
          >
            Veja como é feito
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="text-paper/75 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span>Empresa com CNPJ</span>
          <a href={site.phoneHref} className="hover:text-glow inline-flex items-center gap-1.5">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
