import { Brand } from './Brand';
import { developer, developerWhatsappUrl, site } from '@/config/site.config';

export function Footer() {
  const year = site.seo.lastModified.slice(0, 4);
  return (
    <footer className="bg-wood on-dark text-paper border-line-dark border-t pb-28 lg:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Brand tone="dark" />
        <p className="text-paper/75 text-sm">
          {site.address.district}, {site.address.city} - {site.address.state}. Empresa com CNPJ.
        </p>
      </div>
      <div className="border-line-dark mx-auto flex max-w-7xl flex-col gap-2 border-t px-5 pt-6 text-sm lg:flex-row lg:justify-between lg:px-8">
        <p className="text-paper/75">
          © {year} {site.brandFull}. Todos os direitos reservados.
        </p>
        <p className="text-paper/75">
          Desenvolvido por{' '}
          <a
            href={developerWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Falar com ${developer.name} no WhatsApp (abre em nova aba)`}
            className="text-glow font-semibold underline underline-offset-4"
          >
            {developer.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
