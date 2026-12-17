import {
  faq,
  fullAddress,
  schedule,
  services,
  site,
  weekDays,
  whatsappUrl,
} from '@/config/site.config';

const { url } = site.seo;

export function GET() {
  const grid = weekDays.map((day) => {
    const slots = schedule[day];
    return slots.length
      ? `- ${day}: ${slots.map((s) => `${s.time} (${s.coach})`).join(', ')}`
      : `- ${day}: fechado`;
  });

  const body = [
    `# ${site.brandFull}`,
    '',
    `> ${site.seo.description}`,
    '',
    `Endereço: ${fullAddress}.`,
    `Contato: [${site.phone} (WhatsApp)](${whatsappUrl})`,
    `Atende: ${site.areaServed}.`,
    '',
    '## Treinos',
    '',
    ...services.map((s) => `- [${s.title}](${url}/#treinos): ${s.description}`),
    '',
    '## Horários das aulas',
    '',
    ...grid,
    `- Domingo: fechado. ${site.holidayNote}`,
    '',
    '## Páginas',
    '',
    `- [Página inicial](${url}/): o estúdio, treinos, horários e professores.`,
    `- [Horários](${url}/#horarios): grade de aulas de segunda a sábado.`,
    `- [Professores](${url}/#professores): Prof. Billy e Prof. Cris.`,
    `- [Contato](${url}/#contato): endereço, telefone, WhatsApp e mapa.`,
    '',
    '## Dúvidas frequentes',
    '',
    ...faq.map((f) => `- [${f.q}](${url}/#duvidas): ${f.a}`),
    '',
    '## Opcional',
    '',
    `- [Instagram](${site.socialLinks.instagram}): fotos, vídeos e avisos do estúdio.`,
    `- [Wellhub](${site.socialLinks.wellhub}): página do estúdio no Wellhub.`,
    `- [Sitemap](${url}/sitemap.xml): páginas indexáveis do site.`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
