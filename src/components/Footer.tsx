import { developer, developerWhatsappUrl, navLinks, site } from '@/config/site.config';
import { Brand } from './Brand';

export function Footer() {
  return (
    <footer className="bg-navy pt-16 pb-28 text-white lg:pb-10">
      <div className="shell">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <Brand />
            <p className="mt-5 text-white/80">
              {site.role}
              <br />
              {site.creci} e {site.cnai}
            </p>
          </div>
          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-x-12 gap-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center hover:underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href={site.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:underline"
            >
              Instagram
            </a>
            <a
              href={site.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:underline"
            >
              Facebook
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-white/20 pt-6 text-base text-white/80">
          <p>© 2026 {site.brandFull}</p>
          <p>
            Desenvolvido por{' '}
            <a
              href={developerWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar com ${developer.name} no WhatsApp (abre em nova aba)`}
              className="font-semibold text-white underline underline-offset-4"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
