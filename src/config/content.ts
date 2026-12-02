/**
 * Page content. Text is pt-BR (visible to visitors); keys and code are English.
 */

export type RestorationStep = {
  id: string;
  title: string;
  kicker: string;
  text: string;
};

// The four stages told by the 3D wheel while the visitor scrolls.
// TODO: confirm with client — stage 03 (blasting + painting) follows the usual
// wheel-refinishing process; the client confirmed repair, welding and
// diamond cutting, not the in-house paint line.
export const restorationSteps: RestorationStep[] = [
  {
    id: 'diagnostico',
    title: 'Diagnóstico',
    kicker: 'Passo 01',
    text: 'Medimos o empeno e procuramos trincas, amassados e oxidação. Antes de qualquer serviço você sabe se a roda tem conserto e se ele é seguro.',
  },
  {
    id: 'desempeno',
    title: 'Desempeno e solda',
    kicker: 'Passo 02',
    text: 'A roda volta à geometria certa. Trincas e partes quebradas são soldadas quando o reparo é viável, e a roda deixa de vibrar e de perder pressão.',
  },
  {
    id: 'preparacao',
    title: 'Preparação e pintura',
    kicker: 'Passo 03',
    text: 'Tinta velha, oxidação e marcas de meio-fio saem até o metal limpo. Depois a roda recebe um acabamento novo e uniforme.',
  },
  {
    id: 'diamantacao',
    title: 'Diamantação',
    kicker: 'Passo 04',
    text: 'No torno, uma ferramenta de diamante remove uma camada finíssima da face da roda e deixa o alumínio com brilho de espelho, protegido por verniz.',
  },
];

export const wheelTypes = [
  'Rodas de liga leve',
  'Rodas de ferro',
  'Carro',
  'Moto',
  'Diamantação',
  'Solda',
  'Desempeno',
  'Rodas novas',
  'Pneus',
] as const;

export type Service = {
  id: string;
  title: string;
  text: string;
  points: string[];
  /** Layout hint for the bento grid. */
  featured?: boolean;
  /** Illustrated card in the "other services" section (wheels have their own sections). */
  art?: 'alignment' | 'suspension' | 'brakes' | 'oil' | 'tires';
  /** Warning signs that tell the driver it is time for this service. */
  signs?: string[];
  /** What the shop actually does. */
  does?: string[];
};

