import {
  coaches,
  faq,
  fullAddress,
  schedule,
  services,
  site,
  testimonials,
  weekDays,
  whatsappUrl,
} from '@/config/site.config';

const { url } = site.seo;

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' } as const;

const grid = weekDays.map((day) => {
  const slots = schedule[day];
  return slots.length
    ? `- ${day}: ${slots.map((s) => `${s.time} (${s.coach})`).join(', ')}`
    : `- ${day}: fechado`;
});

const header = [
  `# ${site.brandFull}`,
  '',
  `> ${site.seo.description}`,
  '',
  `- Endereço: ${fullAddress}.`,
  `- Atende: ${site.areaServed}.`,
  `- Aulas: segunda a sexta. Turma às 7h (segunda, quarta e sexta) e às 18h e 19h (todo dia útil). Sábado e domingo fechado. ${site.holidayNote}`,
  `- Telefone/WhatsApp: [${site.phone}](${whatsappUrl})`,
  `- Aceita Wellhub e Gympass, a partir do plano Silver.`,
  `- Desde ${site.foundedYear}.`,
];

/** /llms.txt: short index per llmstxt.org (H1, summary, link lists). */
export function buildLlmsTxt() {
  return [
    ...header,
    '',
    '## Treinos',
    '',
    ...services.map((s) => `- [${s.title}](${url}/#treinos): ${s.description}`),
    '',
    '## Páginas',
    '',
    `- [Página inicial](${url}/): o estúdio, treinos, horários, professores e avaliações.`,
    `- [O estúdio](${url}/#estudio): estrutura e como funcionam as aulas.`,
    `- [Grade de horários](${url}/#horarios): aulas de segunda a sexta, com o professor de cada turma.`,
    `- [Professores](${url}/#professores): Prof. Billy e Prof. Cris.`,
    `- [Dúvidas de quem vai começar](${url}/#duvidas): luva, Wellhub, chuveiro e primeira aula.`,
    `- [Contato](${url}/#contato): endereço, telefone, WhatsApp e mapa.`,
    '',
    '## Documentação completa',
    '',
    `- [Texto completo do site](${url}/llms-full.txt): treinos, horários, professores, avaliações e perguntas frequentes.`,
    '',
    '## Opcional',
    '',
    `- [Instagram](${site.socialLinks.instagram}): fotos, vídeos e avisos do estúdio.`,
    `- [Avaliações no Google](${site.googleReviewsUrl}): o que os alunos dizem.`,
    `- [Wellhub](${site.socialLinks.wellhub}): página do estúdio no Wellhub.`,
    `- [Sitemap](${url}/sitemap.xml): páginas indexáveis do site.`,
    '',
  ].join('\n');
}

/** /llms-full.txt: everything on the page, as Markdown. */
export function buildLlmsFull() {
  return [
    ...header,
    '',
    '## O estúdio',
    '',
    `O ${site.brandFull} ensina boxe e condicionamento físico desde ${site.foundedYear}. Tem estrutura de academia de luta: sacos de vários pesos, manoplas, corda, tatame, chuveiro e banheiro. As aulas são dadas pelo Billy de manhã e pela Cris à noite, para quem está começando e para quem já luta.`,
    '',
    '## Treinos',
    '',
    ...services.flatMap((s) => [`### ${s.title}`, '', `${s.description} (${s.detail}.)`, '']),
    '## Grade de horários',
    '',
    ...grid,
    `- Domingo: fechado.`,
    '',
    site.holidayNote,
    '',
    '## Professores',
    '',
    ...coaches.flatMap((c) => [`### Prof. ${c.name}`, '', `${c.role}. ${c.note}`, '']),
    '## Avaliações no Google',
    '',
    ...testimonials.map((t) => `- "${t.text}" (${t.author})`),
    '',
    `Todas as avaliações: ${site.googleReviewsUrl}`,
    '',
    '## Perguntas frequentes',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Contato',
    '',
    `- WhatsApp: ${whatsappUrl}`,
    `- Telefone: ${site.phone}`,
    `- Endereço: ${fullAddress}`,
    `- Instagram: ${site.socialLinks.instagram}`,
    '',
  ].join('\n');
}
