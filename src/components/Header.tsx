import { Phone } from 'lucide-react';
import { site } from '@/config/site.config';
import { Brand } from './Brand';

const nav = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Como é feito' },
  { href: '#acabamentos', label: 'Acabamentos' },
  { href: '#na-obra', label: 'Na obra' },
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  return (
    <header className="border-line bg-paper/85 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" aria-label={`${site.brandFull}, início`}>
          <Brand />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink-soft hover:text-copper text-[0.95rem] font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={site.phoneHref}
          className="bg-ink text-paper hover:bg-copper inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span className="max-sm:sr-only">{site.phone}</span>
          <span className="sm:hidden" aria-hidden="true">
            Ligar
          </span>
        </a>
      </div>
    </header>
  );
}
