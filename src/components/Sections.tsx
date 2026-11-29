import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { mapsUrl, process, results, site } from '@/config/site.config';
import { glossary, productBrand } from '@/config/services';
import { InstagramIcon, Stars } from './Brand';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import { Scene } from './Scene';
import { ServiceCatalog } from './ServiceCatalog';

function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-neon">{eyebrow}</p>
      <Reveal variant="wipe">
        <h2
          id={id}
          className="font-display mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[1.08] font-semibold tracking-tight text-balance"
        >
          {title}
        </h2>
      </Reveal>
      {intro && <p className="text-haze mt-5 text-lg leading-relaxed text-pretty">{intro}</p>}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * Serviços — catalogue grouped by type. Each card opens a dialog with the full
 * description and a WhatsApp button that carries the service name.
 * ------------------------------------------------------------------------ */

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços e valores"
          title="Do básico caprichado à proteção que dura anos."
          intro="Escolha o serviço, veja exatamente o que está incluso e chame no WhatsApp com a mensagem já pronta. Valores de P (carros compactos) e G (grandes e SUVs) conforme o catálogo; o orçamento final considera o modelo e o estado do carro."
        />
        <ServiceCatalog />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * Produtos — what is on the shelf. Names come from the photo the client sent.
 * ------------------------------------------------------------------------ */

export function Products() {
  return (
    <section
      id="produtos"
      aria-labelledby="produtos-title"
      className="border-line bg-carbon/60 border-y py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-neon">Produtos</p>
          <h2
            id="produtos-title"
            className="font-display mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[1.08] font-semibold tracking-tight text-balance"
          >
            Produtos profissionais, um para cada superfície.
          </h2>
          <p className="text-haze mt-5 text-lg leading-relaxed text-pretty">
            Usamos a linha {productBrand.name}, marca brasileira de cosméticos automotivos muito
            usada por detalhistas e bem avaliada por quem aplica. Cada produto tem uma função:
            shampoo concentrado, descontaminante ferroso, removedor de piche, limpador de couro,
            ceras e revitalizador de plásticos.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {productBrand.products.map((product) => (
            <li
              key={product}
              className="border-line bg-carbon text-frost rounded-2xl border px-5 py-4 text-[15px]"
            >
              {product}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * Dúvidas — glossary of the technical terms. Same text feeds the FAQPage
 * JSON-LD in layout.tsx.
 * ------------------------------------------------------------------------ */

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <SectionHeading
          id="duvidas-title"
          eyebrow="Dúvidas"
          title="Entenda cada etapa do serviço."
          intro="Descontaminação, polimento, vitrificação, PPF: o que cada termo quer dizer."
        />
        <div className="divide-line border-line mt-12 divide-y border-y">
          {glossary.map((entry) => (
            <details key={entry.q} className="group py-5">
              <summary className="font-display hover:text-neon flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base font-medium transition-colors [&::-webkit-details-marker]:hidden">
                {entry.q}
                <ChevronDown
                  className="text-neon h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-haze mt-3 leading-relaxed text-pretty">{entry.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * Processo — tall section with the WebGL panel pinned behind; the four steps
 * scroll over it. Its scroll progress drives the scene (data-scene-track).
 * ------------------------------------------------------------------------ */

export function Process() {
  return (
    <section id="processo" aria-labelledby="processo-title" data-scene-track className="relative">
      <div className="sticky top-0 h-dvh">
        <Scene />
      </div>

      <div className="relative -mt-[100dvh]">
        <div className="mx-auto flex min-h-dvh max-w-7xl items-center px-4 sm:px-8">
          <div className="max-w-xl">
            <p className="eyebrow text-neon">Processo</p>
            <h2
              id="processo-title"
              className="font-display mt-4 text-[clamp(1.9rem,4.4vw,3.4rem)] leading-[1.06] font-semibold tracking-tight text-balance"
            >
              Debaixo da luz certa, nenhum detalhe escapa.
            </h2>
            <p className="text-haze mt-6 text-lg leading-relaxed text-pretty">
              Role a página e acompanhe a luz de inspeção passando pela pintura: é assim que cada
              carro é tratado aqui, etapa por etapa.
            </p>
          </div>
        </div>

        {/* Cards alternate sides: left, right, left, right. */}
        <ol>
          {process.map((item, index) => (
            <li
              key={item.step}
              className={`mx-auto flex min-h-[92dvh] max-w-7xl items-center px-4 sm:px-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
            >
              <article className="border-line/80 bg-night/72 w-full max-w-md rounded-3xl border p-7 backdrop-blur-md sm:p-9">
                <p className="font-display text-neon text-5xl font-semibold tabular-nums sm:text-6xl">
                  {item.step}
                </p>
                <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-haze mt-4 leading-relaxed">{item.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * Resultados — before/after pairs. Placeholders until the client sends
 * photos (the Instagram highlights already show these exact jobs).
 * ------------------------------------------------------------------------ */

export function Results() {
  return (
    <section id="resultados" aria-labelledby="resultados-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="resultados-title"
            eyebrow="Antes e depois"
            title="A diferença aparece na foto."
            intro="Alguns dos trabalhos que mais pedem por aqui. Tem muito mais no Instagram."
          />
          <a
            href={site.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="border-line-bright text-frost hover:border-neon hover:text-neon inline-flex min-h-12 shrink-0 items-center gap-2.5 self-start rounded-full border px-6 font-medium transition-colors lg:self-auto"
          >
            <InstagramIcon className="h-5 w-5" />
            {site.socialLinks.instagramHandle}
            <span className="sr-only"> no Instagram (abre em nova aba)</span>
          </a>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {results.map((result, index) => (
            <Reveal key={result.id} as="figure" delay={index * 120}>
              <div className="grid grid-cols-2 gap-2">
                {(['before', 'after'] as const).map((key) => (
                  <div key={key} className="relative">
                    <Photo
                      src={result[key].src}
                      alt={`${result.title} — ${key === 'before' ? 'antes' : 'depois'}`}
                      guide={result[key].guide}
                      aspect="aspect-square"
                      sizes="(max-width: 768px) 50vw, 16vw"
                    />
                    <span
                      className={`eyebrow pointer-events-none absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[9px] ${key === 'after' ? 'bg-neon text-neon-ink' : 'bg-night/85 text-frost'}`}
                    >
                      {key === 'before' ? 'Antes' : 'Depois'}
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="font-display mt-4 text-base font-medium">
                {result.title}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
 * Avaliações — the real Google score, big, linking to the reviews.
 * ------------------------------------------------------------------------ */

export function Reviews() {
  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-title"
      className="border-line bg-carbon/60 border-y py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div>
          <p className="eyebrow text-neon">Avaliações</p>
          <h2
            id="avaliacoes-title"
            className="font-display mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[1.08] font-semibold tracking-tight"
          >
            Quem deixou o carro aqui, voltou.
          </h2>
          <div className="mt-10 flex items-end gap-5">
            <p className="font-display text-neon text-[clamp(4.5rem,10vw,7.5rem)] leading-none font-semibold">
              {site.rating.value}
            </p>
            <div className="pb-3">
              <Stars className="text-neon" />
              <p className="text-haze mt-2 text-sm">{site.rating.count} avaliações no Google</p>
            </div>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-frost hover:text-neon decoration-line-bright mt-8 inline-flex min-h-11 items-center gap-2 font-medium underline underline-offset-4 transition-colors"
          >
            Ler as avaliações no Google
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
