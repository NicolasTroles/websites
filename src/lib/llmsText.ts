import { diamondFacts, diamondLimits, faqs, restorationSteps, services } from '@/config/content';
import { fullAddress, mapsUrl, site, whatsappUrl } from '@/config/site.config';
import { careTips, decision, guide, guideFaqs, guidePath, signs } from '@/config/wheel-guide';

const { url } = site.seo;

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' } as const;

const header = [
  `# ${site.brandFull}`,
  '',
  `> ${site.seo.description}`,
  '',
  `- Endereço: ${fullAddress}.`,
  `- Área de atuação: ${site.areaServed}.`,
  `- Horário (sem fechar para o almoço): ${site.openingHours
    .map((h) => `${h.label} ${h.opens ? `${h.opens} às ${h.closes}` : 'fechada'}`)
    .join('; ')}.`,
  `- Telefone/WhatsApp: ${site.phone} (${whatsappUrl})`,
  `- Instagram: ${site.socialLinks.instagram}`,
  `- Bem avaliado no Google: ${mapsUrl}`,
];

/** /llms.txt — short index per llmstxt.org: H1, summary, link lists. */
export function buildLlmsTxt() {
  return [
    ...header,
    '',
    '## Serviços',
    '',
    ...services.map((s) => `- [${s.title}](${url}/#servicos): ${s.text}`),
    '',
    '## Páginas',
    '',
    `- [Conserto de rodas de liga leve e de ferro em Curitiba](${url}${guidePath}): sinais de que a roda precisa de conserto, conserto ou troca, cuidados e perguntas frequentes.`,
    `- [Restauração de rodas, passo a passo](${url}/#restauracao): diagnóstico, desempeno e solda, preparação e pintura, diamantação.`,
    `- [Resultados: antes e depois de rodas](${url}/#resultados): fotos reais de rodas recuperadas.`,
    `- [Vídeos da oficina](${url}/#oficina): solda, pintura e diamantação de rodas.`,
    `- [Diamantação e dúvidas frequentes](${url}/#diamantacao): o que é, como é feito e quando é indicada.`,
    `- [Contato e endereço](${url}/#contato): WhatsApp, telefone, mapa.`,
    '',
    '## Documentação completa',
    '',
    `- [Texto completo do site](${url}/llms-full.txt): serviços, etapas, diamantação e perguntas frequentes.`,
    '',
    '## Opcional',
    '',
    `- [Sitemap](${url}/sitemap.xml)`,
    '',
  ].join('\n');
}

/** /llms-full.txt — everything on the page, as Markdown. */
export function buildLlmsFull() {
  return [
    ...header,
    '',
    '## Serviços',
    '',
    ...services.flatMap((s) => [
      `### ${s.title}`,
      '',
      s.text,
      '',
      `Inclui: ${s.points.join('; ')}.`,
      '',
      ...(s.signs ? [`Quando procurar: ${s.signs.join('; ')}.`, ''] : []),
      ...(s.does ? [`O que fazemos: ${s.does.join('; ')}.`, ''] : []),
    ]),
    '## Como restauramos uma roda',
    '',
    ...restorationSteps.flatMap((s) => [`### ${s.kicker}: ${s.title}`, '', s.text, '']),
    '## Diamantação',
    '',
    ...diamondFacts.flatMap((f) => [`### ${f.title}`, '', f.text, '']),
    diamondLimits,
    '',
    '## Perguntas frequentes',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `## ${guide.h1}`,
    '',
    `Página completa: ${url}${guidePath}`,
    '',
    guide.lead,
    '',
    '### Sinais de que a roda precisa de conserto',
    '',
    ...signs.flatMap((s) => [`- ${s.title}: ${s.text}`]),
    '',
    `### ${decision.title}`,
    '',
    `Em geral tem conserto: ${decision.repair.items.join('; ')}.`,
    '',
    `Pode ser melhor trocar: ${decision.replace.items.join('; ')}.`,
    '',
    '### Cuidados com as rodas',
    '',
    ...careTips.flatMap((t) => [`- ${t.title}: ${t.text}`]),
    '',
    '### Perguntas frequentes sobre conserto de rodas',
    '',
    ...guideFaqs.flatMap((f) => [`#### ${f.q}`, '', f.a, '']),
  ].join('\n');
}
