import { addressLine, faqs, products, site, whatsappUrl } from '@/config/site.config';

const { url } = site.seo;

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' } as const;

const header = [
  `# ${site.brandFull}`,
  '',
  `> ${site.seo.description}`,
  '',
  `- Endereço: ${addressLine}.`,
  `- Horário: ${site.hours.map((h) => `${h.label}, ${h.time}`).join('; ')}.`,
  `- Telefone/WhatsApp: ${site.phone} — ${whatsappUrl}`,
];

/** /llms.txt — short index per llmstxt.org: H1, summary, link lists. */
export function buildLlmsTxt() {
  return [
    ...header,
    '',
    '## Produtos',
    '',
    ...products.map((p) => `- [${p.title}](${url}/#produtos): ${p.text}`),
    '',
    '## Páginas',
    '',
    `- [Cestas de presente](${url}/#cestas): cestas e presentes personalizados.`,
    `- [Visite a loja](${url}/#visite): endereço, rota e horários.`,
    `- [Dúvidas frequentes](${url}/#duvidas): granel, cestas, horários e pedidos.`,
    `- [Contato](${url}/#contato): WhatsApp e Instagram.`,
    '',
    '## Documentação completa',
    '',
    `- [Texto completo do site](${url}/llms-full.txt): produtos, horários e perguntas frequentes.`,
    '',
    '## Opcional',
    '',
    `- [Instagram](${site.socialLinks.instagram}): novidades e promoções da loja.`,
    `- [Sitemap](${url}/sitemap.xml)`,
    '',
  ].join('\n');
}

/** /llms-full.txt — everything on the page, as Markdown. */
export function buildLlmsFull() {
  return [
    ...header,
    '',
    '## Produtos',
    '',
    ...products.flatMap((p) => [
      `### ${p.title}`,
      '',
      p.text,
      '',
      `Exemplos: ${p.tags.join(', ')}.`,
      '',
    ]),
    '## Perguntas frequentes',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
  ].join('\n');
}
