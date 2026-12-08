/** Page content, kept apart from the business data in site.config.ts. */

export const services = [
  {
    id: 'assoalhos',
    title: 'Assoalhos e tacos',
    text: 'Tiro o verniz velho, as manchas e os riscos até chegar na madeira. Depois do lixamento o piso volta a ter cor e veio.',
    tags: ['Assoalho', 'Tacos', 'Deck'],
  },
  {
    id: 'acabamentos',
    title: 'Sinteco e cera',
    text: 'O acabamento você escolhe: brilhante, fosco ou acetinado. Também aplico cera.',
    tags: ['Brilhante', 'Fosco', 'Acetinado'],
  },
  {
    id: 'pedras',
    title: 'Mármore e granito',
    // TODO: confirm with client which stone services he does (polish, install, both).
    text: 'Lixamento e polimento de pisos de pedra.',
    tags: [],
  },
  {
    id: 'mosaico',
    title: 'Mosaico e porcelanato',
    text: 'Pisos de mosaico e de porcelanato também entram no serviço.',
    tags: [],
  },
  {
    id: 'reformas',
    title: 'Reformas em geral',
    text: 'Construção civil com CNPJ. Se o piso é só uma parte da obra, dá para resolver tudo com a mesma pessoa.',
    tags: [],
  },
] as const;

// TODO: confirm with client that this is how he works.
export const process = [
  {
    n: '01',
    title: 'Lixar',
    text: 'A máquina passa pelo piso inteiro e leva verniz velho, mancha e risco. Nos cantos e rodapés o trabalho é manual.',
  },
  {
    n: '02',
    title: 'Corrigir',
    text: 'Taco solto, fresta e peça danificada são vistos antes do acabamento, porque depois de envernizar não dá para voltar.',
  },
  {
    n: '03',
    title: 'Aplicar o acabamento',
    text: 'Sinteco brilhante, fosco ou acetinado, ou cera. Você escolhe antes de a gente começar.',
  },
] as const;

export const finishes = [
  {
    id: 'brilhante',
    title: 'Brilhante',
    text: 'Reflete a luz da sala e deixa o veio da madeira bem marcado.',
    gloss: 0.95,
  },
  {
    id: 'acetinado',
    title: 'Acetinado',
    text: 'Um brilho discreto, entre o brilhante e o fosco.',
    gloss: 0.5,
  },
  {
    id: 'fosco',
    title: 'Fosco',
    text: 'Quase sem reflexo, com aspecto mais seco e natural.',
    gloss: 0.12,
  },
] as const;

export const works = [
  {
    src: '/trabalhos/deck.jpg',
    alt: 'Deck de madeira com acabamento brilhante ao lado de uma varanda com vasos',
    caption: 'Deck com acabamento brilhante',
    prompt: '',
    ratio: 'aspect-[4/5]',
  },
  {
    src: '',
    alt: 'Assoalho antigo depois do lixamento, com a madeira clara à mostra',
    caption: 'Assoalho depois do lixamento',
    prompt:
      'Photo of an old Brazilian hardwood plank floor right after sanding, raw light wood grain exposed, a floor sander resting on the left, warm afternoon window light, shallow depth of field, realistic, warm browns and cream tones, no text',
    ratio: 'aspect-[4/3]',
  },
  {
    src: '',
    alt: 'Piso de tacos com sinteco brilhante em uma sala',
    caption: 'Tacos com sinteco brilhante',
    prompt:
      'Interior photo of a living room with a restored herringbone parquet floor (tacos) with a glossy varnish finish reflecting window light, minimal furniture, realistic, warm copper and espresso brown palette, no text',
    ratio: 'aspect-[4/3]',
  },
  {
    src: '',
    alt: 'Piso de granito polido em uma entrada',
    caption: 'Granito polido',
    prompt:
      'Photo of a polished dark granite floor in a house entrance, soft reflections, clean baseboard, natural light from a door, realistic, warm neutral palette, no text',
    ratio: 'aspect-[4/5]',
  },
] as const;

// Clips cut from a phone video of one of Marcos's jobs (muted, looped, overlays removed).
// TODO: confirm with client that the job is his and he agrees to publish it.
export const videos = [
  {
    id: 'maquina-no-salao',
    src: '/videos/maquina-no-salao.mp4',
    poster: '/videos/maquina-no-salao.jpg',
    label: 'Marcos passando a lixadeira no assoalho de um salão',
    title: 'Lixadeira no salão',
    text: 'A máquina passa pelo assoalho inteiro, de uma parede à outra.',
  },
  {
    id: 'piso-lixado',
    src: '/videos/piso-lixado.mp4',
    poster: '/videos/piso-lixado.jpg',
    label: 'Close do assoalho de madeira já lixado, com o veio à mostra',
    title: 'Piso lixado',
    text: 'Madeira limpa, sem o verniz velho, pronta para receber o acabamento.',
  },
  {
    id: 'lixa-e-po',
    src: '/videos/lixa-e-po.mp4',
    poster: '/videos/lixa-e-po.jpg',
    label: 'Assoalho depois da lixa, com o pó de madeira espalhado',
    title: 'O pó da lixa',
    text: 'O pó que sobra é o verniz e a sujeira que estavam em cima da madeira.',
  },
] as const;
