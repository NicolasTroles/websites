import type { Metadata, Viewport } from 'next';
import { Alegreya_Sans, Rosarivo } from 'next/font/google';
import { Actions } from '@/components/Actions';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { consultations } from '@/config/content';
import { site } from '@/config/site.config';
import './globals.css';

// Calligraphic book face, also used for the names on the drawn cards.
const rosarivo = Rosarivo({
  variable: '--font-rosarivo',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

const alegreya = Alegreya_Sans({
  variable: '--font-alegreya',
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#1f4a39',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url),
  title: { default: site.seo.title, template: `%s | ${site.brand}` },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.brand,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: site.seo.locale,
    siteName: site.brand,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.seo.url}/#business`,
  name: site.brand,
  description: site.seo.description,
  url: site.seo.url,
  telephone: `+${site.whatsapp}`,
  image: `${site.seo.url}/opengraph-image.jpg`,
  logo: `${site.seo.url}/images/logo.webp`,
  founder: { '@type': 'Person', name: site.person, jobTitle: site.role },
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: 'PR',
    addressCountry: 'BR',
  },
  sameAs: Object.values(site.socialLinks),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Consultas de tarot',
    itemListElement: consultations.map((item) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `Consulta de tarot ${item.title}`,
        description: `${item.lead} ${item.text}`,
      },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${rosarivo.variable} ${alegreya.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="bg-gold text-ink sr-only z-100 rounded-lg px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Pular para o conteúdo
        </a>
        <Header />
        {children}
        <Footer />
        <Actions />
        <script
          type="application/ld+json"
          // Built from our own config, no user input reaches it.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
