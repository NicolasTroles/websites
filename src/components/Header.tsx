import { navLinks, whatsappUrl } from '@/config/site.config';
import { Brand, WhatsAppIcon } from './Brand';

/** `home` is the path back to the one-page site; on the home itself it stays empty so anchors work in place. */
export function Header({ home = '' }: { home?: string }) {
  return (
    <header className="border-line bg-ink/80 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a href={home || '#topo'} aria-label="Nicolini Auto Center, página inicial">
          <Brand />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={`${home}${link.href}`}
                  className="text-mute hover:text-chrome text-sm font-medium tracking-wide transition-colors"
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
          className="bg-accent text-ink hover:bg-accent-soft inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors"
        >
          <WhatsAppIcon className="h-4.5 w-4.5" />
          <span className="max-sm:hidden">Orçamento no WhatsApp</span>
          <span className="sm:hidden">Orçamento</span>
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </header>
  );
}
