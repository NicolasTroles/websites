/**
 * Content for /conserto-de-rodas, the page written to rank for people who
 * search for wheel repair. Text is pt-BR (visible to visitors); keys are English.
 *
 * Keyword choice (Google Trends, Brazil, 5 years, relative interest):
 * "conserto de rodas" 48 and "reforma de rodas" 46 lead by far; "roda empenada"
 * 5; "recuperação de rodas" and "restauração de rodas" 1. Related searches for
 * "conserto de rodas": "de liga leve", "curitiba", "de liga leve preço". So the
 * URL and H1 use "conserto de rodas" and the other terms live in the copy.
 */

export const guidePath = '/conserto-de-rodas';

export const guide = {
  title: 'Conserto de rodas em Curitiba: liga leve e ferro | Nicolini',
  description:
    'Roda empenada, amassada, riscada ou oxidada? Saiba quando a roda de liga leve ou de ferro tem conserto e peça orçamento no Bairro Alto, Curitiba.',
  keywords: [
    'conserto de rodas',
    'conserto de rodas curitiba',
    'conserto de rodas de liga leve',
    'reforma de rodas',
    'reforma de rodas de liga leve',
    'desempenar roda',
    'roda empenada',
    'roda amassada',
    'recuperação de rodas',
    'restauração de rodas',
    'diamantação de rodas',
    'conserto de roda de moto',
  ],
  h1: 'Conserto de rodas de liga leve e de ferro em Curitiba',
  lead: 'Roda empenada, amassada, riscada ou oxidada muitas vezes tem conserto. Aqui você entende quando vale reparar, quando é melhor trocar e como cuidar das rodas para o problema não voltar.',
} as const;

export const signs = [
  {
    title: 'Volante tremendo em velocidade',
    text: 'É o sinal mais comum de roda empenada ou desbalanceada. O teste de balanceamento mostra o desvio e ajuda a separar o problema da roda do problema do pneu ou da suspensão.',
  },
  {
    title: 'Pneu que perde pressão sem furo',
    text: 'Um amassado no aro pode impedir o pneu de vedar direito. Você calibra e, dias depois, ele está baixo de novo.',
  },
  {
    title: 'Amassado ou ondulação no aro',
    text: 'Aparece depois de buraco, lombada ou batida no meio-fio. Quanto menor a deformação, mais simples é o desempeno.',
  },
  {
    title: 'Raspões e tinta descascada',
    text: 'A raspada de meio-fio costuma ser só estética, mas deixa o metal exposto, e metal exposto oxida.',
  },
  {
    title: 'Oxidação, manchas e bolhas na pintura',
    text: 'Manchas esbranquiçadas e bolhas mostram que a proteção da roda se perdeu. Tratada cedo, a roda se recupera sem grande reparo.',
  },
  {
    title: 'Trinca visível',
    text: 'Trinca pede avaliação antes de qualquer coisa. Dependendo do tamanho e do lugar, a solda é possível. Em outros casos, o certo é trocar a roda.',
  },
] as const;

export const terms = {
  title: 'Conserto, reforma, recuperação e restauração de rodas: qual a diferença?',
  intro:
    'No dia a dia, as pessoas usam esses quatro nomes para falar do mesmo tipo de serviço, e na busca do Google "conserto" e "reforma" são os mais usados. Na oficina, o trabalho se divide assim:',
  items: [
    {
      term: 'Conserto',
      text: 'Cuida da parte estrutural: desempenar o aro, corrigir amassados e, quando é seguro, soldar trincas.',
    },
    {
      term: 'Reforma e restauração',
      text: 'Cuidam da aparência: tirar a pintura velha e a oxidação, tratar raspões e dar um acabamento novo e uniforme.',
    },
    {
      term: 'Recuperação',
      text: 'É o conjunto: a roda volta a rodar reta e a ter boa aparência.',
    },
    {
      term: 'Diamantação',
      text: 'É um acabamento: o torno com ponta de diamante deixa a face da roda de liga com brilho de espelho.',
    },
  ],
} as const;

export const repairServices = [
  {
    title: 'Desempeno de rodas',
    text: 'Corrige o empeno do aro para a roda girar reta, sem vibrar e sem perder pressão. Serve para rodas de liga leve e de ferro.',
  },
  {
    title: 'Solda de trincas',
    text: 'Feita só quando o reparo é seguro. Avaliamos o tamanho e a região da trinca e dizemos com sinceridade se a roda deve ser trocada.',
  },
  {
    title: 'Reforma e pintura de rodas de liga leve',
    text: 'Remoção de tinta velha e oxidação, tratamento de raspões e pintura nova, para a roda voltar a ter cara de roda nova.',
  },
  {
    title: 'Diamantação',
    text: 'Acabamento usinado das faces da roda, com ferramenta de diamante e verniz de proteção. Depende de a roda ter material e desenho adequados.',
  },
  {
    title: 'Conserto de rodas de ferro',
    text: 'O ferro aceita bem o desempeno de empenos e amassados. Avaliamos cada roda e dizemos se o reparo compensa.',
  },
  {
    title: 'Conserto de rodas de moto',
    text: 'Também atendemos rodas de moto, de liga e de ferro.',
  },
] as const;

