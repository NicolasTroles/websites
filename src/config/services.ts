/**
 * Catalog of services — single source for the page, the modal, the JSON-LD,
 * llms.txt and the sitemap.
 *
 * Sources:
 *  - [CAT] "catálogo ANG.pdf" sent by the client (names, prices, what each
 *    service includes). Prices: P = small/compact car, G = large car/SUV.
 *  - [CLI] checklist of Nível 1 written by the client (interno / externo).
 *  - [PESQ] the "como é feito" explanations are written from public detailing
 *    knowledge (iCarros, Jovem Pan, VRUM, Autopapo, Canaltech, UTFPR) — they
 *    explain the technique, they do not promise anything the catalog doesn't.
 *    TODO: client to review the wording of the [PESQ] paragraphs.
 */

export type ServiceGroupId = 'lavagens' | 'tratamentos' | 'pacotes' | 'avulsos';

export type ServicePrice = { label: string; value: number };

export type ServiceItem = {
  id: string;
  group: ServiceGroupId;
  name: string;
  badge?: string;
  /** One line under the title on the card. */
  headline: string;
  /** Short paragraph for the card and for search/AI snippets. */
  summary: string;
  prices?: readonly ServicePrice[];
  /** Shown when there is no fixed price. */
  priceNote?: string;
  /** What is done, grouped as a checklist (modal). */
  checklist: readonly { title: string; items: readonly string[] }[];
  /** "Como é feito" — plain explanation of the technique (modal). */
  how: readonly string[];
  idealFor: string;
};

export const serviceGroups: readonly {
  id: ServiceGroupId;
  title: string;
  intro: string;
}[] = [
  {
    id: 'lavagens',
    title: 'Lavagens',
    intro:
      'Do básico caprichado ao nível completo com motor e proteção. Três níveis, mais o carro 0 km.',
  },
  {
    id: 'tratamentos',
    title: 'Tratamentos ANG',
    intro: 'Tratamento de pintura com revitalizador específico para a cor do carro.',
  },
  {
    id: 'pacotes',
    title: 'Pacotes de proteção',
    intro:
      'Polimento, selante, vitrificação e PPF: para quem quer o carro protegido por meses ou anos.',
  },
  {
    id: 'avulsos',
    title: 'Serviços avulsos',
    intro: 'Quando o carro precisa só de uma coisa bem feita.',
  },
];

