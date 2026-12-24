import { fullAddress, mapsEmbedUrl, mapsUrl, site, whatsappUrl } from '@/config/site.config';
import { WhatsAppButton } from './WhatsAppButton';

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="section scroll-mt-10 pt-0!">
      <div className="shell">
        <div className="bg-mist grid overflow-hidden rounded-2xl lg:grid-cols-2">
          <div className="p-7 sm:p-12">
            <h2 id="contato-title" className="h2">
              Fale com o Maldonado
            </h2>
            <address className="mt-8 space-y-5 not-italic">
              <p>
                <span className="text-ink-soft block">Telefone e WhatsApp</span>
                <a
                  href={site.phoneHref}
                  className="inline-flex min-h-11 items-center text-2xl font-bold hover:underline"
                >
                  {site.phone}
                </a>
              </p>
              <p>
                <span className="text-ink-soft block">Endereço</span>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
                  {fullAddress}
                  <span className="sr-only"> (abre o mapa em nova aba)</span>
                </a>
              </p>
              <div>
                <p className="text-ink-soft">Atendimento</p>
                {site.openingHours.map((hours) => (
                  <p key={hours.label}>
                    {hours.label}:{' '}
                    {hours.opens ? `das ${hours.opens} às ${hours.closes}` : 'fechado'}
                  </p>
                ))}
              </div>
            </address>
            <WhatsAppButton href={whatsappUrl} tone="navy" className="mt-9">
              Chamar no WhatsApp
            </WhatsAppButton>
          </div>
          <iframe
            src={mapsEmbedUrl}
            title="Mapa com o endereço do Maldonado Corretor de Imóveis"
            loading="lazy"
            className="h-80 w-full border-0 lg:h-full lg:min-h-[30rem]"
          />
        </div>
      </div>
    </section>
  );
}