export const decision = {
  title: 'Conserto ou troca: como decidir',
  intro:
    'Nem toda roda deve ser consertada. A regra é simples: a segurança vem antes do orçamento.',
  repair: {
    title: 'Em geral tem conserto',
    items: [
      'Empeno pequeno no aro',
      'Amassado leve, sem trinca',
      'Raspões de meio-fio e tinta descascada',
      'Oxidação e perda de pintura',
      'Face sem brilho, para diamantar de novo',
    ],
  },
  replace: {
    title: 'Pode ser melhor trocar',
    items: [
      'Trinca perto dos furos dos parafusos ou nos raios',
      'Deformação grande ou várias batidas no mesmo ponto',
      'Roda muito fina ou corroída em profundidade',
      'Reparo que não dá confiança de segurança',
    ],
  },
  outro:
    'Mande uma foto pelo WhatsApp. A gente olha o estrago e conta se vale consertar, antes de você gastar com qualquer serviço.',
} as const;

export const careTips = [
  {
    title: 'Estacione longe do meio-fio',
    text: 'Raspar a roda no meio-fio é a causa mais comum de dano. Deixe uma folga ao encostar o carro.',
  },
  {
    title: 'Reduza em buracos e lombadas',
    text: 'Impacto forte amassa o aro e pode empenar a roda. Passe devagar e desvie quando for seguro.',
  },
  {
    title: 'Lave com água e sabão neutro',
    text: 'Evite produtos abrasivos e bucha dura, que riscam a pintura e o verniz da roda.',
  },
  {
    title: 'Tire a fuligem de freio com produto próprio',
    text: 'A poeira dos freios gruda e oxida. Use um limpador indicado para rodas, sem esfregar com força.',
  },
  {
    title: 'Calibre os pneus conforme o manual',
    text: 'Pneu com pressão errada trabalha torto e castiga a roda e a suspensão.',
  },
  {
    title: 'Alinhe e balanceie depois de uma batida',
    text: 'Também depois de qualquer reparo na roda. Isso protege os pneus e a suspensão.',
  },
  {
    title: 'Aperte os parafusos do jeito certo',
    text: 'Em cruz e com o aperto indicado no manual do carro. Parafuso apertado demais ou torto também danifica a roda.',
  },
  {
    title: 'Não rode com roda empenada',
    text: 'Vibração constante gasta rolamentos, amortecedores e terminais, e o conserto desses itens costuma sair mais caro que o da roda.',
  },
] as const;

export const guideFaqs = [
  {
    q: 'Quanto custa consertar uma roda?',
    a: 'Depende do tamanho do dano, do material (liga leve ou ferro) e do modelo da roda. Mande uma foto pelo WhatsApp com o modelo do carro e o aro, e passamos o valor.',
  },
  {
    q: 'Roda de liga leve empenada tem conserto?',
    a: 'Em geral sim, quando a deformação é pequena e a roda não tem trincas. Medimos o empeno antes e dizemos se o desempeno é seguro.',
  },
  {
    q: 'Dá para soldar roda trincada?',
    a: 'Nem sempre. Depende do tamanho e do lugar da trinca. Perto dos furos dos parafusos ou nos raios, a recomendação costuma ser trocar a roda.',
  },
  {
    q: 'Qual a diferença entre conserto e reforma de rodas?',
    a: 'Conserto cuida da estrutura da roda, como o empeno e as trincas. Reforma cuida da aparência, com remoção de tinta velha, oxidação e pintura nova. Muitas rodas precisam dos dois.',
  },
  {
    q: 'Vocês consertam roda de ferro e de moto?',
    a: 'Sim. Consertamos rodas de liga leve e de ferro, de carro e de moto.',
  },
  {
    q: 'Preciso alinhar o carro depois de consertar a roda?',
    a: 'É o recomendado. Depois de qualquer reparo na roda, ou de uma batida forte, o alinhamento e o balanceamento protegem os pneus e a suspensão.',
  },
  {
    q: 'Quanto tempo demora o conserto?',
    a: 'Depende do serviço. Um desempeno é mais rápido que uma reforma com pintura e diamantação. O prazo vem junto com o orçamento.',
  },
  {
    q: 'Onde vocês ficam?',
    a: 'Na Av. da Integração, 1580, Bairro Alto, Curitiba, PR. Atendemos Curitiba e região metropolitana.',
  },
] as const;
