import Image from 'next/image';
import { steps } from '@/config/content';
import { site, whatsappUrl } from '@/config/site.config';
import { Scene } from './Scene';
import { Walk } from './Walk';
import { WhatsAppButton } from './WhatsAppButton';

/**
 * Same opening as the client's current site: the night street, the name large in
 * the centre and the CRECI below. Scrolling goes into the photo and carries on
 * down the street in 3D, one stop per step of the purchase.
 */
export function Hero() {
  return (
    <Walk>
      <div className="walk-stage">
        <Scene />
        <div className="walk-photo">
          <Image
            src="/images/rua.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-[51%_60%]"
          />
          <div className="absolute inset-0 bg-[#040a12]/60" />
        </div>

        <div className="walk-title">
          <h1 className="text-[clamp(3.1rem,10vw,6.5rem)] leading-none font-bold">
            <span className="sr-only">Valmir </span>
            {site.brand}
          </h1>
          <p className="mt-6 text-lg sm:text-[1.35rem]">
            Corretor de imóveis em São José dos Pinhais
            <span className="block sm:inline">
              <span className="hidden sm:inline">, </span>
              {site.creci}
            </span>
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <WhatsAppButton href={whatsappUrl}>Falar com o Maldonado</WhatsAppButton>
            <a href="#imoveis" className="nav-line inline-flex min-h-11 items-center font-semibold">
              Ver imóveis à venda
            </a>
          </div>
        </div>
      </div>

      <div className="walk-steps">
        <h2 className="sr-only">Como funciona a compra de um imóvel</h2>
        <ol>
          {steps.map((step, i) => (
            <li key={step.title} data-n={i + 1} className="walk-step">
              <h3 className="text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.05] font-bold">
                {step.title}
              </h3>
              <p className="mt-4 max-w-[34ch] text-lg sm:text-xl">{step.text}</p>
              {i === steps.length - 1 && (
                <WhatsAppButton href={whatsappUrl} className="mt-7">
                  Começar a procurar
                </WhatsAppButton>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Walk>
  );
}
