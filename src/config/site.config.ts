/**
 * Single source of truth for the site. Every business fact shown on the page,
 * in the JSON-LD, in the sitemap and in llms.txt comes from here — never
 * hardcode them in a component.
 *
 * Sources (collected 2026-11-20):
 *  - [G] Google Business profile "ANG ESTÉTICA AUTOMOTIVA" (screenshot sent by
 *        the developer): address, phone, rating, Saturday opening time.
 *  - [IG] instagram.com/ang_estetica_automotiva: services in the bio and in
 *        the story highlights, "send model and year" quote flow, logo.
 *
 * Known conflict: the Instagram bio says "Localizado em Itapoá SC", while the
 * Google profile places the shop in Curitiba (and the phone has a Curitiba
 * area code). The site follows Google. Confirm with the client.
 */

export const site = {
  brand: 'ANG',
  brandFull: 'ANG Estética Automotiva',
  tagline: 'Lavagem, detalhamento, higienização, vitrificação e restauração de faróis',

  // [G] — TODO: confirm with client (Instagram bio says Itapoá/SC).
  address: {
    complement: 'Cond. Sebastião de Quadros, conjunto 1',
    street: 'Av. Nossa Senhora de Lourdes, 641',
    district: 'Jardim das Américas',
    city: 'Curitiba',
    state: 'PR',
    postalCode: '81530-020',
    country: 'BR',
  },
  areaServed: 'Curitiba e região metropolitana',

  // [G]
  phone: '(41) 98837-7961',
  phoneHref: 'tel:+5541988377961',
  // TODO: confirm with client that this same number is the WhatsApp line.
  whatsapp: '5541988377961',
  // Mirrors the Instagram bio ("envie modelo e ano"): the quote needs the car.
  whatsappMessage:
    '✨ Olá! Vim pelo site da *ANG Estética Automotiva* e gostaria de um *orçamento*.\n\n➡️ *Modelo e ano do carro:* \n⚙️ *Serviço:* \n\nAguardo o retorno. Obrigado! ✅',

  // [G] only showed "Abre sáb. às 08:30". The rest of the week is unknown.
  // TODO: confirm with client — full weekly schedule.
  openingHours: [
    { days: 'Sábado', hours: 'a partir das 08h30' },
    { days: 'Demais dias', hours: 'horário a confirmar — chame no WhatsApp' },
  ],

  // [G] snapshot from 2026-11-20 — update when the count changes.
  rating: { value: '5,0', count: 10 },

  socialLinks: {
    instagram: 'https://www.instagram.com/ang_estetica_automotiva/',
    instagramHandle: '@ang_estetica_automotiva',
  },

  // Google Maps place id (CID) taken from the profile link sent by the developer.
  mapsCid: '486508264797291645',

  seo: {
    // TODO: confirm with client — replace with the custom domain once there is one.
    url: 'https://ang-estetica-automotiva.vercel.app',
    // Date of the last real content change (not the build date) — see sitemap.ts.
    lastModified: '2026-11-28',
    title: 'ANG Estética Automotiva | Lavagem, vitrificação e faróis em Curitiba',
    description:
      'Estética automotiva no Jardim das Américas, em Curitiba: lavagem detalhada (níveis 1, 2 e 3), higienização interna, polimento, vitrificação de pintura, PPF e restauração de faróis. Orçamento pelo WhatsApp.',
    keywords: [
      'estética automotiva Curitiba',
      'lavagem detalhada Curitiba',
      'higienização interna de carro',
      'vitrificação de pintura',
      'restauração de faróis',
      'PPF Curitiba',
      'polimento técnico',
      'lavagem nível 3',
      'lavagem de motor',
      'detalhamento automotivo',
      'Jardim das Américas',
    ],
    locale: 'pt_BR',
  },
} as const;

export const navLinks = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Funilaria', href: '#funilaria' },
  { label: 'Processo', href: '#processo' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Orçamento', href: '#orcamento' },
] as const;

// Steps shown over the WebGL scene. Generic description of the detailing
// workflow — the scene illustrates each one as the visitor scrolls.
export const process = [
  {
    step: '01',
    title: 'Avaliação sob luz',
    description:
      'Antes de qualquer produto, o carro passa por uma inspeção com luz direcionada. É ela que revela riscos finos, manchas e o que realmente precisa ser feito.',
  },
  {
    step: '02',
    title: 'Lavagem e descontaminação',
    description:
      'A sujeira sai com produtos certos para cada superfície. Sem esponja áspera, sem pano seco arrastando poeira sobre o verniz.',
  },
  {
    step: '03',
    title: 'Correção e polimento',
    description:
      'A máquina passa camada por camada e os micro-riscos somem. O que fica é o reflexo limpo, sem aquelas marcas circulares no sol.',
  },
  {
    step: '04',
    title: 'Proteção',
    description:
      'A vitrificação sela o resultado: a água escorre em gotas, a sujeira gruda menos e o brilho dura muito mais.',
  },
] as const;

// Before/after slots. Photos come from the client — see Photo.tsx placeholders.
export const results = [
  {
    id: 'farol',
    title: 'Restauração de farol',
    before: {
      src: '/resultados/farol-antes.webp',
      guide: 'Foto do farol amarelado, antes da restauração',
    },
    after: {
      src: '/resultados/farol-depois.webp',
      guide: 'Foto do mesmo farol, transparente, depois da restauração',
    },
  },
  {
    id: 'bancos',
    title: 'Higienização de bancos',
    before: {
      src: '/resultados/bancos-antes.webp',
      guide: 'Foto do banco manchado, antes da higienização',
    },
    after: {
      src: '/resultados/bancos-depois.webp',
      guide: 'Foto do mesmo banco limpo, depois da higienização',
    },
  },
  {
    id: 'motor',
    title: 'Lavagem de motor',
    before: {
      src: '/resultados/motor-antes.webp',
      guide: 'Foto do cofre do motor sujo, antes da lavagem',
    },
    after: {
      src: '/resultados/motor-depois.webp',
      guide: 'Foto do mesmo motor limpo, depois da lavagem',
    },
  },
] as const;

export const fullAddress = `${site.address.street} — ${site.address.complement}, ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode}`;

/** Google Analytics 4 measurement ID. */
export const gaMeasurementId = 'G-W391TR2VFF';

/**
 * api.whatsapp.com/send instead of wa.me: the wa.me redirect corrupts emojis
 * ("�") in the WhatsApp desktop app; this endpoint keeps them intact.
 */
export const whatsappLink = (message: string) =>
  `https://api.whatsapp.com/send?phone=${site.whatsapp}&text=${encodeURIComponent(message)}`;

export const whatsappUrl = whatsappLink(site.whatsappMessage);

export const mapsUrl = `https://maps.google.com/?cid=${site.mapsCid}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `ANG Estética Automotiva, ${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}`,
)}&output=embed`;

/** Developer credit — not client data, kept apart on purpose. */
export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site da ANG Estética Automotiva e gostaria de um orçamento.',
} as const;

export const developerWhatsappUrl = `https://wa.me/${developer.whatsapp}?text=${encodeURIComponent(developer.message)}`;
