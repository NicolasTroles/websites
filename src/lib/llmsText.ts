import { diamondFacts, diamondLimits, faqs, restorationSteps, services } from '@/config/content';
import { fullAddress, site, whatsappUrl } from '@/config/site.config';

const { url } = site.seo;

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' } as const;

const header = [
  `# ${site.brandFull}`,
  '',
  `> ${site.seo.description}`,
  '',
  `- Endereço: ${fullAddress}.`,
  `- Área de atuação: ${site.areaServed}.`,
  `- Horário: ${site.openingHours}.`,
  `- Telefone/WhatsApp: ${site.phone} (${whatsappUrl})`,
  `- Instagram: ${site.socialLinks.instagram}`,
  `- Avaliação no Google: ${site.rating.value} (${site.rating.count} avaliações).`,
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
  ].join('\n');
}
