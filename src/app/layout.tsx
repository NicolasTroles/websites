import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Hanken_Grotesk } from 'next/font/google';
import { faqs, services } from '@/config/content';
import { mapsUrl, site } from '@/config/site.config';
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
  },
  twitter: {
    card: 'summary_large_image',
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

// AutoRepair matches the Google Business category (oficina mecânica). No
// aggregateRating on purpose: Google treats ratings a business publishes about
// itself as self-serving and ignores them. No openingHours until the client
// confirms the real schedule.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': `${site.seo.url}/#business`,
  name: site.brandFull,
  alternateName: site.legalName,
  description: site.seo.description,
  url: site.seo.url,
  telephone: `+${site.whatsapp}`,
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

// Same text as the visible FAQ — Google requires FAQ markup to match the page.
const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${shoulders.variable} ${hanken.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="bg-ember text-ink sr-only z-100 rounded-full px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          // JSON-LD built from our own config — no user input reaches it.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
