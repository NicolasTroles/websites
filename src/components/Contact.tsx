import { Clock, MapPin, Phone } from 'lucide-react';
import { fullAddress, mapsEmbedUrl, mapsUrl, site, whatsappUrl } from '@/config/site.config';
import { InstagramIcon, WhatsAppIcon } from './Brand';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal variant="face">
            <p className="eyebrow text-accent">Contato</p>
            <h2 id="contato-title" className="display mt-3 text-[clamp(2.6rem,6vw,5rem)]">
              Manda uma foto da roda
            </h2>
            <p className="text-mute mt-6 max-w-lg text-lg leading-relaxed">
              Pelo WhatsApp a gente olha o estrago, diz se tem conserto e passa valor e prazo. Se
              puder, mande o modelo do carro (ou da moto) e o aro.
            </p>
          </Reveal>

          <Reveal>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-ink hover:bg-accent-soft mt-8 inline-flex min-h-14 items-center gap-2.5 rounded-full px-8 text-lg font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Chamar no WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>

            <ul className="mt-10 space-y-5">
              <li className="flex gap-4">
                <MapPin className="text-accent mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block font-semibold">{site.address.street}</span>
                  <span className="text-mute">
                    {site.address.district}, {site.address.city} - {site.address.state} ·{' '}
                    {site.address.postalCode}
                  </span>
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-accent mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                <a href={site.phoneHref} className="font-semibold hover:underline">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-4">
                <Clock className="text-accent mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                <ul className="text-mute">
                  {site.openingHours.map((h) => (
                    <li key={h.label}>
                      {h.label}: {h.opens ? `${h.opens} às ${h.closes}` : 'Fechada'}
                    </li>
                  ))}
                  <li className="text-chrome font-medium">Não fechamos para o almoço</li>
                </ul>
              </li>
              <li className="flex gap-4">
                <InstagramIcon className="text-accent mt-1 h-5 w-5 shrink-0" />
                <a
                  href={site.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  @nicoliniautocenter
                  <span className="sr-only"> no Instagram (abre em nova aba)</span>
                </a>
              </li>
            </ul>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-line-bright hover:border-accent mt-8 inline-flex items-center gap-3 rounded-2xl border px-5 py-4 transition-colors"
            >
              <span className="text-sm">
                <strong className="text-chrome">Bem avaliado no Google</strong>
                <span className="text-mute block">Ver avaliações no Google Maps</span>
              </span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </Reveal>
        </div>

        <Reveal className="[&>*]:h-full">
          <div className="border-line relative min-h-96 overflow-hidden rounded-3xl border lg:min-h-full">
            <iframe
              title={`Mapa: ${fullAddress}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[0.4] hue-rotate-180 invert-[0.92]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