export const serviceItems: readonly ServiceItem[] = [
  /* ------------------------------------------------------------------ LAVAGENS */
  {
    id: 'lavagem-nivel-1',
    group: 'lavagens',
    name: 'Lavagem Nível 1',
    headline: 'Lavagem completa por fora e por dentro',
    summary:
      'Lavagem externa, limpeza interna, limpeza dos vidros, restauração das entradas de portas e aplicação de pneu pretinho.',
    prices: [
      { label: 'Carro P', value: 120 },
      { label: 'Carro G', value: 150 },
    ],
    checklist: [
      {
        title: 'Limpeza externa',
        items: [
          'Limpeza da lataria',
          'Limpeza das rodas e pneus',
          'Limpeza dos vidros externos',
          'Limpeza das caixas de roda',
          'Secagem',
        ],
      },
      {
        title: 'Limpeza interna',
        items: [
          'Aspiração dos bancos e carpetes',
          'Limpeza do painel e console',
          'Limpeza dos forros de portas',
          'Limpeza dos vidros internos',
          'Limpeza dos plásticos',
          'Limpeza do porta-malas',
          'Finalização dos plásticos',
          'Aplicação de cheirinho',
        ],
      },
      {
        title: 'Acabamento',
        items: ['Restauração das entradas de portas', 'Aplicação de pneu pretinho'],
      },
    ],
    how: [
      'A lavagem externa começa pela lataria, com shampoo automotivo próprio (que não agride a pintura nem resseca borrachas), e segue para rodas, pneus e caixas de roda, onde fica a sujeira mais pesada. A secagem é feita com pano de microfibra para não deixar marcas de água nem riscar o verniz.',
      'Por dentro, o carro é aspirado por completo (bancos, carpetes e porta-malas) e as superfícies são limpas uma a uma: painel, console, forros de porta e plásticos. A finalização dos plásticos devolve o aspecto limpo e uniforme, e o cheirinho fecha o trabalho.',
    ],
    idealFor: 'Manutenção do dia a dia, para manter o carro sempre limpo.',
  },
  {
    id: 'lavagem-nivel-2',
    group: 'lavagens',
    name: 'Lavagem Nível 2',
    headline: 'Nível 1 com restauração de plásticos e cera líquida',
    summary:
      'Lavagem externa, limpeza interna, vidros, restauração dos plásticos externos, cera líquida, pneu pretinho e condicionamento das caixas de roda.',
    prices: [
      { label: 'Carro P', value: 150 },
      { label: 'Carro G', value: 170 },
    ],
    checklist: [
      {
        title: 'Lavagem',
        items: ['Lavagem externa', 'Limpeza interna', 'Limpeza dos vidros'],
      },
      {
        title: 'Acabamento e proteção',
        items: [
          'Restauração dos plásticos externos',
          'Aplicação de cera líquida',
          'Aplicação de pneu pretinho',
          'Condicionamento das caixas de roda',
        ],
      },
    ],
    how: [
      'Além da lavagem completa, o nível 2 devolve a cor aos plásticos externos (para-choques, molduras e frisos que desbotam com o sol) com um revitalizador específico.',
      'A cera líquida é aplicada sobre a pintura limpa e forma uma camada fina que aumenta o brilho e ajuda a repelir água e sujeira por algumas semanas. As caixas de roda recebem condicionador, que deixa o acabamento escuro e protegido.',
    ],
    idealFor:
      'Quem quer brilho e acabamento melhores que uma lavagem comum, sem um tratamento mais pesado.',
  },
  {
    id: 'lavagem-nivel-3',
    group: 'lavagens',
    name: 'Lavagem Nível 3',
    badge: 'Mais vendido',
    headline: 'A lavagem completa: pintura, motor e vidros',
    summary:
      'Limpeza externa e interna, descontaminação de pintura, limpeza artesanal do motor com verniz de proteção, cera, cristalização dos vidros e restauração dos plásticos.',
    prices: [
      { label: 'Carro P', value: 390 },
      { label: 'Carro G', value: 490 },
    ],
    checklist: [
      {
        title: 'Externo',
        items: [
          'Limpeza externa',
          'Restauração dos plásticos externos',
          'Descontaminação de pintura',
          'Cera para proteger e intensificar o brilho',
          'Cristalização nos vidros',
          'Aplicação de pneu pretinho',
        ],
      },
      {
        title: 'Motor e caixas de roda',
        items: [
          'Limpeza artesanal do motor',
          'Aplicação de verniz de proteção no motor',
          'Verniz de proteção nas caixas de roda',
        ],
      },
      { title: 'Interno', items: ['Limpeza interna', 'Restauração dos plásticos internos'] },
    ],
    how: [
      'A descontaminação de pintura remove o que a lavagem não tira: partículas de ferro (do pó de freio), piche, resíduos industriais e seiva, que ficam “agarrados” ao verniz e deixam a pintura áspera ao toque. É feita com descontaminante ferroso, removedor de piche e, quando preciso, argila. Depois dela a pintura fica lisa e pronta para receber a cera.',
      'A limpeza do motor é artesanal: pincéis e produto adequado, com proteção dos componentes elétricos, sem jato de pressão desregulado. Em seguida, o verniz de proteção deixa plásticos e borrachas com aspecto renovado e mais protegidos da poeira e do calor. A cristalização dos vidros cria uma camada que faz a água escorrer e melhora a visibilidade na chuva.',
    ],
    idealFor: 'Quem quer o carro realmente renovado, por dentro, por fora e no cofre do motor.',
  },
  {
    id: 'lavagem-0km',
    group: 'lavagens',
    name: 'Lavagem Carro 0 km',
    headline: 'Cuidado específico para carro novo',
    summary:
      'Lavagem externa, limpeza interna e dos vidros, protetor solar para plásticos externos, cera líquida, pneu pretinho, caixas de roda e aromatizante interno.',
    prices: [
      { label: 'Carro P', value: 150 },
      { label: 'Carro G', value: 190 },
    ],
    checklist: [
      {
        title: 'Lavagem',
        items: ['Lavagem externa', 'Limpeza interna', 'Limpeza dos vidros'],
      },
      {
        title: 'Proteção e acabamento',
        items: [
          'Protetor solar para plásticos externos',
          'Aplicação de cera líquida',
          'Condicionamento das caixas de roda',
          'Aplicação de pneu pretinho',
          'Aromatizante interno',
        ],
      },
    ],
    how: [
      'Carro novo sai da concessionária com resíduos de transporte e uma pintura que ainda não recebeu proteção nenhuma. A lavagem retira esses resíduos com cuidado para não riscar, e a cera líquida cria a primeira camada de proteção.',
      'O protetor solar nos plásticos externos ajuda a manter a cor original por mais tempo, evitando o desbotamento causado pelo sol.',
    ],
    idealFor:
      'Carros recém-comprados, para começar a vida do carro com a pintura e os plásticos protegidos.',
  },

  /* ---------------------------------------------------------------- TRATAMENTOS */
  {
    id: 'tratamento-ang-black',
    group: 'tratamentos',
    name: 'Tratamento ANG Black',
    headline: 'Para carros pretos: mais profundidade no brilho',
    summary:
      'Descontaminação de pintura, tratamento de chassi com proteção, revitalizador específico para carros pretos, restauração de plásticos e vidros.',
    prices: [{ label: 'Valor', value: 550 }],
    checklist: [
      {
        title: 'Pintura',
        items: [
          'Descontaminação de pintura',
          'Revitalizador específico para carros pretos, intensificando o brilho',
        ],
      },
      {
        title: 'Vidros, plásticos e rodas',
        items: [
          'Limpeza dos vidros',
          'Restauração dos plásticos externos',
          'Restauração dos plásticos internos',
          'Condicionamento das caixas de roda',
          'Aplicação de pneu pretinho',
        ],
      },
      { title: 'Chassi', items: ['Tratamento no chassi', 'Aplicação de proteção no chassi'] },
    ],
    how: [
      'Pintura preta revela qualquer defeito: marcas de lavagem, micro-riscos e opacidade aparecem muito mais. Depois da descontaminação, que deixa o verniz limpo e liso, aplicamos um revitalizador formulado para cores escuras, que aprofunda o preto e intensifica o brilho.',
      'O tratamento do chassi remove sujeira e começo de oxidação na parte de baixo do carro e aplica uma camada de proteção, que ajuda a conservar a estrutura, principalmente em quem roda em chuva e estrada molhada.',
    ],
    idealFor: 'Carros pretos e de cores escuras que perderam o brilho profundo.',
  },
  {
    id: 'tratamento-ang-white',
    group: 'tratamentos',
    name: 'Tratamento ANG White',
    headline: 'Para carros brancos: mais brilho e mais branco',
    summary:
      'Descontaminação de pintura, tratamento de chassi com proteção, revitalizador específico para carros brancos e restauração de vidros e plásticos.',
    prices: [{ label: 'Valor', value: 550 }],
    checklist: [
      {
        title: 'Pintura',
        items: [
          'Descontaminação de pintura',
          'Revitalizador específico para carros brancos, deixando o carro mais branco',
        ],
      },
      {
        title: 'Vidros, plásticos e rodas',
        items: [
          'Limpeza e restauração dos vidros',
          'Restauração dos plásticos externos',
          'Restauração dos plásticos internos',
          'Condicionamento das caixas de roda',
          'Aplicação de pneu pretinho',
        ],
      },
      { title: 'Chassi', items: ['Tratamento no chassi', 'Aplicação de proteção no chassi'] },
    ],
    how: [
      'Em pintura branca, o amarelado e as manchas de poluição e de ferro (pontinhos alaranjados) ficam muito evidentes. A descontaminação tira esses resíduos e o revitalizador específico devolve a alvura e o brilho.',
      'A restauração dos vidros remove manchas de água e resíduos que a lavagem comum não tira, melhorando a visibilidade.',
    ],
    idealFor: 'Carros brancos com aspecto amarelado, opaco ou manchado.',
  },

  /* ----------------------------------------------------------------- PACOTES */
  {
    id: 'pacote-higienizacao',
    group: 'pacotes',
    name: 'Pacote Higienização',
    headline: 'Interior tratado e protegido por até 5 anos',
    summary:
      'Tratamento completo em toda a parte interna do carro, proteção de todas as superfícies com durabilidade de até 5 anos e lavagem detalhada com cera líquida.',
    prices: [{ label: 'Valor', value: 690 }],
    checklist: [
      {
        title: 'Interior',
        items: [
          'Tratamento completo em toda a parte interna',
          'Proteção de todas as superfícies (durabilidade de até 5 anos)',
        ],
      },
      { title: 'Exterior', items: ['Lavagem detalhada', 'Aplicação de cera líquida'] },
    ],
    how: [
      'A higienização interna é uma limpeza profunda: bancos (tecido ou couro), carpetes, teto, painel e forros de porta são tratados com produtos próprios para cada material, removendo manchas, odores e a sujeira que a aspiração não alcança. Limpadores bactericidas e específicos para couro ajudam a eliminar germes e a preservar o material.',
      'Depois da limpeza, as superfícies recebem uma proteção que dificulta a absorção de líquidos e a aderência de sujeira, facilitando as limpezas seguintes. A durabilidade de até 5 anos é a informada no catálogo e depende do uso e da manutenção.',
    ],
    idealFor: 'Carro de família, de aplicativo, com crianças ou pets, ou comprado usado.',
  },
  {
    id: 'pacote-polimento-6-meses',
    group: 'pacotes',
    name: 'Pacote 6 meses de proteção',
    headline: 'Polimento detalhado e selante',
    summary:
      'Limpeza interna e externa, polimento detalhado e aplicação de selante com proteção de 6 meses.',
    prices: [
      { label: 'Carro P', value: 1299 },
      { label: 'Carro G', value: 1499 },
    ],
    checklist: [
      { title: 'Limpeza', items: ['Limpeza interna', 'Limpeza externa'] },
      {
        title: 'Pintura',
        items: ['Polimento detalhado', 'Aplicação de selante com proteção de 6 meses'],
      },
    ],
    how: [
      'O polimento é a etapa que corrige a pintura: com máquina, politriz e compostos abrasivos finos, remove-se uma camada microscópica de verniz e, com ela, os riscos leves, as marcas de lavagem e a opacidade. O resultado é uma pintura uniforme e com reflexo limpo.',
      'Depois de polida, a pintura fica “nua”, então recebe um selante: um protetor sintético que forma uma película sobre o verniz, aumenta o brilho e repele água e sujeira. A proteção informada é de 6 meses.',
    ],
    idealFor:
      'Quem quer corrigir a pintura e proteger por alguns meses, sem o investimento de uma vitrificação.',
  },
  {
    id: 'pacote-vitrificacao-12-meses',
    group: 'pacotes',
    name: 'Pacote 12 meses de proteção',
    headline: 'Polimento detalhado e vitrificação',
    summary:
      'Limpeza interna e externa, polimento detalhado e aplicação de vitrificador com proteção de 12 meses.',
    prices: [
      { label: 'Carro P', value: 1799 },
      { label: 'Carro G', value: 1999 },
    ],
    checklist: [
      { title: 'Limpeza', items: ['Limpeza interna', 'Limpeza externa'] },
      {
        title: 'Pintura',
        items: ['Polimento detalhado', 'Aplicação de vitrificador com proteção de 12 meses'],
      },
    ],
    how: [
      'A vitrificação aplica sobre a pintura polida um revestimento à base de sílica (SiO₂), de dureza muito maior que a de ceras e selantes. Ele forma uma camada protetora transparente que realça o brilho, dá efeito hidrofóbico (a água escorre em gotas) e protege contra sol, chuva ácida, fezes de pássaro e pequenas abrasões.',
      'Por isso o polimento vem antes: o vitrificador sela a pintura como ela estiver, então ela precisa estar corrigida. A proteção informada neste pacote é de 12 meses.',
    ],
    idealFor: 'Quem quer brilho e proteção durante um ano inteiro, com lavagens bem mais fáceis.',
  },
  {
    id: 'pacote-elite',
    group: 'pacotes',
    name: 'Pacote Elite',
    badge: 'Proteção de 5 anos',
    headline: 'Carro todo tratado: pintura, couro, motor e caixas de roda',
    summary:
      'Polimento detalhado, higienização interna com vitrificador para couro, limpeza e verniz no motor e caixas de roda, vitrificação de 5 anos e 1 lavagem de brinde após 10 dias.',
    prices: [{ label: 'Valor', value: 3500 }],
    checklist: [
      {
        title: 'Pintura',
        items: ['Polimento detalhado', 'Aplicação de vitrificador com duração de 5 anos'],
      },
      {
        title: 'Interior',
        items: ['Higienização interna', 'Aplicação de vitrificador para couro'],
      },
      {
        title: 'Motor e caixas de roda',
        items: [
          'Limpeza do motor e das caixas de roda',
          'Aplicação de verniz no motor e nas caixas de roda',
        ],
      },
      { title: 'Brinde', items: ['1 lavagem de brinde após 10 dias'] },
    ],
    how: [
      'É o pacote mais completo para pintura e interior. A pintura é polida e recebe vitrificador de longa duração. O couro é higienizado e recebe um vitrificador próprio, que ajuda a evitar ressecamento, manchas e desgaste. Motor e caixas de roda são limpos e protegidos com verniz.',
      'A lavagem de brinde após 10 dias serve para conferir o resultado depois do período de cura do vitrificador e orientar a manutenção.',
    ],
    idealFor:
      'Carros novos ou de alto valor, para quem quer a máxima proteção e um acabamento de showroom.',
  },
  {
    id: 'pacote-ppf',
    group: 'pacotes',
    name: 'Pacote PPF',
    badge: 'Mais vendido',
    headline: 'Película de proteção na frente do carro',
    summary:
      'Limpeza interna e externa, descontaminação, aplicação frontal de PPF (para-choque, para-lama, capô e farol), limpeza detalhada de caixas de roda, rodas e motor, verniz no motor e cristalização dos vidros.',
    prices: [
      { label: 'Carro P', value: 4999 },
      { label: 'Carro G', value: 5999 },
    ],
    checklist: [
      {
        title: 'PPF frontal',
        items: ['Para-choque', 'Para-lama', 'Capô', 'Farol'],
      },
      {
        title: 'Preparação e limpeza',
        items: [
          'Limpeza externa e interna',
          'Descontaminação do carro',
          'Limpeza detalhada de caixas de roda, rodas e motor',
        ],
      },
      {
        title: 'Acabamento',
        items: ['Verniz no motor e nas caixas de roda', 'Cristalização dos vidros'],
      },
    ],
    how: [
      'PPF (Paint Protection Film) é uma película transparente de poliuretano termoplástico, aplicada diretamente sobre a pintura. Ela absorve o impacto de pedrinhas, insetos e riscos leves que normalmente lascariam ou marcariam o verniz. Algumas películas têm efeito autorregenerante: riscos leves somem com o calor.',
      'A frente do carro é a região que mais sofre em estrada, por isso este pacote protege para-choque, para-lama, capô e farol. Antes da película, a pintura é limpa e descontaminada, para que nada fique preso embaixo dela.',
    ],
    idealFor:
      'Quem roda muito em estrada e quer proteger a pintura original contra lascas e riscos.',
  },

  /* ------------------------------------------------------------------ AVULSOS */
  {
    id: 'restauracao-farois',
    group: 'avulsos',
    name: 'Restauração de faróis',
    headline: 'Faróis amarelados voltam a ficar transparentes',
    summary:
      'Remoção do amarelado e da opacidade das lentes, com lixamento, polimento e proteção final.',
    priceNote: 'Valor sob consulta — chame no WhatsApp com o modelo do carro.',
    checklist: [
      {
        title: 'Etapas',
        items: [
          'Avaliação da lente',
          'Lixamento progressivo',
          'Polimento',
          'Proteção final contra o sol',
        ],
      },
    ],
    how: [
      'Com o tempo, o sol (raios UV) e o calor oxidam a camada protetora da lente de policarbonato, que amarela e fica opaca. Isso piora a aparência e reduz a iluminação à noite.',
      'A restauração remove essa camada oxidada com lixas de granulação progressiva e polimento, devolvendo a transparência, e termina com uma proteção para que o amarelado demore a voltar.',
    ],
    idealFor: 'Faróis amarelados, foscos ou com iluminação fraca à noite.',
  },
];

