import { Phone } from 'lucide-react';
import { site, whatsappUrl } from '@/config/site.config';
import { WhatsAppButton } from './WhatsAppButton';

/** Fixed contact bar on small screens; slides in once the hero title is gone (globals.css). */
export function Actions() {
  return (
    <div className="actions bg-navy fixed inset-x-0 bottom-0 z-40 flex gap-3 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden">
      <WhatsAppButton href={whatsappUrl} className="grow">
        Falar com o Maldonado
      </WhatsAppButton>
      <a
        href={site.phoneHref}
        aria-label={`Ligar para ${site.phone}`}
        className="grid w-13 shrink-0 place-items-center rounded-lg border border-white/40 text-white"
      >
        <Phone aria-hidden="true" className="h-5 w-5" />
      </a>
    </div>
  );
}
