/**
 * Single source of truth for the Nicolini Auto Center site. The same object
 * feeds the page, the JSON-LD, the sitemap and llms.txt — never hardcode
 * business data in a component.
 *
 * Sources: the client's Google Business profile (address, phone, rating,
 * category) and Instagram @nicoliniautocenter (bio, highlights, logo text).
 */
export const site = {
  brand: 'Nicolini',
  brandFull: 'Nicolini Auto Center',
  legalName: 'Nicolini Rodas - Alinhamento - Suspensão',
  tagline: 'Recuperação de rodas e centro automotivo em Curitiba',
  areaServed: 'Curitiba e região metropolitana (Bairro Alto e arredores)',

  // Google Business. The Instagram bio lists "41 9803-5318" (without the
  // leading 9) — the Google number is the complete, correct mobile format.
  phone: '(41) 99803-5318',
  phoneHref: 'tel:+5541998035318',
  whatsapp: '5541998035318',
  whatsappMessage:
    'Olá! Vi o site da Nicolini Auto Center e gostaria de um orçamento.\n\nServiço: \nModelo e ano do veículo: ',

  address: {
    street: 'Av. da Integração, 1580',
    district: 'Bairro Alto',
    city: 'Curitiba',
    state: 'PR',
    postalCode: '82840-290',
    country: 'BR',
  },

  // Continuous hours, no lunch break. `days` uses schema.org day names.
  openingHours: [
    {
      label: 'Segunda a sexta',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:05',
      closes: '18:00',
    },
    { label: 'Sábado', days: ['Saturday'], opens: '08:30', closes: '11:30' },
    { label: 'Domingo', days: [], opens: '', closes: '' },
  ] as { label: string; days: string[]; opens: string; closes: string }[],

  socialLinks: {
    instagram: 'https://www.instagram.com/nicoliniautocenter/',
  },

  seo: {
    url: 'https://nicoliniautocenter.com.br',
    // Date of the last real content change (used by sitemap.xml).
    lastModified: '2026-12-01',
    locale: 'pt_BR',
    title: 'Nicolini Auto Center | Conserto e diamantação de rodas em Curitiba',
    description:
      'Conserto de rodas de liga e de ferro (carro e moto), diamantação, suspensão, freios, troca de óleo e alinhamento no Bairro Alto, Curitiba. Orçamento pelo WhatsApp.',
    keywords: [
      'conserto de rodas curitiba',
      'recuperação de rodas de liga leve',
      'diamantação de rodas',
      'roda de ferro conserto',
      'roda de moto conserto',
      'alinhamento e balanceamento curitiba',
      'suspensão curitiba',
      'centro automotivo bairro alto',
      'nicolini auto center',
    ],
  },
} as const;

export const fullAddress = `${site.address.street} - ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode}`;

/** Google Tag Manager container. */
export const gtmId = 'GTM-N5V3HWJX';

export const whatsappUrl = `https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`;

const mapsQuery = encodeURIComponent(`Nicolini Auto Center, ${fullAddress}`);
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

export const navLinks = [
  { href: '#restauracao', label: 'Restauração' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#diamantacao', label: 'Diamantação' },
  { href: '#contato', label: 'Contato' },
] as const;

// Developer credit — kept apart from the client's data.
export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site da Nicolini Auto Center e gostaria de um orçamento.',
} as const;

export const developerWhatsappUrl = `https://wa.me/${developer.whatsapp}?text=${encodeURIComponent(developer.message)}`;
