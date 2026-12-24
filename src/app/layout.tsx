import type { Metadata, Viewport } from 'next';
import { Mulish, Syncopate } from 'next/font/google';
import { Actions } from '@/components/Actions';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { faqs } from '@/config/content';
import { mapsUrl, site } from '@/config/site.config';
import './globals.css';

// Both faces come from the client's current site: Mulish for everything,
// Syncopate only for the wordmark.
const mulish = Mulish({ variable: '--font-mulish', subsets: ['latin'], display: 'swap' });
const syncopate = Syncopate({
  variable: '--font-syncopate',
  subsets: ['latin'],
  weight: '700',
  display: 'swap',
});

export const viewport: Viewport = { themeColor: '#101c2b' };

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
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

// No aggregateRating on purpose: Google ignores ratings a business publishes
// about itself.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'RealEstateAgent',
      '@id': `${site.seo.url}/#business`,
      name: site.brandFull,
      description: site.seo.description,
      url: site.seo.url,
      telephone: `+${site.whatsapp}`,
      image: `${site.seo.url}/opengraph-image.jpg`,
      hasMap: mapsUrl,
      areaServed: ['São José dos Pinhais', 'Curitiba'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      geo: { '@type': 'GeoCoordinates', ...site.geo },
      openingHoursSpecification: site.openingHours
        .filter((h) => h.days.length > 0)
        .map((h) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
      employee: {
        '@type': 'Person',
        name: site.person,
        jobTitle: site.role,
        identifier: [site.creci, site.cnai],
      },
      sameAs: Object.values(site.socialLinks),
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.seo.url}/#duvidas`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${mulish.variable} ${syncopate.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="bg-gold text-navy sr-only z-100 rounded-lg px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Pular para o conteúdo
        </a>
        <Header />
        {children}
        <Footer />
        <Actions />
        <script
          type="application/ld+json"
          // JSON-LD built from our own config, no user input reaches it.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
