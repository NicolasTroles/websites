import { consultations } from '@/config/content';
import { policies, policiesPath, requestPath, site, whatsappUrl } from '@/config/site.config';

const { url } = site.seo;

export function GET() {
  const body = [
    `# ${site.brandFull}`,
    '',
    `> ${site.seo.description}`,
    '',
    `${site.areaServed}. Entrega em ${site.delivery.deadline}, com ${site.delivery.format}.`,
    `Contato: [${site.phone} (WhatsApp)](${whatsappUrl})`,
    '',
    '## Consultas',
    '',
    ...consultations.map((c) => `- [${c.title}](${url}/#${c.id}): ${c.lead} ${c.text}`),
    '',
    '## Páginas',
    '',
    `- [Página inicial](${url}/): consultas, como funciona, sobre a Nathalia e dúvidas.`,
    `- [Solicite sua consulta](${url}${requestPath}): escolha da consulta, prazo e formato.`,
    ...policies.map((p) => `- [${p.title}](${url}${policiesPath}/${p.slug}): ${p.summary}`),
    '',
    '## Opcional',
    '',
    `- [Instagram](${site.socialLinks.instagram}): conteúdos e orientações.`,
    `- [Sitemap](${url}/sitemap.xml): páginas indexáveis do site.`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
