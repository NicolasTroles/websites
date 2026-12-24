import type { ReactNode } from 'react';
import { WhatsAppIcon } from './Brand';

const tones = { gold: 'btn-gold', navy: 'btn-navy' } as const;

export function WhatsAppButton({
  href,
  children,
  tone = 'gold',
  className = '',
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${tones[tone]} ${className}`}
    >
      <WhatsAppIcon />
      <span>
        {children}
        <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
      </span>
    </a>
  );
}
