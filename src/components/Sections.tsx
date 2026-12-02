import {
  Camera,
  ChefHat,
  Clock,
  Coffee,
  Dumbbell,
  Flower2,
  Gift,
  Leaf,
  MapPin,
  Nut,
  Phone,
  Plus,
  ShoppingBag,
  Star,
  type LucideIcon,
} from 'lucide-react';
import {
  addressLine,
  directionsUrl,
  faqs,
  mapsUrl,
  products,
  site,
  whatsappUrl,
} from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { OpenNow } from './OpenNow';
import { Drift } from './Drift';
import { NutSlot } from './NutSlot';
import { Tilt } from './Tilt';
import { Parallax } from './Parallax';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

const icons: Record<(typeof products)[number]['id'], LucideIcon> = {
  castanhas: Nut,
  chas: Coffee,
  temperos: ChefHat,
  fitoterapicos: Leaf,
  suplementos: Dumbbell,
  aromaterapia: Flower2,
};

// Bento layout (lg: 6 columns): one tall feature card + five small ones.
// Order follows `products` in the config.
const spans = [
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
];
// Each bento card floats at its own pace while you scroll (px-scale, subtle).
const driftSpeeds = [0, 0.05, 0.09, 0.04, 0.08, 0.12];
const tones = [
  'bg-chestnut-2 text-cream',
  'bg-leaf text-chestnut',
  'bg-paper-deep text-chestnut-2',
  'bg-paper-deep text-chestnut-2',
  'bg-amber text-chestnut',
  'bg-chestnut-3 text-cream',
];

