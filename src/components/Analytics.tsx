'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { gaMeasurementId, site } from '@/config/site.config';

type Gtag = (command: 'event', name: string, params?: Record<string, unknown>) => void;

const WHATSAPP_PREFIX = `https://api.whatsapp.com/send?phone=${site.whatsapp}`;

/**
 * GA4 + a single delegated listener that fires `whatsapp_click` for every link
 * to the business WhatsApp (header, hero, catalog, contact, footer, mobile bar).
 * New WhatsApp buttons are tracked automatically; the developer-credit link
 * points to another number and is ignored.
 */
export function Analytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!link || !link.href.startsWith(WHATSAPP_PREFIX)) return;

      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      gtag?.('event', 'whatsapp_click', {
        link_text: link.textContent?.replace(/\s+/g, ' ').trim().slice(0, 100),
        link_url: link.href,
        section:
          link.closest('[id]')?.id ||
          (link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : 'page'),
        page_path: window.location.pathname,
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}');`}
      </Script>
    </>
  );
}
