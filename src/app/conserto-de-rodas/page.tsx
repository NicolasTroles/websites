import { ArrowUpRight, Check, Phone, X } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Actions } from '@/components/Actions';
import { BeforeAfter } from '@/components/BeforeAfter';
import { InstagramIcon, WhatsAppIcon } from '@/components/Brand';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Reveal } from '@/components/Reveal';
import { results } from '@/config/content';
import { site, whatsappUrl } from '@/config/site.config';
import {
  careTips,
  decision,
  guide,
  guideFaqs,
  guidePath,
  repairServices,
  signs,
  terms,
} from '@/config/wheel-guide';

const pageUrl = `${site.seo.url}${guidePath}`;

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  keywords: [...guide.keywords],
  alternates: { canonical: guidePath },
  openGraph: {
    type: 'article',
    locale: site.seo.locale,
    url: guidePath,
    siteName: site.brandFull,
    title: guide.title,
    description: guide.description,
  },
  twitter: { card: 'summary_large_image', title: guide.title, description: guide.description },
};

// Service + FAQ + breadcrumb markup. The FAQ text is the same as the visible
// FAQ below, as Google requires.
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: 'Conserto de rodas de liga leve e de ferro',
    serviceType: 'Conserto e recuperação de rodas',
    description: guide.description,
    url: pageUrl,
    areaServed: site.areaServed,
    provider: { '@id': `${site.seo.url}/#business` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guideFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: site.brandFull, item: site.seo.url },
      { '@type': 'ListItem', position: 2, name: 'Conserto de rodas', item: pageUrl },
    ],
  },
];

const heroPair = results.find((r) => r.id === 'liga-diamantada') ?? results[0];

