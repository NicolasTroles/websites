import { faqs, services, steps } from '@/config/content';
import { site, whatsappUrl } from '@/config/site.config';

const { url } = site.seo;

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' } as const;

const header = [
  `# ${site.brandFull}`,
  '',
  `> ${site.seo.description}`,
  '',
  `- Área de atuação: ${site.areaServed}.`,
  `- Atendimento: ${site.openingHours}.`,
  `- Telefone/WhatsApp: ${site.phone} — ${whatsappUrl}`,
];

/** /llms.txt — short index per llmstxt.org: H1, summary, link lists. */
export function buildLlmsTxt() {
  return [
    ...header,
    '',
    '## Aparelhos atendidos',
    '',
    ...services.map((s) => `- [${s.title}](${url}/#aparelhos): ${s.text}`),
    '',
    '## Páginas',
    '',
    `- [Como funciona o atendimento](${url}/#atendimento): chamado, diagnóstico, orçamento e conserto.`,
    `- [Dúvidas frequentes](${url}/#duvidas): aparelhos atendidos, orçamento e região.`,
    `- [Contato](${url}/#contato): WhatsApp e telefone.`,
    '',
    '## Documentação completa',
    '',
    `- [Texto completo do site](${url}/llms-full.txt): aparelhos, etapas do atendimento e perguntas frequentes.`,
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
    '## Aparelhos atendidos',
    '',
    ...services.flatMap((s) => [
      `### ${s.title}`,
      '',
      s.text,
      '',
      `Defeitos comuns: ${s.points.join('; ')}.`,
      '',
    ]),
    '## Como funciona o atendimento',
    '',
    ...steps.flatMap((s) => [`### ${s.kicker}: ${s.title}`, '', s.text, '']),
    '## Perguntas frequentes',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
  ].join('\n');
}
