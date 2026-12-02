'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { gtmId, site } from '@/config/site.config';

type DataLayer = Array<Record<string, unknown>>;

const WHATSAPP_PREFIX = `https://api.whatsapp.com/send?phone=${site.whatsapp}`;

/**
 * Google Tag Manager + a single delegated listener that pushes `whatsapp_click`
 * to the dataLayer for every link to the business WhatsApp (header, hero,
 * services, contact, mobile bar, guide page). New WhatsApp buttons are tracked
 * automatically; the developer-credit link points to another number and is ignored.
 */
export function Analytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!link || !link.href.startsWith(WHATSAPP_PREFIX)) return;

      const w = window as unknown as { dataLayer?: DataLayer };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: 'whatsapp_click',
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
    <Script id="gtm-init" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';document.head.appendChild(s);`}
    </Script>
  );
}
