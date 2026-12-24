import type { ReactNode } from 'react';
import { WhatsAppIcon } from './Brand';

export function WhatsAppButton({
  href,
  children,
  tone = 'gold',
  className = '',
}: {
  href: string;
  children: ReactNode;
  tone?: 'gold' | 'copper';
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${tone === 'gold' ? 'btn-gold' : 'btn-copper'} ${className}`}
    >
      <WhatsAppIcon />
      <span>
        {children}
        <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
      </span>
    </a>
  );
}
