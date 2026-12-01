import { developer, developerWhatsappUrl, navLinks, site } from '@/config/site.config';
import { Brand } from './Brand';

export function Footer() {
  return (
    <footer className="border-line bg-ink relative overflow-hidden border-t pt-16 pb-28 lg:pb-12">
      <p
        aria-hidden="true"
        className="display ghost-word pointer-events-none absolute inset-x-0 -bottom-6 text-center text-[clamp(5rem,22vw,19rem)] leading-none select-none"
      >
        DONIZETE
      </p>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Brand />
            <p className="text-mute mt-5 leading-relaxed">
              {site.tagline}. {site.areaServedShort}.
            </p>
            <a
              href={site.phoneHref}
              className="text-cream hover:text-volt mt-3 inline-flex min-h-11 items-center font-semibold transition-colors"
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
            </ul>
          </nav>
        </div>

        <div className="border-line text-mute mt-12 flex flex-col gap-2 border-t pt-8 text-sm sm:flex-row sm:justify-between">
          <p>
            © {new Date(site.seo.lastModified).getFullYear()} {site.brandFull}. Todos os direitos
            reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href={developerWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar com ${developer.name} no WhatsApp`}
              className="text-cream hover:text-volt decoration-line-bright font-medium underline underline-offset-4 transition-colors"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
