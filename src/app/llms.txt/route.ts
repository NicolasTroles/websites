import { deals, faqs, formatPrice, listings } from '@/config/content';
import { fullAddress, mapsUrl, site, whatsappUrl } from '@/config/site.config';

const { url } = site.seo;

export const dynamic = 'force-static';

/** Markdown index per llmstxt.org: H1, summary, link lists. */
export function GET() {
  const body = [
    `# ${site.brandFull}`,
    '',
    `> ${site.seo.description}`,
    '',
    `- Corretor: ${site.person}, ${site.creci}, ${site.cnai}.`,
    `- Área de atuação: ${site.areaServed}.`,
    `- Endereço: [${fullAddress}](${mapsUrl})`,
    `- Horário: ${site.openingHours.map((h) => `${h.label}, ${h.opens ? `${h.opens} às ${h.closes}` : 'fechado'}`).join('; ')}.`,
    `- Contato: [${site.phone} (WhatsApp)](${whatsappUrl})`,
    '',
    '## Serviços',
    '',
    ...deals.map((d) => `- [${d.title}](${url}/#${d.id}): ${d.text}`),
    '',
    '## Imóveis à venda',
    '',
    ...listings.map(
      (l) =>
        `- [${l.title}, ${l.district}, ${l.city}](${l.post}): Ref. ${l.ref}, ${formatPrice(l.price)}, ${l.bedrooms} quartos. ${l.details}`,
    ),
    '',
    '## Perguntas frequentes',
    '',
    ...faqs.map((f) => `- [${f.q}](${url}/#duvidas): ${f.a}`),
    '',
    '## Opcional',
    '',
    `- [Instagram](${site.socialLinks.instagram}): anúncios de imóveis.`,
    `- [Facebook](${site.socialLinks.facebook})`,
    `- [Sitemap](${url}/sitemap.xml)`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
