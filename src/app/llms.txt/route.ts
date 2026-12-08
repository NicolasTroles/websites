import { services } from '@/config/content';
import { fullAddress, mapsUrl, site, whatsappUrl } from '@/config/site.config';

const { url } = site.seo;

export function GET() {
  const body = [
    `# ${site.brandFull}`,
    '',
    `> ${site.seo.description}`,
    '',
    `Responsável: ${site.owner}. Área de atuação: ${site.areaServed}.`,
    `Endereço: ${fullAddress}.`,
    `Contato: [${site.phone} (WhatsApp)](${whatsappUrl}). E-mail: ${site.email}.`,
    '',
    '## Serviços',
    '',
    ...services.map((s) => `- [${s.title}](${url}/#servicos): ${s.text}`),
    '',
    '## Páginas',
    '',
    `- [Página inicial](${url}/): apresentação e serviços.`,
    `- [Como é feito](${url}/#processo): lixar, corrigir e aplicar o acabamento.`,
    `- [Acabamentos](${url}/#acabamentos): sinteco brilhante, acetinado, fosco e cera.`,
    `- [Na obra](${url}/#na-obra): vídeos curtos de uma lixa em andamento.`,
    `- [Trabalhos](${url}/#trabalhos): fotos de pisos recuperados.`,
    `- [Contato](${url}/#contato): telefones, WhatsApp, e-mail e mapa.`,
    '',
    '## Opcional',
    '',
    `- [Instagram](${site.socialLinks.instagram}): trabalhos e certificados.`,
    `- [Google Maps](${mapsUrl}): localização no mapa.`,
    `- [Sitemap](${url}/sitemap.xml): páginas indexáveis do site.`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