export function Products() {
  return (
    <section
      id="produtos"
      className="bg-paper text-chestnut-2 grain relative px-4 py-24 sm:px-8 lg:py-32"
    >
      <NutSlot kind="cashew" spin={-1} className="top-28 right-[5%] h-16 w-32 max-lg:hidden" />
      <NutSlot
        kind="brazil"
        className="-bottom-8 left-[6%] h-14 w-28 lg:-bottom-12 lg:h-24 lg:w-44"
      />
      <NutSlot
        kind="almond"
        spin={-1}
        className="right-[8%] -bottom-6 h-12 w-24 lg:-bottom-9 lg:h-16 lg:w-32"
      />
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="tag text-leaf-deep">O que você encontra</p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] text-balance">
            Uma despensa <em className="text-leaf-deep">inteira</em> de produtos naturais
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(14rem,auto)] lg:grid-cols-6">
          {products.map((product, i) => {
            const Icon = icons[product.id];
            const big = i === 0;
            return (
              <li key={product.id} className={spans[i]}>
                <Drift speed={driftSpeeds[i]} className="h-full">
                  <Reveal delay={i * 70} className="h-full">
                    <Tilt>
                      <article
                        className={`lift flex h-full flex-col justify-between gap-8 rounded-3xl p-7 ${tones[i]}`}
                      >
                        <div className="flex items-start justify-between">
                          <span className="grid h-12 w-12 place-items-center rounded-full bg-current/10">
                            <Icon className="h-6 w-6" aria-hidden="true" />
                          </span>
                          <span className="tag opacity-70">0{i + 1}</span>
                        </div>
                        <div>
                          <h3
                            className={`display ${big ? 'text-[clamp(2.2rem,4vw,3.6rem)]' : 'text-3xl'}`}
                          >
                            {product.title}
                          </h3>
                          <p
                            className={`mt-3 leading-relaxed opacity-85 ${big ? 'max-w-md text-lg' : ''}`}
                          >
                            {product.text}
                          </p>
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {product.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-full border border-current/30 px-3 py-1 text-xs font-bold"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    </Tilt>
                  </Reveal>
                </Drift>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Gifts() {
  return (
    <section
      id="cestas"
      className="bg-paper-deep text-chestnut-2 relative overflow-hidden px-4 py-24 sm:px-8 lg:py-32"
    >
      <NutSlot kind="pumpkin" className="top-14 right-[6%] h-12 w-24 max-lg:hidden" />
      <NutSlot kind="almond" spin={-1} className="bottom-12 left-[47%] h-14 w-28 max-lg:hidden" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Parallax speed={0.1} className="absolute -top-8 -left-6 z-0">
            <span className="display ghost-word-paper text-[10rem] leading-none select-none">
              presente
            </span>
          </Parallax>
          <Parallax speed={-0.07}>
            <div
              style={{
                rotate: 'calc(-3deg + var(--parallax-n, 0) * 0.022deg)',
                transform: 'perspective(1400px) rotateY(calc(var(--parallax-n, 0) * -0.018deg))',
              }}
              className="relative z-10 overflow-hidden rounded-[2rem] shadow-[0_30px_50px_-30px_rgb(43_22_9/0.55)]"
            >
              {/* TODO: swap for a real photo of a gift basket from the shop when available. */}
              <Photo
                src="/brand/cesta.webp"
                className="object-[58%_center]"
                alt="Cesta de presente montada com produtos naturais da Castanha Brasil"
                hint="Aqui vai a foto de uma cesta de presente"
                prompt="Overhead photo of a rustic gift basket on a kraft paper surface, filled with bagged Brazil nuts, loose-leaf teas, small jars of spices, a dried herb bundle and a red ribbon, warm natural window light, deep chestnut brown and fresh leaf green accents, shallow depth of field, editorial food photography"
                width={4}
                height={5}
                sizes="(min-width: 1024px) 560px, 90vw"
              />
            </div>
          </Parallax>
        </div>

        <div>
          <Reveal>
            <p className="tag text-leaf-deep">Cestas e presentes</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,5.5vw,4.6rem)] text-balance">
              Presente que <em className="text-leaf-deep">tem cuidado</em> dentro
            </h2>
            <p className="text-paper-mute mt-6 max-w-lg text-lg leading-relaxed">
              Montamos cestas e presentes personalizados com os produtos da loja. Você conta para
              quem é, e a gente ajuda a escolher o que combina — inclusive nas datas especiais, como
              o Natal.
            </p>
            <ul className="mt-8 space-y-3 font-semibold">
              {[
                'Personalizadas do seu jeito',
                'Embalagens com a quantidade que você quiser',
                'Combinações de castanhas, chás e temperos',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Gift className="text-leaf-deep h-5 w-5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={`https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent('Olá! Gostaria de montar uma cesta de presente personalizada.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-chestnut-2 text-cream hover:bg-chestnut-3 mt-10 inline-flex min-h-13 items-center gap-2.5 rounded-full px-7 font-extrabold transition-colors"
            >
              <WhatsAppIcon />
              Montar minha cesta
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section
      id="visite"
      className="bg-chestnut-2 relative overflow-hidden px-4 py-24 sm:px-8 lg:py-32"
    >
      <NutSlot
        kind="brazil"
        spin={-1}
        className="-top-6 right-[7%] h-14 w-28 lg:-top-12 lg:h-24 lg:w-44"
      />
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="tag text-leaf">Visite a loja</p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] text-balance">
            No coração do <em className="text-leaf">Bairro Alto</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="h-full">
            <div className="border-line bg-chestnut h-full rounded-3xl border p-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-leaf mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
                <div>
                  <p className="display text-3xl">{site.address.street}</p>
                  <p className="text-mute mt-2 text-lg">
                    {site.address.neighborhood}, {site.address.city} - {site.address.state} · CEP{' '}
                    {site.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-leaf text-chestnut hover:bg-leaf-soft inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-extrabold transition-colors"
                >
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  Traçar rota
                  <span className="sr-only"> no Google Maps (abre em nova aba)</span>
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-line-bright hover:border-leaf hover:text-leaf inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 font-bold transition-colors"
                >
                  <Star className="h-5 w-5" aria-hidden="true" />
                  {site.rating.value} · {site.rating.count} avaliações
                  <span className="sr-only"> no Google (abre em nova aba)</span>
                </a>
              </div>

              <div className="border-line mt-8 border-t pt-6">
                <p className="text-mute flex items-center gap-2 text-sm">
                  <ShoppingBag className="text-leaf h-4 w-4" aria-hidden="true" />
                  Prefere pedir sem sair de casa? Procure a Castanha Brasil no iFood ou chame no
                  WhatsApp.
                </p>
                {/* TODO: confirm with client — add the iFood store link here when available. */}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="h-full">
            <div className="bg-paper text-chestnut-2 h-full rounded-3xl p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="display flex items-center gap-3 text-3xl">
                  <Clock className="text-leaf-deep h-7 w-7" aria-hidden="true" />
                  Horários
                </h3>
                <OpenNow className="text-leaf-deep" />
              </div>
              <dl className="divide-paper-line mt-6 divide-y">
                {site.hours.map((h) => (
                  <div key={h.label} className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="font-bold">{h.label}</dt>
                    <dd className={h.time === 'Fechado' ? 'text-paper-mute' : 'display text-xl'}>
                      {h.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={site.phoneHref}
                className="text-leaf-deep mt-4 inline-flex min-h-11 items-center gap-2 font-extrabold"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
        <p className="sr-only">{addressLine}</p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section
      id="duvidas"
      className="bg-paper text-chestnut-2 grain relative px-4 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="tag text-leaf-deep">Dúvidas</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5vw,4rem)] text-balance">
            Perguntas <em className="text-leaf-deep">frequentes</em>
          </h2>
          <div className="relative mt-12 h-44 max-lg:hidden">
            <NutSlot kind="cashew" className="top-1/2 left-2 h-20 w-40 -translate-y-1/2" />
            <NutSlot kind="pumpkin" spin={-1} className="top-6 left-44 h-10 w-20" />
          </div>
        </Reveal>
        <div className="divide-paper-line border-paper-line divide-y border-y">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-2">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                {faq.q}
                <Plus
                  className="faq-plus text-leaf-deep h-6 w-6 shrink-0 transition-transform"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-paper-mute max-w-2xl pb-4 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contato"
      className="bg-leaf text-chestnut relative overflow-hidden px-4 py-24 sm:px-8 lg:py-32"
    >
      <NutSlot
        kind="pumpkin"
        className="top-5 left-4 h-9 w-[4.5rem] lg:top-12 lg:left-[6%] lg:h-14 lg:w-28"
      />
      <NutSlot
        kind="brazil"
        spin={-1}
        className="right-4 bottom-4 h-14 w-28 lg:right-[6%] lg:bottom-12 lg:h-24 lg:w-44"
      />
      <NutSlot kind="cashew" className="bottom-14 left-[8%] h-16 w-32 max-lg:hidden" />
      <Parallax
        speed={0.15}
        mode="x"
        className="pointer-events-none absolute top-1/2 -left-10 -translate-y-1/2 whitespace-nowrap"
      >
        <span className="display text-[clamp(8rem,26vw,24rem)] text-transparent select-none [-webkit-text-stroke:1.5px_rgb(31_15_7/0.14)]">
          natural
        </span>
      </Parallax>
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <h2 className="display text-[clamp(2.6rem,7vw,5.5rem)] text-balance">
            Vamos conversar sobre o que você procura?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg font-semibold">
            Chame no WhatsApp para tirar dúvidas, pedir um produto ou combinar uma cesta de
            presente.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-chestnut text-cream hover:bg-chestnut-3 inline-flex min-h-14 items-center gap-2.5 rounded-full px-8 text-lg font-extrabold transition-colors"
            >
              <WhatsAppIcon />
              {site.phone}
              <span className="sr-only"> — chamar no WhatsApp (abre em nova aba)</span>
            </a>
            <a
              href={site.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="border-chestnut/40 hover:bg-chestnut/10 inline-flex min-h-14 items-center gap-2.5 rounded-full border-2 px-8 text-lg font-extrabold transition-colors"
            >
              <Camera className="h-5 w-5" aria-hidden="true" />
              @castanhabrasil.cwb
              <span className="sr-only"> no Instagram (abre em nova aba)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
