import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Hanken_Grotesk } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { services } from '@/config/content';
import { gtmId, mapsUrl, site } from '@/config/site.config';
import './globals.css';

// Condensed industrial display face — stamped-steel feel, like wheel markings.
const shoulders = Big_Shoulders({
  variable: '--font-shoulders',
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  display: 'swap',
});

const hanken = Hanken_Grotesk({
  variable: '--font-hanken',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0d0e10',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url),
  title: site.seo.title,
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.brandFull,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: site.seo.locale,
    url: '/',
    siteName: site.brandFull,
    title: site.seo.title,
    description: site.seo.description,
    images: [
      {
        url: '/brand/og-azul.jpg',
        width: 1200,
        height: 630,
        alt: 'Roda de liga diamantada em uma oficina escura, com o nome Nicolini Auto Center, conserto e diamantação de rodas no Bairro Alto, Curitiba',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.seo.title,
    description: site.seo.description,
    images: ['/brand/og-azul.jpg'],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

// AutoRepair matches the Google Business category (oficina mecânica). No
// aggregateRating on purpose: Google treats ratings a business publishes about
// itself as self-serving and ignores them.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': `${site.seo.url}/#business`,
  name: site.brandFull,
  alternateName: site.legalName,
  description: site.seo.description,
  url: site.seo.url,
  telephone: `+${site.whatsapp}`,
  image: `${site.seo.url}/brand/og-azul.jpg`,
  hasMap: mapsUrl,
  areaServed: site.areaServed,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: site.openingHours
    .filter((h) => h.days.length > 0)
    .map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
  sameAs: [site.socialLinks.instagram],
  slogan: site.tagline,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços automotivos e recuperação de rodas',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.text,
        provider: { '@id': `${site.seo.url}/#business` },
        areaServed: site.areaServed,
      },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${shoulders.variable} ${hanken.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="bg-accent text-ink sr-only z-100 rounded-full px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Pular para o conteúdo
        </a>
        {children}
        <Analytics />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <script
          type="application/ld+json"
          // JSON-LD built from our own config — no user input reaches it.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
