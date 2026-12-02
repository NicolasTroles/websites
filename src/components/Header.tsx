import { navLinks, whatsappUrl } from '@/config/site.config';
import { Brand, WhatsAppIcon } from './Brand';

/** Floating pill: brand, anchors on wide screens, WhatsApp always in reach. */
export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="border-line-bright/70 bg-chestnut/75 mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border py-2 pr-2 pl-4 backdrop-blur-xl">
        <a href="#conteudo" aria-label="Castanha Brasil — início" className="shrink-0">
          <Brand />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-mute hover:text-cream inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-leaf text-chestnut hover:bg-leaf-soft inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors"
        >
          <WhatsAppIcon className="h-4.5 w-4.5" />
          Chamar
          <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
        </a>
      </div>
    </header>
  );
}