export const services: Service[] = [
  {
    id: 'rodas',
    title: 'Conserto e recuperação de rodas',
    text: 'É o nosso forte. Rodas de liga e de ferro, de carro e de moto: empenadas, trincadas, amassadas, riscadas ou oxidadas.',
    points: ['Desempeno', 'Solda de trincas', 'Reforma de liga e de ferro', 'Carro e moto'],
    featured: true,
  },
  {
    id: 'diamantacao',
    title: 'Diamantação',
    text: 'Acabamento usinado de espelho nas faces da roda, com ferramenta de diamante.',
    points: ['Brilho de espelho', 'Verniz de proteção'],
  },
  {
    id: 'alinhamento',
    title: 'Alinhamento e balanceamento',
    text: 'Geometria correta para o carro andar reto, gastar menos pneu e não vibrar no volante.',
    points: ['Alinhamento', 'Balanceamento', 'Geometria'],
    art: 'alignment',
    signs: [
      'O carro puxa para um lado em reta',
      'Volante torto ou vibrando',
      'Pneus gastando de um lado só',
      'Depois de bater em buraco ou meio-fio',
    ],
    does: [
      'Alinhamento da geometria das rodas',
      'Balanceamento das rodas',
      'Conferência do desgaste dos pneus',
    ],
  },
  {
    id: 'suspensao',
    title: 'Suspensão em geral',
    text: 'Barulho em buraco, carro puxando ou “mole” nas curvas? Revisamos e trocamos o que estiver gasto.',
    points: ['Revisão', 'Troca de peças'],
    art: 'suspension',
    signs: [
      'Barulho ou batida em buracos e lombadas',
      'Carro “mole”, balançando ou afundando',
      'Puxa ou inclina muito nas curvas',
      'Pneus com desgaste irregular',
    ],
    does: [
      'Revisão de amortecedores, molas e buchas',
      'Revisão de pivôs, terminais e bandejas',
      'Troca das peças que estiverem gastas',
    ],
  },
  {
    id: 'freios',
    title: 'Freios',
    text: 'Revisão e manutenção do sistema de freios, porque esse é o item que não pode ficar para depois.',
    points: ['Revisão', 'Manutenção'],
    art: 'brakes',
    signs: [
      'Chiado ou rangido ao frear',
      'Pedal baixo, mole ou que afunda',
      'Carro puxa ou vibra na frenagem',
      'Luz de freio acesa no painel',
    ],
    does: [
      'Revisão de pastilhas, discos e fluido',
      'Manutenção e troca do que estiver gasto',
      'Teste para confirmar que a frenagem está firme',
    ],
  },
  {
    id: 'oleo',
    title: 'Troca de óleo e filtro',
    text: 'Óleo e filtro trocados no mesmo lugar em que você já deixa o carro para o resto.',
    points: ['Óleo do motor', 'Filtro'],
    art: 'oil',
    signs: [
      'Chegou o prazo ou a quilometragem do manual',
      'Luz do óleo acesa no painel',
      'Motor mais barulhento que o normal',
    ],
    does: [
      'Troca do óleo do motor',
      'Troca do filtro',
      'Óleo conforme a indicação do manual do seu carro',
    ],
  },
  {
    id: 'rodas-pneus',
    title: 'Rodas novas e pneus',
    text: 'Também vendemos rodas e pneus. Chame no WhatsApp com o modelo e o aro que você procura.',
    points: ['Rodas novas', 'Pneus'],
    art: 'tires',
    signs: [
      'Pneu careca, com bolhas ou cortes',
      'Roda empenada ou trincada sem conserto',
      'Vontade de mudar o visual do carro',
    ],
    does: [
      'Venda de rodas novas',
      'Venda de pneus',
      'Indicação do modelo e do aro certos para o seu carro',
    ],
  },
];

export const diamondFacts = [
  {
    title: 'Como é feito',
    text: 'A roda gira presa a um torno enquanto uma ferramenta com ponta de diamante corta a face da liga. A camada removida é mínima, mas o suficiente para deixar o alumínio liso e refletivo.',
  },
  {
    title: 'Por que brilha tanto',
    text: 'O corte deixa sulcos concêntricos microscópicos que refletem a luz como um espelho. É o acabamento “bicolor” que vem de fábrica em várias rodas esportivas.',
  },
  {
    title: 'Como dura',
    text: 'Alumínio exposto oxida. Por isso a face diamantada recebe verniz transparente, que protege o brilho do tempo, da chuva e da lavagem.',
  },
];

export const diamondLimits =
  'Nem toda roda pode ser diamantada: é preciso ter material suficiente na face e o desenho tem que permitir a usinagem. Avaliamos a sua roda antes e avisamos se não for indicado.';

export type Faq = { q: string; a: string };

// Same text is rendered on the page and in the FAQPage JSON-LD.
export const faqs: Faq[] = [
  {
    q: 'O que é diamantação de roda?',
    a: 'É um acabamento feito em torno: uma ferramenta com ponta de diamante remove uma camada muito fina da face da roda de liga e deixa o alumínio com brilho de espelho. Depois o aro recebe verniz transparente para proteger o brilho.',
  },
  {
    q: 'Toda roda de liga leve pode ser diamantada?',
    a: 'Não. A roda precisa ter material suficiente na face e um desenho que permita a usinagem. Rodas muito corroídas, finas ou trincadas em pontos críticos podem não ser indicadas. A gente avalia antes e conta com sinceridade.',
  },
  {
    q: 'Roda de ferro tem conserto?',
    a: 'Em geral, sim. O ferro aceita bem o desempeno de empenos e amassados. Avaliamos cada roda e dizemos se o reparo compensa e é seguro.',
  },
  {
    q: 'Vocês consertam roda de moto?',
    a: 'Sim, consertamos rodas de carro e de moto, de liga e de ferro.',
  },
  {
    q: 'Toda roda trincada pode ser soldada?',
    a: 'Nem sempre. Dependendo do tamanho e da região da trinca, a recomendação correta é trocar a roda. A segurança vem antes do orçamento: se o reparo não for confiável, a gente avisa.',
  },
  {
    q: 'Quanto custa e quanto tempo demora?',
    a: 'Depende do tamanho do dano, do material e do modelo da roda. Mande uma foto pelo WhatsApp e responderemos com valor e prazo.',
  },
  {
    q: 'Vocês vendem rodas e pneus?',
    a: 'Sim. Trabalhamos com rodas novas e pneus além dos serviços. Fale no WhatsApp com o modelo do carro e o aro desejado.',
  },
];

