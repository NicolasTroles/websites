import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { policies, policiesPath } from '@/config/site.config';

export const metadata: Metadata = {
  title: 'Políticas de serviço',
  description:
    'Regras de contratação, cancelamento, reembolso e privacidade das consultas de tarot do Símbolos que Guiam.',
  alternates: { canonical: policiesPath },
};

export default function PoliciesPage() {
  return (
    <main id="conteudo" className="bg-paper text-ink pt-36 pb-24 lg:pt-44 lg:pb-36">
      <div className="shell grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)]">Políticas de serviço</h1>
          <div className="mt-6 max-w-[46ch] space-y-4">
            <p>
              Antes de realizar uma consulta, é importante que você conheça como funciona a
              prestação do serviço, quais são as condições da contratação e como suas informações
              são tratadas.
            </p>
            <p>
              A leitura das políticas ajuda você a entender seus direitos, suas responsabilidades e
              o que esperar em cada etapa.
            </p>
          </div>
        </div>
        <ul className="border-ink/25 border-b">
          {policies.map((policy) => (
            <li key={policy.slug} className="border-ink/25 border-t">
              <Link
                href={`${policiesPath}/${policy.slug}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-6 py-8"
              >
                <span>
                  <span className="font-display group-hover:text-copper block text-[1.875rem] leading-tight transition-colors">
                    {policy.title}
                  </span>
                  <span className="mt-2 block max-w-[54ch]">{policy.summary}</span>
                </span>
                <ArrowRight
                  className="text-copper h-6 w-6 transition-transform group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
