/**
 * Single source of truth for the Castanha Brasil site. The same object feeds
 * the page, the JSON-LD, the sitemap and llms.txt — never hardcode business
 * data in a component.
 *
 * Sources (all checked 2026-12-01):
 *  - Google Business profile: address, phone, hours, 5.0 rating / 15 reviews.
 *  - Instagram @castanhabrasil.cwb: product lines, hours, WhatsApp, iFood.
 */
export const site = {
  brand: 'Castanha Brasil',
  brandFull: 'Castanha Brasil Granel & Cia.',
  tagline: 'Produtos naturais a granel, castanhas, chás, temperos e cestas de presente',
  shortDescription: 'Loja de produtos naturais em Curitiba',

  address: {
    street: 'Rua Alberico Flores Bueno, 789 - Loja 10',
    neighborhood: 'Bairro Alto',
    city: 'Curitiba',
    state: 'PR',
    postalCode: '82840-070',
  },
  areaServed: 'Curitiba (Bairro Alto) e região',

  phone: '(41) 99238-0899',
  phoneHref: 'tel:+5541992380899',
  whatsapp: '5541992380899',
  whatsappMessage: 'Olá! Vi o site da Castanha Brasil e gostaria de saber mais sobre os produtos.',

  // Opening hours, as published on Instagram and on Google (they agree).
  hours: [
    { label: 'Segunda a sexta', time: '09h às 18h', days: [1, 2, 3, 4, 5], open: 9, close: 18 },
    { label: 'Sábado', time: '09h às 16h', days: [6], open: 9, close: 16 },
    { label: 'Domingo', time: 'Fechado', days: [0], open: 0, close: 0 },
  ],

  // Google rating shown on the business profile (15 reviews, 5.0).
  rating: { value: '5,0', count: 15 },

  socialLinks: {
    instagram: 'https://www.instagram.com/castanhabrasil.cwb/',
  },

  seo: {
    // TODO: replace with the real domain after the first deploy.
    url: 'https://castanha-brasil.vercel.app',
    // Date of the last real content change (used by sitemap.xml).
    lastModified: '2026-12-01',
    locale: 'pt_BR',
    title: 'Castanha Brasil Granel & Cia. | Produtos naturais e castanhas em Curitiba',
    description:
      'Loja de produtos naturais no Bairro Alto, em Curitiba: castanhas e granel, chás, temperos, fitoterápicos, suplementos, aromaterapia e cestas de presente. Fale pelo WhatsApp.',
    keywords: [
      'produtos naturais curitiba',
      'castanhas a granel curitiba',
      'loja de granel curitiba',
      'loja de produtos naturais bairro alto',
      'chás e temperos a granel',
      'fitoterápicos curitiba',
      'cestas de presente personalizadas curitiba',
      'castanha brasil granel e cia',
    ],
  },
} as const;

export const whatsappUrl = `https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`;

const fullAddress = `${site.address.street}, ${site.address.neighborhood}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode}`;
export const addressLine = fullAddress;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Castanha Brasil Granel & Cia, ${fullAddress}`)}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

export const navLinks = [
  { href: '#produtos', label: 'Produtos' },
  { href: '#cestas', label: 'Cestas' },
  { href: '#visite', label: 'Visite a loja' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

// Product lines come from the Instagram bio and highlights. Examples inside
// each line are products seen in the store's own posts, nothing invented.
export const products = [
  {
    id: 'castanhas',
    title: 'Castanhas e granel',
    text: 'Leve só a quantidade que precisa: castanhas e outros produtos naturais vendidos por peso.',
    tags: ['Castanhas', 'Biscoitos', 'Por peso'],
  },
  {
    id: 'chas',
    title: 'Chás',
    text: 'Ervas e misturas para o dia a dia, para relaxar ou para acompanhar um café da tarde.',
    tags: ['Ervas', 'Misturas'],
  },
  {
    id: 'temperos',
    title: 'Temperos',
    text: 'Especiarias e temperos naturais para dar sabor à cozinha de casa.',
    tags: ['Especiarias', 'Temperos'],
  },
  {
    id: 'fitoterapicos',
    title: 'Fitoterápicos',
    text: 'Opções naturais para o bem-estar. Em dúvida sobre o uso, converse com um profissional de saúde.',
    tags: ['Bem-estar'],
  },
  {
    id: 'suplementos',
    title: 'Suplementos',
    text: 'Suplementos alimentares, como as creatinas que aparecem no nosso Instagram.',
    tags: ['Creatina', 'Esportivos'],
  },
  {
    id: 'aromaterapia',
    title: 'Aromaterapia',
    text: 'Cânfora e outros itens aromáticos para a casa e para os momentos de calma.',
    tags: ['Cânfora', 'Aromas'],
  },
] as const;

export const marqueeItems = [
  'Castanhas',
  'Chás',
  'Temperos',
  'Fitoterápicos',
  'Suplementos',
  'Aromaterapia',
  'Cestas de presente',
  'Granel',
] as const;

export const faqs = [
  {
    q: 'Vocês vendem a granel?',
    a: 'Sim. O granel está no nome da loja: você leva a quantidade que precisar. Passe na loja ou chame no WhatsApp para saber o que está disponível.',
  },
  {
    q: 'Fazem cestas de presente personalizadas?',
    a: 'Sim. Montamos cestas e presentes personalizados. Conte pelo WhatsApp para quem é e o que você quer incluir.',
  },
  {
    q: 'Qual o horário de atendimento?',
    a: 'De segunda a sexta, das 9h às 18h, e aos sábados, das 9h às 16h. Aos domingos a loja fica fechada.',
  },
  {
    q: 'Como faço meu pedido?',
    a: 'Você pode ir à loja, no Bairro Alto, falar com a gente pelo WhatsApp ou procurar a Castanha Brasil no iFood.',
  },
] as const;

// Developer credit — kept apart from the client's data.
export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site da Castanha Brasil e gostaria de um orçamento.',
} as const;

export const developerWhatsappUrl = `https://wa.me/${developer.whatsapp}?text=${encodeURIComponent(developer.message)}`;
