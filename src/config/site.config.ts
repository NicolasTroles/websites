/**
 * Single source of truth for the Donizete site. The same object feeds the
 * page, the JSON-LD, the sitemap and llms.txt — never hardcode business data
 * in a component.
 *
 * Sources: the client's own promotional image (name, WhatsApp number, tagline
 * and the five appliances he repairs). No Google Business profile, Instagram
 * or website was found for him during research (2026-11-30), so everything
 * beyond that image is marked TODO below and must be confirmed with him.
 */
export const site = {
  brand: 'Donizete',
  brandFull: 'Donizete Assistência Técnica',
  tagline: 'Assistência técnica de refrigeração e máquinas residencial',

  // TODO: confirm with client — the image only shows the (41) DDD. Curitiba
  // and region is an assumption from the area code. Until he confirms the
  // neighbourhoods he covers, the page asks people to send city and
  // neighbourhood by WhatsApp.
  areaServed: 'Curitiba e região (confirme se atendemos o seu bairro pelo WhatsApp)',
  areaServedShort: 'Curitiba e região',

  // From the client's image (printed on the sign and on the shirt).
  phone: '(41) 99582-2342',
  phoneHref: 'tel:+5541995822342',
  whatsapp: '5541995822342',
  whatsappMessage:
    'Olá Donizete! Vi o site e preciso de um orçamento.\n\nAparelho: \nMarca e modelo: \nO que está acontecendo: ',

  // TODO: confirm with client — opening hours, address and social profiles
  // were not found. No schema.org openingHours/address is published until he
  // confirms them, and the page does not claim any schedule.
  openingHours: 'Atendimento pelo WhatsApp — combine o dia e o horário da visita',

  seo: {
    // TODO: replace with the real domain after the first deploy.
    url: 'https://donizete.vercel.app',
    // Date of the last real content change (used by sitemap.xml).
    lastModified: '2026-11-30',
    locale: 'pt_BR',
    title: 'Donizete | Conserto de geladeira, freezer, máquina de lavar e micro-ondas',
    description:
      'Assistência técnica de refrigeração e máquinas residencial: conserto de geladeira, freezer, máquina de lavar, secadora de roupa e micro-ondas. Peça o orçamento pelo WhatsApp.',
    keywords: [
      'conserto de geladeira',
      'conserto de freezer',
      'conserto de máquina de lavar',
      'conserto de secadora de roupa',
      'conserto de micro-ondas',
      'assistência técnica de refrigeração',
      'assistência técnica eletrodomésticos',
      'técnico de geladeira curitiba',
      'donizete assistência técnica',
    ],
  },
} as const;

export const whatsappUrl = `https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`;

export const navLinks = [
  { href: '#aparelhos', label: 'Aparelhos' },
  { href: '#atendimento', label: 'Como funciona' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
] as const;

// Developer credit — kept apart from the client's data.
export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site do Donizete e gostaria de um orçamento.',
} as const;

export const developerWhatsappUrl = `https://wa.me/${developer.whatsapp}?text=${encodeURIComponent(developer.message)}`;
