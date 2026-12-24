/**
 * Single source of truth for the Valmir Maldonado site. The same object feeds
 * the page, the JSON-LD, the sitemap and llms.txt.
 *
 * Sources (checked 2026-12-24): Google Business profile "Maldonado Corretor de
 * Imóveis" (address, phone, opening hours), Instagram @maldonadocorretor (CRECI,
 * CNAI, listings), linktr.ee/maldonadocorretor (WhatsApp, Facebook) and the
 * client's current site, valmirmaldonado.com.br (texts, testimonials, FAQ).
 */
export const site = {
  brand: 'Maldonado',
  brandFull: 'Maldonado Corretor de Imóveis',
  person: 'Valmir Maldonado',
  role: 'Corretor de imóveis e perito avaliador',
  creci: 'CRECI-PR F52097',
  cnai: 'CNAI 52176',
  areaServed: 'São José dos Pinhais e Curitiba',

  phone: '(41) 99902-2063',
  phoneHref: 'tel:+5541999022063',
  whatsapp: '5541999022063',
  whatsappMessage: 'Olá, Maldonado! Vi o seu site e quero falar sobre um imóvel.',

  address: {
    street: 'R. Aristídes França, 746',
    district: 'Cidade Jardim',
    city: 'São José dos Pinhais',
    state: 'PR',
    postalCode: '83035-170',
    country: 'BR',
  },
  geo: { latitude: -25.5269407, longitude: -49.2034993 },

  openingHours: [
    {
      label: 'Segunda a sexta',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    { label: 'Sábado e domingo', days: [], opens: '', closes: '' },
  ] as { label: string; days: string[]; opens: string; closes: string }[],

  socialLinks: {
    instagram: 'https://www.instagram.com/maldonadocorretor/',
    facebook: 'https://www.facebook.com/maldonadocorretor',
  },

  seo: {
    // Switch to https://valmirmaldonado.com.br once that domain points here; it
    // still serves the old WordPress site.
    url: 'https://valmirmaldonado.vercel.app',
    // Date of the last real content change (used by sitemap.xml).
    lastModified: '2026-12-24',
    locale: 'pt_BR',
    title: 'Valmir Maldonado | Corretor de imóveis em São José dos Pinhais',
    description:
      'Compra, venda e avaliação de imóveis em São José dos Pinhais e Curitiba com Valmir Maldonado, CRECI-PR F52097. Veja os imóveis à venda e chame no WhatsApp.',
    keywords: [
      'corretor de imóveis são josé dos pinhais',
      'valmir maldonado',
      'maldonado corretor de imóveis',
      'apartamento à venda são josé dos pinhais',
      'vender imóvel são josé dos pinhais',
      'avaliação de imóveis',
      'perito avaliador de imóveis',
    ],
  },
} as const;

export const fullAddress = `${site.address.street} - ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const whatsappUrl = whatsappLink(site.whatsappMessage);

const mapsQuery = encodeURIComponent(`${site.brandFull}, ${fullAddress}`);
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

export const navLinks = [
  { href: '#negocios', label: 'Comprar e vender' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#imoveis', label: 'Imóveis' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
] as const;

// Developer credit, kept apart from the client's data.
export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site do Maldonado Corretor de Imóveis e gostaria de um orçamento.',
} as const;

export const developerWhatsappUrl = `https://wa.me/${developer.whatsapp}?text=${encodeURIComponent(developer.message)}`;
