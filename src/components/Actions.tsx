import { whatsappUrl } from '@/config/site.config';
import { WhatsAppButton } from './WhatsAppButton';

/** Fixed contact bar on small screens: WhatsApp is the only booking channel. */
export function Actions() {
  return (
    <div className="bg-wall-deep/95 fixed inset-x-0 bottom-0 z-40 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden">
      <WhatsAppButton href={whatsappUrl} className="w-full">
        Solicitar consulta
      </WhatsAppButton>
    </div>
  );
}
