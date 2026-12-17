import { Clock, MapPin, Phone } from 'lucide-react';
import { fullAddress, mapsEmbedUrl, mapsUrl, site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="bg-navy relative overflow-hidden py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.3em] uppercase">
            <span className="bg-chalk text-ink px-2.5 py-1">Último round</span>
            <span className="text-mist">Contato</span>
          </p>
          <h2
            id="contato-title"
            className="font-display mt-6 text-6xl leading-[0.92] uppercase sm:text-7xl"
          >
            Bora fazer <span className="text-red-bright">boxe?</span>
          </h2>
          <p className="text-mist mt-6 max-w-lg text-lg leading-relaxed">
            Mande uma mensagem dizendo o horário que prefere. A resposta vem pelo WhatsApp, com
            valores e o que levar no primeiro dia.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red hover:bg-red-deep mt-9 inline-flex min-h-14 items-center gap-3 px-7 font-bold tracking-wider uppercase transition-colors duration-200"
          >
            <WhatsAppIcon />
            Chamar no WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>

          <dl className="mt-12 space-y-6">
            <div className="flex gap-4">
              <MapPin className="text-red-bright mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-mist text-xs font-bold tracking-[0.2em] uppercase">Endereço</dt>
                <dd className="mt-1 text-lg">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="decoration-red-bright underline-offset-4 hover:underline"
                  >
                    {fullAddress}
                    <span className="sr-only"> (abre o Google Maps em nova aba)</span>
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="text-red-bright mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-mist text-xs font-bold tracking-[0.2em] uppercase">Telefone</dt>
                <dd className="mt-1 text-lg">
                  <a
                    href={site.phoneHref}
                    className="decoration-red-bright underline-offset-4 hover:underline"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="text-red-bright mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-mist text-xs font-bold tracking-[0.2em] uppercase">Aulas</dt>
                <dd className="mt-1 text-lg">
                  Segunda, quarta e sexta às 7h. Segunda a sexta às 18h e 19h. Sábado e domingo
                  fechado.
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="border-chalk/15 relative min-h-[420px] border-4 shadow-[14px_14px_0_#cf2a2f]">
          <iframe
            src={mapsEmbedUrl}
            title={`Mapa: ${site.brandFull}, ${fullAddress}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full grayscale-[0.4]"
          />
        </div>
      </div>
    </section>
  );
}
