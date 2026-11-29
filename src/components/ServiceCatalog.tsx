'use client';

import { useRef } from 'react';
import { ArrowRight, Check, Droplets, Gem, PaintBucket, ShieldCheck, X } from 'lucide-react';
import { whatsappLink } from '@/config/site.config';
import {
  brl,
  serviceGroups,
  serviceItems,
  serviceWhatsappMessage,
  type ServiceItem,
} from '@/config/services';
import { WhatsAppIcon } from './Brand';
import { Reveal } from './Reveal';

const groupIcons = {
  lavagens: Droplets,
  tratamentos: PaintBucket,
  pacotes: ShieldCheck,
  avulsos: Gem,
} as const;

const whatsappFor = (name: string) => whatsappLink(serviceWhatsappMessage(name));

function Prices({ item, large = false }: { item: ServiceItem; large?: boolean }) {
  if (!item.prices) {
    return <p className="text-haze text-sm leading-relaxed">{item.priceNote}</p>;
  }
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-2">
      {item.prices.map((price) => (
        <div key={price.label}>
          <dt className="eyebrow text-dim text-[10px]">{price.label}</dt>
          <dd
            className={`font-display text-neon font-semibold tabular-nums ${large ? 'text-3xl' : 'text-xl'}`}
          >
            {brl(price.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function WhatsAppButton({ name, className = '' }: { name: string; className?: string }) {
  return (
    <a
      href={whatsappFor(name)}
      target="_blank"
      rel="noopener noreferrer"
      className={`bg-neon text-neon-ink hover:bg-neon-soft inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 font-semibold transition-colors ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      Quero este serviço
      <span className="sr-only">: {name} (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

function Details({ item }: { item: ServiceItem }) {
  return (
    <div className="space-y-8">
      <p className="text-frost text-lg leading-relaxed text-pretty">{item.summary}</p>

      <section aria-labelledby={`${item.id}-inclui`}>
        <h3 id={`${item.id}-inclui`} className="eyebrow text-neon">
          O que está incluso
        </h3>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {item.checklist.map((block) => (
            <div key={block.title}>
              <h4 className="font-display text-sm font-medium">{block.title}</h4>
              <ul className="mt-3 space-y-2">
                {block.items.map((entry) => (
                  <li key={entry} className="text-haze flex gap-2.5 text-[15px] leading-snug">
                    <Check className="text-neon mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby={`${item.id}-como`}>
        <h3 id={`${item.id}-como`} className="eyebrow text-neon">
          Como é feito
        </h3>
        <div className="text-haze mt-4 space-y-4 leading-relaxed">
          {item.how.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby={`${item.id}-ideal`}>
        <h3 id={`${item.id}-ideal`} className="eyebrow text-neon">
          Indicado para
        </h3>
        <p className="text-haze mt-4 leading-relaxed">{item.idealFor}</p>
      </section>
    </div>
  );
}

function ServiceCard({ item, index }: { item: ServiceItem; index: number }) {
  const GroupIcon = groupIcons[item.group];
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
  };
  const close = () => dialogRef.current?.close();

  return (
    <Reveal
      as="article"
      delay={(index % 3) * 90}
      className={`bg-carbon hover:border-neon/45 flex flex-col rounded-3xl border p-6 transition-colors sm:p-7 ${item.badge ? 'border-neon/35' : 'border-line'}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="border-line-bright text-neon inline-flex h-12 w-12 items-center justify-center rounded-full border">
          <GroupIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </span>
        {item.badge && (
          <span className="eyebrow bg-neon text-neon-ink rounded-full px-3 py-1.5 text-[9px]">
            {item.badge}
          </span>
        )}
      </div>

      <h4 className="font-display mt-6 text-xl font-semibold tracking-tight">{item.name}</h4>
      <p className="text-frost mt-1.5 text-[15px] leading-snug">{item.headline}</p>
      <p className="text-haze mt-3 text-[15px] leading-relaxed">{item.summary}</p>

      <div className="border-line mt-6 flex-1 border-t pt-5">
        <Prices item={item} />
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <WhatsAppButton name={item.name} />
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className="border-line-bright text-frost hover:border-neon hover:text-neon inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border px-6 font-medium transition-colors"
        >
          Ver detalhes
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> de {item.name}</span>
        </button>
      </div>

      {/* The dialog content is rendered with the page (not on click), so
          search engines and AI crawlers read the full description. */}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${item.id}-title`}
        onClose={() => {
          document.documentElement.style.overflow = '';
        }}
        onClick={(event) => {
          // A click on the backdrop lands on the <dialog> element itself.
          if (event.target === event.currentTarget) close();
        }}
        className="border-line-bright bg-carbon text-frost backdrop:bg-night/85 m-auto max-h-[92dvh] w-[min(46rem,calc(100%-1.5rem))] overflow-hidden rounded-3xl border p-0 backdrop:backdrop-blur-sm"
      >
        <div className="max-h-[92dvh] overflow-y-auto overscroll-contain">
          <div className="border-line bg-carbon/95 sticky top-0 z-10 flex items-start justify-between gap-4 border-b p-5 backdrop-blur sm:p-7">
            <div>
              {item.badge && <p className="eyebrow text-neon mb-2 text-[10px]">{item.badge}</p>}
              <h3
                id={`${item.id}-title`}
                className="font-display text-xl font-semibold tracking-tight sm:text-2xl"
              >
                {item.name}
              </h3>
              <p className="text-haze mt-1.5 text-sm">{item.headline}</p>
            </div>
            <button
              type="button"
              onClick={close}
              className="border-line-bright text-frost hover:border-neon hover:text-neon inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Fechar detalhes</span>
            </button>
          </div>

          <div className="p-5 sm:p-7">
            <Details item={item} />
          </div>

          <div className="border-line bg-carbon sticky bottom-0 flex flex-col gap-4 border-t p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <Prices item={item} large />
            <WhatsAppButton name={item.name} className="w-full sm:w-auto" />
          </div>
        </div>
      </dialog>
    </Reveal>
  );
}

export function ServiceCatalog() {
  let index = 0;
  return (
    <div className="mt-16 space-y-20">
      {serviceGroups.map((group) => {
        const items = serviceItems.filter((item) => item.group === group.id);
        return (
          <div key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
            <div className="max-w-2xl">
              <h3
                id={`${group.id}-title`}
                className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {group.title}
              </h3>
              <p className="text-haze mt-3 leading-relaxed text-pretty">{group.intro}</p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <ServiceCard key={item.id} item={item} index={index++} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
