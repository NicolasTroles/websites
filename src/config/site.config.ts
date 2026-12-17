/**
 * Single source of truth for the business data. Components read from here;
 * nothing about the studio is hardcoded elsewhere.
 *
 * Sources (2026-12):
 *  - Google Business profile: name, address, phone, category.
 *  - Instagram @studiobillyboxing: bio ("Estúdio de treino de Boxe e
 *    Condicionamento Físico Personalizado", since 2014), highlights
 *    (Horários, Wellhub/Gympass, Personal Boxing) and the class grid image.
 *  - Wellhub partner page: Wellhub access, from the Silver plan.
 */

export const site = {
  brand: 'Billy Boxing',
  brandFull: 'Studio Billy Boxing',
  tagline: 'Boxe e condicionamento físico',
  foundedYear: 2014,
  description:
    'Estúdio de treino de boxe e condicionamento físico personalizado no Capão da Imbuia, em Curitiba, desde 2014.',

  phone: '(41) 99963-2728',
  phoneHref: 'tel:+5541999632728',
  // The Google number is a mobile; assumed to be the WhatsApp too.
  // TODO: confirm with client
  whatsapp: '5541999632728',
  whatsappMessage:
    'Olá! Vi o site do Studio Billy Boxing e quero saber como funciona para treinar.',

  address: {
    street: 'Av. Presidente Affonso Camargo, 4151',
    district: 'Capão da Imbuia',
    city: 'Curitiba',
    state: 'PR',
    postalCode: '82810-000',
    country: 'BR',
  },
  areaServed: 'Capão da Imbuia, Cajuru, Jardim das Américas, Tarumã e região leste de Curitiba',

  // From the class grid posted on Instagram. Wellhub lists Tue/Thu until 21h,
  // which doesn't match the grid. TODO: confirm with client
  openingHours: 'Segunda a sexta. Sábado e domingo fechado.',
  holidayNote: 'Feriados: consulte a agenda do dia.',

  socialLinks: {
    instagram: 'https://www.instagram.com/studiobillyboxing/',
    instagramHandle: '@studiobillyboxing',
    wellhub:
      'https://wellhub.com/pt-br/search/partners/studio-billy-boxing-capao-da-imbuia-curitiba/',
  },
  // Opens the Google reviews panel of the place (place ID ChIJD0bSkdHl3JQRC02ZaKlslwQ).
  googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJD0bSkdHl3JQRC02ZaKlslwQ',

  seo: {
    // TODO: replace with the production domain after the first deploy.
    url: 'https://studio-billy-boxing.vercel.app',
    lastModified: '2026-12-17',
    locale: 'pt_BR',
    title: 'Studio Billy Boxing | Boxe no Capão da Imbuia, Curitiba',
    description:
      'Aulas de boxe, personal boxing e condicionamento físico no Capão da Imbuia, Curitiba. Turmas de manhã e à noite, de segunda a sexta. Aceita Wellhub.',
    keywords: [
      'boxe curitiba',
      'aula de boxe curitiba',
      'academia de boxe capão da imbuia',
      'personal boxing curitiba',
      'boxe wellhub curitiba',
      'gympass boxe curitiba',
      'condicionamento físico curitiba',
      'studio billy boxing',
    ],
  },
} as const;

export const fullAddress = `${site.address.street} - ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.postalCode}`;

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