export type BeforeAfter = {
  id: string;
  title: string;
  text: string;
  before: string;
  after: string;
  alt: string;
  /** Large tile in the grid. */
  featured?: boolean;
};

// Real before/after photos supplied by the client (each file is one half of a
// stacked phone photo, cropped and compressed to WebP).
export const results: BeforeAfter[] = [
  {
    id: 'bmw-prata',
    title: 'Prata marcada de meio-fio',
    text: 'Lascas e raspões no aro somem e a roda volta ao prata uniforme.',
    before: '/resultados/bmw-prata-antes.webp',
    after: '/resultados/bmw-prata-depois.webp',
    alt: 'Roda de liga prata de carro BMW',
    featured: true,
  },
  {
    id: 'liga-diamantada',
    title: 'Raspões e tinta descascada',
    text: 'O aro volta liso e a face recebe o acabamento diamantado.',
    before: '/resultados/liga-diamantada-antes.webp',
    after: '/resultados/liga-diamantada-depois.webp',
    alt: 'Roda de liga cinza com raios em V e face diamantada',
    featured: true,
  },
  {
    id: 'bmw-grafite',
    title: 'Grafite com aro lascado',
    text: 'O aro lascado e descascado é recuperado, com os raios diamantados.',
    before: '/resultados/bmw-grafite-antes.webp',
    after: '/resultados/bmw-grafite-depois.webp',
    alt: 'Roda de liga grafite de carro BMW com raios diamantados',
  },
  {
    id: 'fiat-preta',
    title: 'Preta com face diamantada',
    text: 'Pintura gasta e raios opacos viram preto brilhante, com a face usinada de novo.',
    before: '/resultados/fiat-preta-antes.webp',
    after: '/resultados/fiat-preta-depois.webp',
    alt: 'Roda de liga preta com face diamantada, de carro Fiat',
  },
  {
    id: 'roda-prata',
    title: 'Amassada e suja',
    text: 'Aro deformado e coberto de sujeira volta redondo e prata.',
    before: '/resultados/roda-prata-antes.webp',
    after: '/resultados/roda-prata-depois.webp',
    alt: 'Roda de liga prata de quatro furos',
  },
];

export type ShopVideo = {
  id: string;
  title: string;
  text: string;
  src: string;
  poster: string;
  label: string;
};

// Short muted loops from the shop (720x1280, H.264, no audio).
export const videos: ShopVideo[] = [
  {
    id: 'solda',
    title: 'Solda e lixamento',
    text: 'Da roda suja e deformada até a roda lisa: solda TIG, lixamento e acabamento.',
    src: '/videos/restauracao-solda.mp4',
    poster: '/videos/restauracao-solda.webp',
    label: 'Vídeo: roda de liga sendo soldada, lixada e finalizada na oficina',
  },
  {
    id: 'pintura',
    title: 'Pintura e diamantação',
    text: 'Primer, pintura na pistola, a roda no torno e o brilho final da face diamantada.',
    src: '/videos/pintura-diamantacao.mp4',
    poster: '/videos/pintura-diamantacao.webp',
    label: 'Vídeo: roda sendo pintada, diamantada no torno e finalizada',
  },
];
