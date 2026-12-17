import type { Metadata, Viewport } from 'next';
import { Anton, Archivo } from 'next/font/google';
import { Actions } from '@/components/Actions';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { mapsUrl, schedule, site, weekDays, whatsappUrl } from '@/config/site.config';
import './globals.css';

const display = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
});

const body = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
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
        url: '/og-billy-boxing.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Studio Billy Boxing: guarda alta, queixo baixo. Professor na manopla com um aluno.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.seo.title,
    description: site.seo.description,
    images: ['/og-billy-boxing.jpg'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0a1229',
  width: 'device-width',
  initialScale: 1,
};

const dayCodes = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

// Opening hours derived from the class grid: first class to the end of the last one.
const openingHoursSpecification = weekDays
  .map((day, i) => ({ day, code: dayCodes[i], slots: schedule[day] }))
  .filter((d) => d.slots.length)
  .map((d) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayCodes.indexOf(d.code)]}`,
    opens: d.slots[0].time,
    closes: '20:00',
  }));

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ExerciseGym',
  '@id': `${site.seo.url}/#business`,
  name: site.brandFull,
  description: site.description,
  url: site.seo.url,
  image: `${site.seo.url}/og-billy-boxing.jpg`,
  logo: `${site.seo.url}/logo-billy.jpg`,
  telephone: '+5541999632728',
  foundingDate: String(site.foundedYear),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: { '@type': 'City', name: 'Curitiba' },
  hasMap: mapsUrl,
  sameAs: [site.socialLinks.instagram],
  openingHoursSpecification,
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Chuveiro', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Banheiro', value: true },
  ],
  makesOffer: ['Aulas de boxe em turma', 'Personal boxing', 'Condicionamento físico'].map(
    (name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }),
  ),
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
