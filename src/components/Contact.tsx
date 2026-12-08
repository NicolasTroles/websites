import { Mail, MapPin, Phone } from 'lucide-react';
import { fullAddress, mapsEmbedUrl, mapsUrl, site, whatsappUrl } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contato" className="bg-wood on-dark text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-32">
        <Reveal>
          <p className="text-glow text-sm font-semibold tracking-wide uppercase">Contato</p>
          <h2 className="font-display mt-3 text-5xl leading-[0.95] font-bold uppercase sm:text-7xl">
            Manda uma foto do piso e pede o orçamento
          </h2>
          <p className="text-paper/80 mt-6 max-w-md text-lg leading-relaxed">
            {site.hoursNote} Atendo {site.areaServed}.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-glow text-wood hover:bg-paper mt-8 inline-flex min-h-13 items-center gap-2.5 rounded-full px-8 text-base font-bold transition-colors"
          >
            <WhatsAppIcon />
            Chamar o Marcos no WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>

          <ul className="mt-10 grid gap-4 text-lg">
            <li className="flex items-start gap-3">
              <Phone className="text-glow mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="flex flex-col">
                <a href={site.phoneHref} className="hover:text-glow font-semibold">
                  {site.phone}
                </a>
                {site.otherPhones.map((p) => (
                  <a key={p.href} href={p.href} className="text-paper/80 hover:text-glow">
                    {p.label}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="text-glow mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:text-glow break-all">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="text-glow mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-glow"
              >
                {fullAddress}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="border-line-dark h-full min-h-80 overflow-hidden rounded-3xl border">
            <iframe
              title={`Mapa com a localização da ${site.brandFull}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-96 w-full border-0 contrast-[0.95] grayscale-[0.4]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
