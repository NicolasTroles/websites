/**
 * Single source of truth for the Lixamento Curitiba site. The same object
 * feeds the page, the JSON-LD, the sitemap and llms.txt. Never hardcode
 * business data in a component.
 *
 * Sources: the client's flyer (services, phones, email, "Com CNPJ"), his
 * Google Business profile (address, category, main phone) and Instagram
 * @lixamentocuritiba (bio, certificate post).
 */
export const site = {
  brand: 'Lixamento',
  brandFull: 'Lixamento Curitiba',
  owner: 'Marcos',
  tagline: 'Lixamento e acabamento de pisos em Curitiba',
  areaServed: 'Curitiba e região metropolitana',

  // Google lists (41) 99836-9412; the flyer adds two more numbers.
  phone: '(41) 99836-9412',
  phoneHref: 'tel:+5541998369412',
  whatsapp: '5541998369412',
  whatsappMessage:
    'Olá Marcos! Vi o site da Lixamento Curitiba e gostaria de um orçamento.\n\nServiço: \nBairro: ',
  otherPhones: [
    { label: '(41) 99933-5114', href: 'tel:+5541999335114' },
    { label: '(41) 3349-5373', href: 'tel:+554133495373' },
  ],
  email: 'contato.lixataco@gmail.com',

  address: {
    street: 'Rua Abatiá, 688',
    district: 'Pinheirinho',
    city: 'Curitiba',
    state: 'PR',
    postalCode: '81880-380',
    country: 'BR',
  },

  // TODO: confirm with client. Google shows "Aberto 24 horas", which looks
  // like a default; the site only says to call or send a WhatsApp message.
  hoursNote: 'Chame no WhatsApp ou ligue para combinar a visita.',

  socialLinks: {
    instagram: 'https://www.instagram.com/lixamentocuritiba/',
  },

  seo: {
    // TODO: confirm with client (temporary Vercel domain; swap when the custom domain exists).
    url: 'https://lixamento.vercel.app',
    // Date of the last real content change (used by sitemap.xml).
    lastModified: '2026-12-07',
    locale: 'pt_BR',
    title: 'Lixamento Curitiba | Lixamento de assoalho, tacos e deck',
    description:
      'Lixamento e recuperação de assoalhos, tacos e decks em Curitiba, com sinteco ou cera. Também mármore, granito, mosaico, porcelanato e reformas. Orçamento pelo WhatsApp.',
    keywords: [
      'lixamento de assoalho curitiba',
      'lixamento de tacos',
      'raspagem de piso de madeira',
      'aplicação de sinteco curitiba',
      'cera para assoalho',
      'polimento de mármore e granito',
      'reforma de pisos curitiba',
      'lixamento curitiba',
    ],
  },
} as const;

export const fullAddress = `${site.address.street} - ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode}`;

export const whatsappUrl = `https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`;

const mapsQuery = encodeURIComponent(`Lixamento Curitiba, ${fullAddress}`);
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

/** Developer credit shown in the footer. Not business data. */
export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site da Lixamento Curitiba e gostaria de um orçamento.',
} as const;

export const developerWhatsappUrl = `https://wa.me/${developer.whatsapp}?text=${encodeURIComponent(developer.message)}`;