export default function WheelRepairPage() {
  return (
    <>
      <Header home="/" />
      <main id="conteudo">
        {/* Banner */}
        <section
          aria-labelledby="guia-title"
          className="bg-ink relative isolate overflow-hidden pt-28 pb-20 sm:pt-32"
        >
          <div className="from-steel-lift/60 pointer-events-none absolute inset-0 -z-10 bg-linear-to-br via-transparent to-transparent" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <nav aria-label="Você está em" className="text-dim text-sm">
                <ol className="flex items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-chrome transition-colors">
                      Início
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-mute">
                    Conserto de rodas
                  </li>
                </ol>
              </nav>

              <h1 id="guia-title" className="display mt-5 text-[clamp(2.6rem,6.2vw,5.4rem)]">
                {guide.h1}
              </h1>
              <p className="text-mute mt-6 max-w-xl text-lg leading-relaxed">{guide.lead}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-ink hover:bg-accent-soft inline-flex min-h-13 items-center gap-2.5 rounded-full px-7 font-semibold transition-colors"
                >
                  <WhatsAppIcon />
                  Pedir orçamento no WhatsApp
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <a
                  href={site.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-line-bright text-chrome hover:border-chrome inline-flex min-h-13 items-center gap-2 rounded-full border px-6 font-medium transition-colors"
                >
                  <InstagramIcon />
                  Ver no Instagram
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            </div>

            <figure>
              <div className="border-line bg-steel rounded-3xl border p-3">
                <BeforeAfter
                  before={heroPair.before}
                  after={heroPair.after}
                  alt={heroPair.alt}
                  title={heroPair.title}
                  priority
                  sizes="(min-width: 1024px) 560px, 92vw"
                />
              </div>
              <figcaption className="text-dim mt-3 px-2 text-sm">
                Roda de liga leve recuperada na oficina. Arraste a barra para ver o antes e o
                depois.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Signs */}
        <section aria-labelledby="sinais-title" className="bg-paper text-paper-ink py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Reveal variant="face">
              <p className="eyebrow text-accent-deep">Diagnóstico</p>
              <h2
                id="sinais-title"
                className="display mt-3 max-w-3xl text-[clamp(2.2rem,5vw,4rem)]"
              >
                Sinais de que a roda precisa de conserto
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {signs.map((sign, i) => (
                <li key={sign.title}>
                  <Reveal delay={(i % 3) * 70}>
                    <div className="border-paper-line border-t pt-5">
                      <h3 className="display text-2xl">{sign.title}</h3>
                      <p className="text-paper-mute mt-2 leading-relaxed">{sign.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Terms */}
        <section aria-labelledby="termos-title" className="bg-ink py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal variant="face">
              <h2 id="termos-title" className="display text-[clamp(2.2rem,5vw,4rem)]">
                {terms.title}
              </h2>
              <p className="text-mute mt-6 max-w-lg text-lg leading-relaxed">{terms.intro}</p>
            </Reveal>
            <dl className="space-y-6">
              {terms.items.map((item, i) => (
                <Reveal key={item.term} delay={i * 70}>
                  <div className="border-line border-l-2 pl-5">
                    <dt className="display text-2xl">{item.term}</dt>
                    <dd className="text-mute mt-1 leading-relaxed">{item.text}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section aria-labelledby="servicos-guia-title" className="bg-steel py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Reveal variant="face">
              <p className="eyebrow text-accent">Serviços</p>
              <h2
                id="servicos-guia-title"
                className="display mt-3 max-w-3xl text-[clamp(2.2rem,5vw,4rem)]"
              >
                O que fazemos no conserto de rodas
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {repairServices.map((service, i) => (
                <li key={service.title}>
                  <Reveal delay={(i % 3) * 70} className="h-full [&>*]:h-full">
                    <article className="border-line bg-ink/60 flex h-full flex-col rounded-3xl border p-7">
                      <h3 className="display text-3xl">{service.title}</h3>
                      <p className="text-mute mt-3 leading-relaxed">{service.text}</p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent mt-auto inline-flex items-center gap-2 pt-6 font-semibold"
                      >
                        Pedir orçamento
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only"> de {service.title} (abre em nova aba)</span>
                      </a>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Repair or replace */}
        <section aria-labelledby="decisao-title" className="bg-paper text-paper-ink py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Reveal variant="face">
              <h2 id="decisao-title" className="display max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">
                {decision.title}
              </h2>
              <p className="text-paper-mute mt-5 max-w-2xl text-lg leading-relaxed">
                {decision.intro}
              </p>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <Reveal className="h-full [&>*]:h-full">
                <div className="bg-chrome border-paper-line h-full rounded-3xl border p-7">
                  <h3 className="display text-3xl">{decision.repair.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {decision.repair.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-snug">
                        <Check
                          className="text-accent-deep mt-0.5 h-5 w-5 shrink-0"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={80} className="h-full [&>*]:h-full">
                <div className="bg-paper-ink text-chrome h-full rounded-3xl p-7">
                  <h3 className="display text-3xl">{decision.replace.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {decision.replace.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-snug">
                        <X className="text-accent mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
            <Reveal>
              <p className="text-paper-mute mt-8 max-w-2xl leading-relaxed">{decision.outro}</p>
            </Reveal>
          </div>
        </section>

        {/* Care */}
        <section aria-labelledby="cuidados-title" className="bg-ink py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Reveal variant="face">
              <p className="eyebrow text-accent">Cuidados</p>
              <h2
                id="cuidados-title"
                className="display mt-3 max-w-3xl text-[clamp(2.2rem,5vw,4rem)]"
              >
                Como cuidar das rodas para elas durarem mais
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {careTips.map((tip, i) => (
                <li key={tip.title}>
                  <Reveal delay={(i % 2) * 70}>
                    <div className="flex gap-5">
                      <span className="text-accent display text-4xl leading-none">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="display text-2xl">{tip.title}</h3>
                        <p className="text-mute mt-1 leading-relaxed">{tip.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section
          aria-labelledby="faq-guia-title"
          className="bg-paper text-paper-ink py-24 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-8">
            <Reveal variant="face">
              <h2 id="faq-guia-title" className="display text-[clamp(2.2rem,5vw,4rem)]">
                Perguntas frequentes sobre conserto de rodas
              </h2>
            </Reveal>
            <div className="mt-8">
              {guideFaqs.map((faq) => (
                <details key={faq.q} className="faq border-paper-line group border-b py-1">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-left font-semibold">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="bg-paper-deep text-paper-ink grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="text-paper-mute pb-5 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section aria-labelledby="cta-title" className="bg-ink py-24 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
            <Reveal variant="face">
              <h2 id="cta-title" className="display text-[clamp(2.4rem,6vw,4.6rem)]">
                Mande uma foto da sua roda
              </h2>
              <p className="text-mute mx-auto mt-5 max-w-xl text-lg leading-relaxed">
                A gente olha o estrago, diz se tem conserto e passa valor e prazo. Se puder, mande o
                modelo do carro (ou da moto) e o aro.
              </p>
            </Reveal>
            <Reveal>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-ink hover:bg-accent-soft inline-flex min-h-14 items-center gap-2.5 rounded-full px-8 text-lg font-semibold transition-colors"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  Chamar no WhatsApp
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <a
                  href={site.phoneHref}
                  className="border-line-bright text-chrome hover:border-chrome inline-flex min-h-14 items-center gap-2 rounded-full border px-6 font-medium transition-colors"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {site.phone}
                </a>
                <a
                  href={site.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-line-bright text-chrome hover:border-chrome inline-flex min-h-14 items-center gap-2 rounded-full border px-6 font-medium transition-colors"
                >
                  <InstagramIcon />
                  Instagram
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
              <p className="text-dim mt-8 text-sm">
                {site.address.street}, {site.address.district}, {site.address.city} -{' '}
                {site.address.state}.{' '}
                <Link href="/" className="text-chrome underline underline-offset-4">
                  Ver o site completo
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer home="/" />
      <Actions />
      {jsonLd.map((block) => (
        <script
          key={block['@type']}
          type="application/ld+json"
          // Built from our own config, no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