/* --------------------------------------------------------------------------
 * Glossary / FAQ — explains the technical words used above. Rendered on the
 * page (visible text) and exposed as FAQPage JSON-LD. Keep the answers
 * identical in both places: Google requires FAQ markup to match visible text.
 * ------------------------------------------------------------------------ */
export const glossary: readonly { q: string; a: string }[] = [
  {
    q: 'O que é descontaminação de pintura?',
    a: 'É a remoção das impurezas que ficam incrustadas no verniz e que a lavagem comum não tira: partículas de ferro do pó de freio, piche, seiva e resíduos industriais. Usa-se descontaminante ferroso, removedor de piche e, quando necessário, argila. Depois dela a pintura fica lisa ao toque e pronta para polimento, cera ou vitrificação.',
  },
  {
    q: 'Qual a diferença entre cera, selante e vitrificação?',
    a: 'Todos protegem a pintura, mas duram tempos diferentes. A cera (de carnaúba ou líquida) dá brilho e dura algumas semanas. O selante é sintético e dura alguns meses. A vitrificação cria um revestimento à base de sílica, mais duro, que protege por um ano ou mais, repele água e facilita a lavagem.',
  },
  {
    q: 'O que é polimento técnico (detalhado)?',
    a: 'É a correção da pintura com politriz e compostos abrasivos de granulação fina, que removem uma camada microscópica de verniz para eliminar riscos leves, marcas de lavagem e opacidade. É feito antes da vitrificação ou do selante, porque a proteção deve ser aplicada em pintura já corrigida.',
  },
  {
    q: 'O que é PPF?',
    a: 'PPF (Paint Protection Film) é uma película transparente de poliuretano aplicada sobre a pintura para protegê-la de lascas, riscos leves e insetos. Algumas películas têm efeito autorregenerante. É muito usada na frente do carro, que sofre mais impacto em estrada.',
  },
  {
    q: 'O que é cristalização dos vidros?',
    a: 'É a aplicação de um tratamento nos vidros que faz a água escorrer em gotas, melhorando a visibilidade na chuva, e que facilita a limpeza. Antes dele, o vidro é limpo para remover manchas e resíduos.',
  },
  {
    q: 'Para que serve o verniz de proteção no motor e nas caixas de roda?',
    a: 'Depois da limpeza, o verniz deixa plásticos e borrachas do cofre do motor e das caixas de roda com aspecto renovado e uma camada que ajuda a repelir poeira e sujeira.',
  },
  {
    q: 'Como funciona o tratamento de chassi?',
    a: 'A parte de baixo do carro é limpa, a sujeira e os primeiros sinais de oxidação são tratados e, em seguida, aplica-se uma proteção, que ajuda a conservar a estrutura em quem roda em chuva e estrada molhada.',
  },
  {
    q: 'Quais produtos a ANG usa?',
    a: 'Trabalhamos com produtos profissionais de estética automotiva da linha Vonixx e Vintex (como V-Floc, Sintra, Izer, Strike, Blend, Restaurax e Hybrid Wax), marca brasileira bastante usada por detalhistas e bem avaliada pelos usuários.',
  },
  {
    q: 'Como peço um orçamento?',
    a: 'Pelo botão de WhatsApp de cada serviço. A mensagem já vai com o nome do serviço; basta informar o modelo e o ano do carro. Os valores do catálogo variam entre carros P (compactos) e G (grandes/SUV) e podem mudar conforme o estado do carro.',
  },
];