export const whatsappFor = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.brandFull}, ${fullAddress}`)}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

/** What the studio offers. Taken from the Instagram bio and highlights. */
export const services = [
  {
    id: 'turmas',
    title: 'Aulas de boxe em turma',
    description:
      'Base, guarda, deslocamento e combinações no saco e na manopla. Turma de manhã às 7h e à noite às 18h e às 19h.',
    detail: 'Segunda a sexta',
  },
  {
    id: 'personal',
    title: 'Personal boxing',
    description:
      'Treino só seu, com o professor segurando a manopla e ajustando a técnica golpe a golpe. Horário combinado direto pelo WhatsApp.',
    detail: 'Horário a combinar',
  },
  {
    id: 'condicionamento',
    title: 'Condicionamento físico',
    description:
      'Corda, circuito, core e resistência montados em volta do boxe. Serve para quem quer luta e para quem só quer ganhar fôlego.',
    detail: 'Junto com o treino',
  },
  {
    id: 'wellhub',
    title: 'Wellhub e Gympass',
    description: 'O estúdio é parceiro Wellhub. Pelo app, o acesso entra a partir do plano Silver.',
    detail: 'Check-in pelo app',
  },
] as const;

/** Instagram highlight "Horários". Saturday and Sunday closed. */
export const weekDays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'] as const;

export type ClassSlot = { time: string; coach: string; period: 'Manhã' | 'Noite' };

export const schedule: Record<(typeof weekDays)[number], ClassSlot[]> = {
  Segunda: [
    { time: '07:00', coach: 'Prof. Billy', period: 'Manhã' },
    { time: '18:00', coach: 'Prof. Cris', period: 'Noite' },
    { time: '19:00', coach: 'Prof. Cris', period: 'Noite' },
  ],
  Terça: [
    { time: '18:00', coach: 'Prof. Cris', period: 'Noite' },
    { time: '19:00', coach: 'Prof. Cris', period: 'Noite' },
  ],
  Quarta: [
    { time: '07:00', coach: 'Prof. Billy', period: 'Manhã' },
    { time: '18:00', coach: 'Prof. Cris', period: 'Noite' },
    { time: '19:00', coach: 'Prof. Cris', period: 'Noite' },
  ],
  Quinta: [
    { time: '18:00', coach: 'Prof. Cris', period: 'Noite' },
    { time: '19:00', coach: 'Prof. Cris', period: 'Noite' },
  ],
  Sexta: [
    { time: '07:00', coach: 'Prof. Billy', period: 'Manhã' },
    { time: '18:00', coach: 'Prof. Cris', period: 'Noite' },
    { time: '19:00', coach: 'Prof. Cris', period: 'Noite' },
  ],
  Sábado: [],
};

/** Coaches named on the class grid. Bios still to come from the client. */
export const coaches = [
  {
    name: 'Billy',
    role: 'Fundador e professor',
    // TODO: confirm with client (short bio, years of boxing, fights)
    note: 'Dá as aulas das 7h na segunda, quarta e sexta e atende no personal.',
    photo: '',
    prompt:
      'Portrait of a Brazilian boxing coach in his 40s holding focus mitts inside a small boxing studio, red heavy bags blurred behind, hard top light with deep shadows, navy blue and red color palette, documentary photography, 35mm, shallow depth of field, vertical 4:5',
  },
  {
    name: 'Cris',
    role: 'Professora',
    // TODO: confirm with client (full name, background)
    note: 'Comanda as turmas das 18h e das 19h, de segunda a sexta.',
    photo: '',
    prompt:
      'Portrait of a Brazilian female boxing coach wearing red hand wraps, standing by a heavy bag in a small gym at night, warm overhead light, navy blue and red palette, documentary photography, 35mm, shallow depth of field, vertical 4:5',
  },
] as const;

/** Things a beginner asks before the first class. Kept factual. */
export const faq = [
  {
    q: 'Nunca lutei. Posso começar?',
    a: 'Pode. A turma tem gente de todo nível e o professor passa a base desde a guarda. Avise no WhatsApp que é sua primeira aula.',
  },
  {
    q: 'Preciso ter luva?',
    // TODO: confirm with client whether the studio lends gloves
    a: 'Para a primeira aula, pergunte no WhatsApp. Com o tempo vale ter a sua luva e a sua bandagem.',
  },
  {
    q: 'Aceita Wellhub ou Gympass?',
    a: 'Aceita. O estúdio é parceiro Wellhub e o acesso entra a partir do plano Silver.',
  },
  {
    q: 'Tem chuveiro?',
    a: 'Tem chuveiro e banheiro, dá para sair do treino direto para o trabalho.',
  },
] as const;

/** Real Google reviews, copied word for word (2026-12). */
export const testimonials = [
  {
    text: 'Equipamentos, ambiente, professores, método, atendimento, tudo excelente! Recomendo demais para quem já pratica ou quer conhecer o esporte, pois o ambiente é extremamente acolhedor e profissional.',
    author: 'Luan Moreira',
  },
  {
    text: 'O Billy e a Cris são excelentes profissionais, academia completa e ambiente bacana. Recomendo',
    author: 'Bernardo Bavaresco',
  },
  {
    text: 'Amo treinar nesse studio, aulas super dinâmicas e o professor sempre incentiva muito a gente!!',
    author: 'Tay Iensen',
  },
] as const;

export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site do Studio Billy Boxing e gostaria de um orçamento.',
} as const;

export const developerWhatsappUrl = `https://wa.me/${developer.whatsapp}?text=${encodeURIComponent(developer.message)}`;
