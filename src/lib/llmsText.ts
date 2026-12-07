import { fullAddress, site, whatsappUrl } from '@/config/site.config';
import {
  bodywork,
  brl,
  glossary,
  productBrand,
  serviceGroups,
  serviceItems,
} from '@/config/services';

const { url } = site.seo;

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' } as const;

const priceText = (item: (typeof serviceItems)[number]) =>
  item.prices ? item.prices.map((p) => `${p.label}: ${brl(p.value)}`).join(' · ') : item.priceNote;

const header = [
  `# ${site.brandFull}`,
  '',
  `> ${site.seo.description}`,
  '',
  `- Endereço: ${fullAddress}.`,
  `- Área de atuação: ${site.areaServed}.`,
  `- Horário: ${site.openingHours.map((h) => `${h.days}: ${h.hours}`).join('; ')}.`,
  `- Telefone/WhatsApp: ${site.phone} — ${whatsappUrl}`,
  `- Instagram: ${site.socialLinks.instagram}`,
  `- Valores: P = carros compactos, G = carros grandes/SUV; podem variar conforme o estado do carro. Orçamento pelo WhatsApp com modelo e ano.`,
];

/** /llms.txt — short index per llmstxt.org: H1, summary, link lists. */
export function buildLlmsTxt() {
  return [
    ...header,
    '',
    '## Serviços',
    '',
    ...serviceGroups.flatMap((group) => [
      `### ${group.title}`,
      '',
      ...serviceItems
        .filter((i) => i.group === group.id)
        .map((i) => `- [${i.name}](${url}/#servicos): ${i.summary} (${priceText(i)})`),
      '',
    ]),
    '## Funilaria e martelinho de ouro',
    '',
    ...bodywork.map(
      (b) =>
        `- [${b.name}](${url}/#funilaria): ${b.summary} Sem tabela de valores, a avaliação é presencial.`,
    ),
    '',
    '## Documentação completa',
    '',
    `- [Detalhes de cada serviço, etapa por etapa](${url}/llms-full.txt): o que está incluso, como é feito e para quem é indicado.`,
    `- [Dúvidas frequentes](${url}/#duvidas): descontaminação, polimento, vitrificação, PPF e outros termos.`,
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
    `- Produtos: linha ${productBrand.name} — ${productBrand.products.join('; ')}.`,
    '',
    ...serviceGroups.flatMap((group) => [
      `## ${group.title}`,
      '',
      group.intro,
      '',
      ...serviceItems
        .filter((i) => i.group === group.id)
        .flatMap((i) => [
          `### ${i.name}${i.badge ? ` (${i.badge})` : ''}`,
          '',
          i.summary,
          '',
          `Valor: ${priceText(i)}`,
          '',
          '**O que está incluso:**',
          ...i.checklist.flatMap((b) => [`- ${b.title}: ${b.items.join('; ')}`]),
          '',
          '**Como é feito:**',
          '',
          ...i.how.flatMap((p) => [p, '']),
          `**Indicado para:** ${i.idealFor}`,
          '',
        ]),
    ]),
    '## Funilaria e martelinho de ouro',
    '',
    ...bodywork.flatMap((b) => [
      `### ${b.name}`,
      '',
      b.summary,
      '',
      `Quando procurar: ${b.signs.join('; ')}.`,
      '',
      `O que fazemos: ${b.does.join('; ')}.`,
      '',
      'A avaliação é presencial: o cliente leva o carro à oficina para ver o que dá para fazer.',
      '',
    ]),
    '## Dúvidas frequentes',
    '',
    ...glossary.flatMap((g) => [`### ${g.q}`, '', g.a, '']),
  ].join('\n');
}
