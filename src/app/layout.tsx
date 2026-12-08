import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Figtree } from 'next/font/google';
import { Actions } from '@/components/Actions';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { fullAddress, site, whatsappUrl } from '@/config/site.config';
import './globals.css';

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const body = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url),
  title: site.seo.title,
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: site.seo.locale,
    url: site.seo.url,
    siteName: site.brandFull,
    title: site.seo.title,
    description: site.seo.description,
    images: [
      {
        url: '/og-lixamento.jpg',
        width: 1200,
        height: 630,
        alt: `${site.brandFull}: logotipo e lixadeira sobre piso de tacos`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.seo.title,
    description: site.seo.description,
    images: ['/og-lixamento.jpg'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#1a0d07',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${site.seo.url}/#business`,
  name: site.brandFull,
  description: site.seo.description,
  url: site.seo.url,
  image: `${site.seo.url}/og-lixamento.jpg`,
  telephone: '+5541998369412',
  email: site.email,
  founder: { '@type': 'Person', name: 'Marcos' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: { '@type': 'City', name: 'Curitiba' },
  sameAs: [site.socialLinks.instagram],
  makesOffer: [
    'Lixamento de assoalho',
    'Lixamento de tacos',
    'Aplicação de sinteco',
    'Aplicação de cera',
    'Mármore e granito',
    'Mosaico e porcelanato',
    'Reformas em geral',
  ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  potentialAction: { '@type': 'ContactAction', target: whatsappUrl },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>
        <a href="#conteudo" className="skip-link">
          Ir para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <Actions />
      </body>
    </html>
  );
}
