import { Camera, ClipboardList, Phone, Tag, Wrench } from 'lucide-react';
import { site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Reveal } from './Reveal';

const checklist = [
  { Icon: Wrench, text: 'Qual é o aparelho (geladeira, freezer, máquina de lavar...)' },
  { Icon: Tag, text: 'Marca e modelo — a etiqueta do aparelho ajuda' },
  { Icon: ClipboardList, text: 'O que está acontecendo, desde quando' },
  { Icon: Camera, text: 'Foto ou vídeo do defeito, se der' },
];

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="bg-ink relative overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgb(255_106_19/0.16),transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal>
          <p className="tag text-volt">Contato</p>
          <h2
            id="contato-titulo"
            className="display mt-4 text-[clamp(2.4rem,6vw,4.8rem)] text-balance"
          >
            Chame o Donizete e conte o problema.
          </h2>
          <p className="text-mute mt-6 max-w-xl text-lg leading-relaxed text-pretty">
            O jeito mais rápido é o WhatsApp: você explica o defeito, manda uma foto e já combina o
            orçamento.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-volt text-ink hover:bg-volt-soft inline-flex min-h-14 items-center gap-2.5 rounded-full px-7 text-base font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chamar no WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a
              href={site.phoneHref}
              className="border-line-bright text-cream hover:border-cream inline-flex min-h-14 items-center gap-2 rounded-full border px-6 font-medium transition-colors"
            >
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
              {site.phone}
            </a>
          </div>

          <dl className="text-mute mt-10 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="text-cream font-semibold">Região:</dt>
              <dd>{site.areaServed}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-cream font-semibold">Atendimento:</dt>
              <dd>{site.openingHours}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120}>
          <div className="border-line-bright bg-bench rounded-[1.75rem] border p-7 sm:p-9">
            <h3 className="display text-2xl">Na mensagem, conte:</h3>
            <ul className="mt-6 space-y-4">
              {checklist.map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-4">
                  <span className="bg-ink text-volt grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-mute pt-1.5 leading-snug">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
