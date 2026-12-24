import Image from 'next/image';
import { Bath, BedDouble, Car, Check, Plus } from 'lucide-react';
import { deals, faqs, formatPrice, listings, testimonials } from '@/config/content';
import { mapsUrl, site, whatsappLink } from '@/config/site.config';
import { Parallax } from './Parallax';
import { Reveal } from './Reveal';
import { WhatsAppButton } from './WhatsAppButton';

export function Deals() {
  return (
    <section id="negocios" aria-labelledby="negocios-title" className="section">
      <div className="shell">
        <h2 id="negocios-title" className="h2 max-w-[24ch]">
          Compra e venda de imóveis em São José dos Pinhais
        </h2>
        <div className="mt-12 grid overflow-hidden rounded-2xl lg:mt-16 lg:grid-cols-2">
          {deals.map((deal, i) => (
            <article
              key={deal.id}
              id={deal.id}
              className={`flex flex-col items-start p-7 sm:p-12 ${i === 0 ? 'bg-mist' : 'bg-navy text-white'}`}
            >
              <h3 className="text-3xl font-bold sm:text-4xl">{deal.title}</h3>
              <p className="mt-4 max-w-[48ch]">{deal.text}</p>
              <ul className="mt-7 mb-9 space-y-3 font-semibold">
                {deal.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      aria-hidden="true"
                      className={`mt-0.5 h-5 w-5 shrink-0 ${i === 0 ? 'text-gold-deep' : 'text-gold'}`}
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <WhatsAppButton
                href={whatsappLink(deal.message)}
                tone={i === 0 ? 'navy' : 'gold'}
                className="mt-auto"
              >
                {deal.cta}
              </WhatsAppButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="section scroll-mt-10 overflow-clip pt-0!"
    >
      <div className="shell grid items-center gap-12 md:grid-cols-[minmax(0,20rem)_1fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-[17rem] pt-7 md:max-w-none">
          <Parallax speed={0.09} className="absolute inset-x-0 top-0 bottom-0">
            <div className="border-gold h-full rounded-t-full border-4 border-b-0" />
          </Parallax>
          <Image
            src="/images/valmir-maldonado.webp"
            alt="Valmir Maldonado, de camisa azul com o logo Maldonado, em evento do CRECI Paraná"
            width={300}
            height={500}
            sizes="(min-width: 768px) 20rem, 17rem"
            className="relative mx-auto aspect-[4/5] w-[86%] rounded-t-full object-cover object-top"
          />
        </div>
        <div>
          <h2 id="sobre-title" className="h2">
            Quem atende você é o Valmir
          </h2>
          <div className="mt-6 max-w-[58ch] space-y-4 text-lg">
            <p>
              Sou corretor de imóveis e perito avaliador em São José dos Pinhais. Trabalho com quem
              está comprando a primeira casa e com quem precisa vender um imóvel, aqui na cidade e
              em Curitiba.
            </p>
            <p>
              Respondo as suas dúvidas durante todo o processo, inclusive as da papelada. O que mais
              gosto no meu trabalho é ver uma família receber a chave da casa nova.
            </p>
          </div>
          <dl className="border-line mt-9 flex flex-wrap gap-x-12 gap-y-5 border-t pt-7">
            <div>
              <dt className="text-ink-soft">Corretor de imóveis</dt>
              <dd className="text-xl font-bold">{site.creci}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Perito avaliador</dt>
              <dd className="text-xl font-bold">{site.cnai}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Listings() {
  return (
    <section id="imoveis" aria-labelledby="imoveis-title" className="section bg-mist">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id="imoveis-title" className="h2">
            Imóveis à venda
          </h2>
          <a
            href={site.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex min-h-11 items-center"
          >
            Ver todos no Instagram<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {listings.map((item) => (
            <li key={item.ref}>
              <Reveal className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={`/imoveis/${item.ref}.webp`}
                    alt={item.photoAlt}
                    width={640}
                    height={554}
                    sizes="(min-width: 1280px) 19rem, (min-width: 640px) 45vw, 90vw"
                    className="aspect-[8/7] w-full object-cover"
                  />
                  <div className="flex grow flex-col p-6">
                    <p className="text-2xl font-bold">
                      {'oldPrice' in item && (
                        <s className="text-ink-soft mb-0.5 block text-base font-normal">
                          <span className="sr-only">De </span>
                          {formatPrice(item.oldPrice)}
                        </s>
                      )}
                      {formatPrice(item.price)}
                    </p>
                    <h3 className="mt-2 text-lg leading-snug font-bold">{item.title}</h3>
                    <p className="text-ink-soft">
                      {item.district}, {item.city}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                      <li className="flex items-center gap-2">
                        <BedDouble aria-hidden="true" className="text-gold-deep h-5 w-5" />
                        {item.bedrooms} quartos
                      </li>
                      <li className="flex items-center gap-2">
                        <Bath aria-hidden="true" className="text-gold-deep h-5 w-5" />1 banheiro
                      </li>
                      {item.parking > 0 && (
                        <li className="flex items-center gap-2">
                          <Car aria-hidden="true" className="text-gold-deep h-5 w-5" />
                          {item.parking} vaga
                        </li>
                      )}
                    </ul>
                    <p className="mt-4 mb-6">{item.details}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1">
                      <a
                        href={whatsappLink(
                          `Olá, Maldonado! Quero visitar o imóvel Ref. ${item.ref}, ${item.title} no ${item.district}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Agendar visita ao imóvel Ref. ${item.ref} pelo WhatsApp (abre em nova aba)`}
                        className="link inline-flex min-h-11 items-center"
                      >
                        Agendar visita
                      </a>
                      <a
                        href={item.post}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver fotos do imóvel Ref. ${item.ref} no Instagram (abre em nova aba)`}
                        className="link inline-flex min-h-11 items-center"
                      >
                        Mais fotos
                      </a>
                      <span className="text-ink-soft ml-auto text-sm">Ref. {item.ref}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="text-ink-soft mt-9 max-w-[62ch]">
          Preços publicados no Instagram até dezembro de 2026. Confirme o valor e a disponibilidade
          pelo WhatsApp.
        </p>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [main, ...rest] = testimonials;
  return (
    <section aria-labelledby="depoimentos-title" className="section bg-navy text-white">
      <div className="shell">
        <h2 id="depoimentos-title" className="h2">
          Quem já comprou com o Maldonado
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
          <figure>
            <blockquote className="text-[clamp(1.35rem,2.3vw,1.9rem)] leading-snug">
              “{main.text}”
            </blockquote>
            <figcaption className="text-gold mt-6 font-bold">{main.name}</figcaption>
          </figure>
          <div className="space-y-10">
            {rest.map((item) => (
              <figure key={item.name}>
                <blockquote className="text-lg">“{item.text}”</blockquote>
                <figcaption className="text-gold mt-3 font-bold">{item.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link mt-12 inline-flex min-h-11 items-center"
        >
          Ler as avaliações no Google<span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="section">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 id="duvidas-title" className="h2">
          Perguntas frequentes
        </h2>
        <div className="border-line border-b">
          {faqs.map((faq) => (
            <details key={faq.q} name="faq" className="group border-line border-t">
              <summary className="flex min-h-11 items-center justify-between gap-6 py-5 text-lg font-bold sm:text-xl">
                {faq.q}
                <Plus
                  aria-hidden="true"
                  className="text-gold-deep h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[62ch] pb-6">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
