import { developer, developerWhatsappUrl, fullAddress, site } from '@/config/site.config';
import { Wordmark } from './Brand';

export function Footer() {
  return (
    <footer className="bg-ink border-chalk/10 border-t pt-14 pb-28 lg:pb-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <Wordmark />
          <div className="text-mist space-y-1 text-sm">
            <p>{fullAddress}</p>
            <p>
              <a href={site.phoneHref} className="hover:text-chalk">
                {site.phone}
              </a>
            </p>
          </div>
          <a
            href={site.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-chalk hover:text-red-bright text-sm font-bold tracking-wider uppercase"
          >
            {site.socialLinks.instagramHandle}
            <span className="sr-only"> no Instagram (abre em nova aba)</span>
          </a>
        </div>
        <div className="border-chalk/10 text-mist mt-12 flex flex-col justify-between gap-3 border-t pt-6 text-sm md:flex-row">
          <p>
            {site.brandFull}. Boxe e condicionamento físico em Curitiba desde {site.foundedYear}.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href={developerWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar com ${developer.name} no WhatsApp (abre em nova aba)`}
              className="text-chalk decoration-red-bright font-semibold underline underline-offset-4"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
