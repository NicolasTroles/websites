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
    text: 'A roda volta à geometria certa. Trincas e partes quebradas são soldadas quando o reparo é viável — a roda deixa de vibrar e de perder pressão.',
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
  },
  {
    id: 'suspensao',
    title: 'Suspensão em geral',
    text: 'Barulho em buraco, carro puxando ou “mole” nas curvas? Revisamos e trocamos o que estiver gasto.',
    points: ['Revisão', 'Troca de peças'],
  },
  {
    id: 'freios',
    title: 'Freios',
    text: 'Revisão e manutenção do sistema de freios, porque esse é o item que não pode ficar para depois.',
    points: ['Revisão', 'Manutenção'],
  },
  {
    id: 'oleo',
    title: 'Troca de óleo e filtro',
    text: 'Óleo e filtro trocados no mesmo lugar em que você já deixa o carro para o resto.',
    points: ['Óleo do motor', 'Filtro'],
  },
  {
    id: 'rodas-pneus',
    title: 'Rodas novas e pneus',
    text: 'Também vendemos rodas e pneus. Chame no WhatsApp com o modelo e o aro que você procura.',
    points: ['Rodas novas', 'Pneus'],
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
