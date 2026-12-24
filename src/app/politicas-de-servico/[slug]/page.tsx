import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { policyTexts } from '@/config/policies';
import {
  policies,
  policiesPath,
  policiesUpdatedAt,
  site,
  whatsappPolicyUrl,
} from '@/config/site.config';

type Props = PageProps<'/politicas-de-servico/[slug]'>;

const findPolicy = (slug: string) => policies.find((policy) => policy.slug === slug);

/** Any other slug is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const policy = findPolicy((await params).slug);
  if (!policy) return {};
  return {
    title: policy.title,
    description: policy.summary,
    alternates: { canonical: `${policiesPath}/${policy.slug}` },
  };
}

export default async function PolicyPage({ params }: Props) {
  const policy = findPolicy((await params).slug);
  if (!policy) notFound();
  const text = policyTexts[policy.key];

  return (
    <main id="conteudo" className="bg-paper text-ink pt-32 pb-24 lg:pt-40 lg:pb-36">
      <div className="shell grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:max-h-[calc(100svh-8rem)] lg:self-start lg:overflow-y-auto">
          <Link href={policiesPath} className="link-line text-copper inline-block py-2">
            Todas as políticas
          </Link>
          <details className="mt-4 lg:hidden">
            <summary className="link-line py-2 font-bold">Ver os itens desta política</summary>
            <Toc titles={text.sections.map((section) => section.title)} />
          </details>
          <nav aria-label="Itens desta política" className="mt-6 max-lg:hidden">
            <Toc titles={text.sections.map((section) => section.title)} />
          </nav>
        </div>

        <article className="max-w-[68ch]">
          <h1 className="text-[clamp(2.25rem,4.6vw,3.75rem)]">{policy.documentTitle}</h1>
          <p className="text-ink-soft mt-4">
            {site.brand}, {site.person}. Última atualização: {policiesUpdatedAt}
          </p>
          <div className="mt-8 space-y-4">
            {text.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {text.sections.map((section, i) => (
            <section key={section.title} id={`item-${i + 1}`} className="mt-12 scroll-mt-28">
              <h2 className="text-[1.75rem]">
                {i + 1}. {section.title}
              </h2>
              <div className="mt-4 space-y-4">
                {section.blocks.map((block, j) =>
                  Array.isArray(block) ? (
                    <ul key={j} className="marker:text-copper list-disc space-y-1.5 pl-6">
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j}>{block}</p>
                  ),
                )}
              </div>
            </section>
          ))}
          <div className="bg-paper-shade mt-16 rounded-[1.25rem] p-8">
            <p>Para dúvidas e solicitações sobre esta política, fale pelo WhatsApp {site.phone}.</p>
            <WhatsAppButton href={whatsappPolicyUrl} tone="copper" className="mt-5">
              Entrar em contato
            </WhatsAppButton>
          </div>
        </article>
      </div>
    </main>
  );
}

function Toc({ titles }: { titles: string[] }) {
  return (
    <ol className="text-base">
      {titles.map((title, i) => (
        <li key={title}>
          <a href={`#item-${i + 1}`} className="hover:text-copper block py-1.5 leading-snug">
            {i + 1}. {title}
          </a>
        </li>
      ))}
    </ol>
  );
}
