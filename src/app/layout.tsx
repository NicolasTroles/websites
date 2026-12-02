import type { Metadata, Viewport } from 'next';
import { Fraunces, Nunito } from 'next/font/google';
import { addressLine, faqs, products, site } from '@/config/site.config';
import './globals.css';

// Display: Fraunces — a soft, slightly wonky old-style serif. Warm and
// handmade, like the lettering on a kraft bag, nothing like a tech template.
const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  axes: ['SOFT', 'WONK', 'opsz'],
  display: 'swap',
});

const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#1f0f07',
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  '@id': `${site.seo.url}/#business`,
  name: site.brandFull,
  alternateName: site.brand,
  description: site.seo.description,
  url: site.seo.url,
  telephone: `+${site.whatsapp}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: 'BR',
    description: addressLine,
  },
  areaServed: site.areaServed,
  sameAs: [site.socialLinks.instagram],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '16:00',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Produtos naturais',
    itemListElement: products.map((product) => ({
      '@type': 'OfferCatalog',
      name: product.title,
      description: product.text,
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
    <html lang="pt-BR" className={`${fraunces.variable} ${nunito.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="bg-leaf text-chestnut sr-only z-100 rounded-full px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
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
