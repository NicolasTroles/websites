import Image from 'next/image';
import Link from 'next/link';
import {
  developer,
  developerWhatsappUrl,
  policies,
  policiesPath,
  requestPath,
  site,
  whatsappUrl,
} from '@/config/site.config';
import { WhatsAppButton } from './WhatsAppButton';

const social = [
  { label: 'Instagram', href: site.socialLinks.instagram },
  { label: 'TikTok', href: site.socialLinks.tiktok },
  { label: 'YouTube', href: site.socialLinks.youtube },
  { label: 'Blog', href: site.socialLinks.blog },
];

export function Footer() {
  return (
    <footer id="contato" className="bg-wall-deep pt-24 pb-32 lg:pt-32 lg:pb-12">
      <div className="shell">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="max-w-[16ch] text-[clamp(2.5rem,5.6vw,4.75rem)]">
              Qual é a sua pergunta?
            </h2>
            <p className="mt-5 max-w-[44ch]">
              Mande uma mensagem no WhatsApp {site.phone}. As conversas são respondidas conforme a
              minha agenda.
            </p>
            <WhatsAppButton href={whatsappUrl} className="mt-8">
              Falar com a Nathalia
            </WhatsAppButton>
          </div>
          <Image
            src="/images/logo.webp"
            alt=""
            width={853}
            height={1171}
            sizes="220px"
            className="hidden w-52 lg:block"
          />
        </div>

        <div className="border-paper/20 mt-20 grid gap-10 border-t pt-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <p>
            <span className="font-display block text-2xl">{site.brand}</span>
            {site.person}, {site.role.toLowerCase()} em {site.city}
            <br />
            {site.tagline}
          </p>
          <nav aria-label="Redes sociais">
            <p className="font-bold">Onde me encontrar</p>
            <ul className="mt-2">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold inline-block py-1.5 transition-colors"
                  >
                    {item.label}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Serviço e políticas">
            <p className="font-bold">Serviço</p>
            <ul className="mt-2">
              <li>
                <Link
                  href={requestPath}
                  className="hover:text-gold inline-block py-1.5 transition-colors"
                >
                  Solicite sua consulta
                </Link>
              </li>
              {policies.map((policy) => (
                <li key={policy.slug}>
                  <Link
                    href={`${policiesPath}/${policy.slug}`}
                    className="hover:text-gold inline-block py-1.5 transition-colors"
                  >
                    {policy.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 text-base">
          <p>{site.brand}. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por{' '}
            <a
              href={developerWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar com ${developer.name} no WhatsApp (abre em nova aba)`}
              className="link-line"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
