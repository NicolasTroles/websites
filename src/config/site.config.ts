/**
 * Single source of truth for the Símbolos que Guiam site: page, JSON-LD,
 * sitemap and llms.txt all read from here.
 *
 * Source: the client's current site,
 * https://sites.google.com/view/simbolosqueguiam (read on 2026-12-24).
 */
export const site = {
  brand: 'Símbolos que Guiam',
  person: 'Nathalia Ferreira',
  role: 'Cartomante',
  brandFull: 'Símbolos que Guiam, Nathalia Ferreira',
  tagline: 'Consultas canalizadas de tarot',
  city: 'Curitiba',
  areaServed: 'Atendimento online, em português, no Brasil e em outros países',

  // Number behind the "Quero solicitar uma consulta" button.
  whatsapp: '5541999553879',
  phone: '(41) 99955-3879',

  delivery: {
    deadline: 'até 3 dias úteis',
    format: 'foto do jogo e áudios pelo WhatsApp',
  },

  socialLinks: {
    instagram: 'https://www.instagram.com/simbolosqueguiam',
    tiktok: 'https://www.tiktok.com/@simbolosqueguiam',
    youtube: 'https://www.youtube.com/@simbolosqueguiam',
    blog: 'https://simbolosqueguiam.blogspot.com/',
  },

  seo: {
    // TODO: confirm the final domain with the client.
    url: 'https://simbolos-que-guiam.vercel.app',
    // Date of the last real content change (used by sitemap.xml).
    lastModified: '2026-12-24',
    locale: 'pt_BR',
    title: 'Símbolos que Guiam | Consultas de tarot com Nathalia Ferreira',
    description:
      'Consultas de tarot online com Nathalia Ferreira, cartomante em Curitiba. Relacionamento, trabalho, dinheiro e desenvolvimento pessoal. Você recebe foto do jogo e áudios pelo WhatsApp.',
    keywords: [
      'cartomante em curitiba',
      'consulta de tarot online',
      'tarot curitiba',
      'tarot pelo whatsapp',
      'leitura de tarot',
      'símbolos que guiam',
      'nathalia ferreira cartomante',
    ],
  },
} as const;

const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const whatsappUrl = whatsappLink(
  site.whatsapp,
  'Olá, Nathalia! Vi o seu site e gostaria de solicitar uma consulta de tarot.',
);
export const whatsappHelpUrl = whatsappLink(
  site.whatsapp,
  'Olá, Nathalia! Vi o seu site e quero ajuda para escolher a consulta de tarot.',
);
export const whatsappPolicyUrl = whatsappLink(
  site.whatsapp,
  'Olá, Nathalia! Tenho uma dúvida sobre as políticas do Símbolos que Guiam.',
);
export const consultationUrl = (title: string) =>
  whatsappLink(
    site.whatsapp,
    `Olá, Nathalia! Vi o seu site e gostaria de solicitar a consulta ${title}.`,
  );

export const requestPath = '/solicite-sua-consulta';
export const policiesPath = '/politicas-de-servico';

export const navLinks = [
  { href: '/#consultas', label: 'Consultas' },
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#sobre', label: 'Sobre mim' },
  { href: '/#duvidas', label: 'Dúvidas' },
  { href: policiesPath, label: 'Políticas' },
] as const;

export const policies = [
  {
    key: 'use',
    slug: 'politica-de-uso',
    title: 'Política de Uso',
    documentTitle: 'Termos de Uso e Política de Prestação de Serviços',
    summary:
      'Como funcionam as consultas, da contratação e do formulário até a entrega. Também traz os prazos, os limites do serviço e o que pode ser feito com o conteúdo da consulta.',
  },
  {
    key: 'refund',
    slug: 'politica-de-reembolso',
    title: 'Política de Reembolso',
    documentTitle: 'Política de Cancelamento e Reembolso',
    summary:
      'Em quais situações é possível cancelar uma consulta ou pedir reembolso, e como os valores são devolvidos.',
  },
  {
    key: 'privacy',
    slug: 'politica-de-privacidade',
    title: 'Política de Privacidade',
    documentTitle: 'Política de Privacidade',
    summary:
      'Quais informações são coletadas, para que servem, como ficam guardadas e quais são os seus direitos sobre elas.',
  },
] as const;
export const policiesUpdatedAt = '06/10/2026';

// Developer credit, kept apart from the client's data.
export const developer = {
  name: 'Nicolas Troles',
  whatsapp: '5541999447746',
  message: 'Olá Nicolas! Vi o site da Símbolos que Guiam e gostaria de um orçamento.',
} as const;
export const developerWhatsappUrl = whatsappLink(developer.whatsapp, developer.message);
