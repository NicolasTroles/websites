import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree, JetBrains_Mono } from 'next/font/google';
import { faqs, services } from '@/config/content';
import { site } from '@/config/site.config';
import './globals.css';

// Display: Bricolage Grotesque — chunky, slightly quirky grotesque that reads
// as a workshop sign, not a corporate template.
const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
});

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

// Technical readouts: temperatures, step labels, tags.
const mono = JetBrains_Mono({
  variable: '--font-jb',
  subsets: ['latin'],
  weight: ['500', '700'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#14110f',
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

// LocalBusiness: schema.org has no appliance-repair type. No address,
// openingHours or aggregateRating until the client confirms real data.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${site.seo.url}/#business`,
  name: site.brandFull,
  alternateName: site.brand,
  description: site.seo.description,
  url: site.seo.url,
  telephone: `+${site.whatsapp}`,
  areaServed: site.areaServedShort,
  slogan: site.tagline,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Conserto de eletrodomésticos e refrigeração residencial',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `Conserto de ${service.title.toLowerCase()}`,
        description: service.text,
        provider: { '@id': `${site.seo.url}/#business` },
        areaServed: site.areaServedShort,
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
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${figtree.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="bg-volt text-ink sr-only z-100 rounded-full px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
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
