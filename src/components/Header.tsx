import { whatsappUrl } from '@/config/site.config';
import { Wordmark, WhatsAppIcon } from './Brand';

const nav = [
  { href: '#estudio', label: 'O estúdio' },
  { href: '#treinos', label: 'Treinos' },
  { href: '#horarios', label: 'Horários' },
  { href: '#professores', label: 'Professores' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  return (
    <header className="bg-ink/85 border-chalk/10 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <a href="#topo" aria-label="Studio Billy Boxing, voltar ao início">
          <Wordmark />
        </a>
        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="flex gap-7 text-sm font-semibold tracking-wider uppercase">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-mist hover:text-chalk py-2 transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red hover:bg-red-deep hidden min-h-11 items-center gap-2 px-5 text-sm font-bold tracking-wider uppercase transition-colors duration-200 sm:inline-flex"
        >
          <WhatsAppIcon className="h-4.5 w-4.5" />
          Marcar aula
          <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
        </a>
      </div>
    </header>
  );
}
