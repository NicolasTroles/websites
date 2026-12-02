import { Camera } from 'lucide-react';
import { addressLine, developer, developerWhatsappUrl, navLinks, site } from '@/config/site.config';
import { Brand } from './Brand';

export function Footer() {
  return (
    <footer className="border-line bg-chestnut relative overflow-hidden border-t pt-16 pb-28 lg:pb-12">
      <p
        aria-hidden="true"
        className="display ghost-word pointer-events-none absolute inset-x-0 -bottom-4 text-center text-[clamp(4rem,17vw,15rem)] leading-none select-none"
      >
        castanha
      </p>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Brand />
            <p className="text-mute mt-5 leading-relaxed">
              {site.shortDescription}. {addressLine}.
            </p>
            <a
              href={site.phoneHref}
              className="text-cream hover:text-leaf mt-3 inline-flex min-h-11 items-center font-bold transition-colors"
            >
              {site.phone}
            </a>
          </div>

          <nav aria-label="Rodapé">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-mute hover:text-cream inline-flex min-h-11 items-center transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mute hover:text-cream inline-flex min-h-11 items-center gap-2 transition-colors"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  Instagram
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-line text-mute mt-12 flex flex-col gap-2 border-t pt-8 text-sm sm:flex-row sm:justify-between">
          <p>
            © {new Date(site.seo.lastModified).getFullYear()} {site.brandFull} Todos os direitos
            reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href={developerWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar com ${developer.name} no WhatsApp`}
              className="text-cream hover:text-leaf decoration-line-bright font-semibold underline underline-offset-4 transition-colors"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