/* ---- helpers ---- */

export const brl = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 });

export const serviceWhatsappMessage = (name: string) =>
  `✨ Olá! Vim pelo site da *ANG Estética Automotiva*.\n\n⚙️ *Serviço de interesse:* ${name}\n➡️ *Modelo e ano do carro:* \n\nGostaria de saber valores e prazo. Obrigado! ✅`;

export const productBrand = {
  name: 'Vonixx',
  /** Products visible in the photo sent by the client. */
  products: [
    'V-Floc (shampoo concentrado)',
    'Sintra Fast (limpador bactericida)',
    'Higicouro (limpador de couro)',
    'Izer (descontaminante ferroso)',
    'Strike (removedor de piche e cola)',
    'Blend (cera cerâmica e carnaúba)',
    'Hybrid Wax (cera de carnaúba)',
    'Rejuvex (revitalizador de plásticos externos)',
    'Restaurax (revitalizador de plásticos)',
  ],
} as const;

/* ---- funilaria e martelinho de ouro: sem tabela de valores, só avaliação presencial ---- */

export type BodyworkService = {
  id: 'funilaria' | 'martelinho';
  name: string;
  summary: string;
  signs: string[];
  does: string[];
};

// TODO: confirm with client: exact scope of the bodywork (painting included or not).
export const bodywork: readonly BodyworkService[] = [
  {
    id: 'funilaria',
    name: 'Funilaria',
    summary:
      'Reparo de lataria para devolver a forma e o acabamento da peça depois de uma batida ou de um amassado maior.',
    signs: [
      'Amassado profundo ou que pegou o vinco da peça',
      'Lataria torta depois de uma batida',
      'Pintura trincada ou descascando na região do dano',
    ],
    does: [
      'Desamassamento e alinhamento da lataria',
      'Correção de vincos e linhas da peça',
      'Acabamento para receber o retoque',
    ],
  },
  {
    id: 'martelinho',
    name: 'Martelinho de ouro',
    summary:
      'Técnica que tira amassados pelo lado de dentro da peça, sem lixar e sem repintar, quando a pintura continua inteira.',
    signs: [
      'Amassado de granizo',
      'Batida de porta ou de carrinho de mercado',
      'Amassado pequeno e sem risco na pintura',
    ],
    does: [
      'Remoção do amassado sem repintura',
      'Mantém a pintura original do carro',
      'Serviço mais rápido que a funilaria tradicional',
    ],
  },
];

export const bodyworkWhatsappMessage = (name: string) =>
  `✨ Olá! Vim pelo site da *ANG Estética Automotiva*.\n\n⚙️ *Serviço de interesse:* ${name}\n➡️ *Modelo e ano do carro:* \n\nGostaria de marcar uma avaliação presencial. Obrigado! ✅`;
