import type { Metadata } from 'next';
import Link from 'next/link';
import { NUMERALS } from '@/components/Sections';
import { TarotCard } from '@/components/TarotCard';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { consultations, steps } from '@/config/content';
import {
  consultationUrl,
  policiesPath,
  requestPath,
  site,
  whatsappHelpUrl,
} from '@/config/site.config';

export const metadata: Metadata = {
  title: 'Solicite sua consulta de tarot',
  description: `Escolha a consulta e fale com ${site.person} pelo WhatsApp. Entrega em ${site.delivery.deadline}, com ${site.delivery.format}.`,
  alternates: { canonical: requestPath },
};

export default function RequestPage() {
  return (
    <main id="conteudo">
      <section className="table-light pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="shell">
          <h1 className="text-[clamp(2.75rem,6vw,5rem)]">Solicite sua consulta</h1>
          <p className="mt-6 max-w-[48ch] text-[1.3125rem]">
            Escolha uma das quatro consultas. O botão abre o WhatsApp com a mensagem pronta, é só
            enviar.
          </p>
          <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {consultations.map((item) => (
              <li key={item.id} className="flex flex-col">
                <TarotCard
                  name={item.card}
                  alt={item.cardAlt}
                  sizes="(min-width: 1024px) 260px, 180px"
                  eager
                  className="w-44 lg:w-full"
                />
                <h2 className="mt-6 text-[1.75rem]">{item.title}</h2>
                <p className="mt-2 mb-5">{item.lead}</p>
                <WhatsAppButton href={consultationUrl(item.title)} className="mt-auto">
                  Solicitar
                </WhatsAppButton>
              </li>
            ))}
          </ul>
          <p className="mt-14">
            Ficou em dúvida entre elas?{' '}
            <a
              href={whatsappHelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line text-gold font-bold"
            >
              Peça ajuda para escolher
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-paper text-ink py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-24">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)]">O que acontece depois</h2>
            <ol className="mt-8">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="border-ink/20 grid grid-cols-[3.5rem_1fr] border-t py-5"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-copper text-3xl leading-none"
                  >
                    {NUMERALS[i]}
                  </span>
                  <div>
                    <h3 className="text-[1.375rem]">{step.title}</h3>
                    <p className="mt-1.5 max-w-[52ch]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-paper-shade h-fit rounded-[1.25rem] p-8">
            <dl className="space-y-6">
              <div>
                <dt className="font-bold">Prazo</dt>
                <dd>Até 3 dias úteis, contados do envio do formulário completo.</dd>
              </div>
              <div>
                <dt className="font-bold">Formato</dt>
                <dd>Foto do jogo e áudios pelo WhatsApp.</dd>
              </div>
              <div>
                <dt className="font-bold">Dúvidas sobre a leitura</dt>
                <dd>Até 1 dia após a entrega.</dd>
              </div>
              <div>
                <dt className="font-bold">Para quem</dt>
                <dd>Pessoas com 18 anos ou mais.</dd>
              </div>
            </dl>
            <p className="mt-6">
              Antes de contratar, leia as{' '}
              <Link href={policiesPath} className="link-line text-copper font-bold">
                políticas de serviço
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
