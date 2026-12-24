/** The walk down the street: one step of a purchase per stretch. */
// TODO: confirm with client that these steps match how he works.
export const steps = [
  {
    title: 'Primeiro, a conversa',
    text: 'Você me conta o que procura, em qual bairro e quanto quer gastar. Se for financiar, já começamos pela análise de crédito.',
  },
  {
    title: 'Depois, as visitas',
    text: 'Separo os imóveis que combinam com o seu pedido e vou com você conhecer cada um.',
  },
  {
    title: 'Proposta e papelada',
    text: 'Negocio o valor, acompanho a documentação e mostro quanto reservar para taxas e registro.',
  },
  {
    title: 'Chaves na mão',
    text: 'Contrato assinado, porta aberta. Se aparecer alguma dúvida depois da mudança, é só me chamar.',
  },
] as const;

export const deals = [
  {
    id: 'comprar',
    title: 'Quer comprar?',
    text: 'Procuro o imóvel com você, da escolha do bairro à assinatura do contrato. Antes de fechar, você sabe o preço, as condições do financiamento e o custo da documentação.',
    points: [
      'Busca por bairro e faixa de preço',
      'Visitas acompanhadas',
      'Orientação para o financiamento',
    ],
    cta: 'Quero comprar',
    message: 'Olá, Maldonado! Quero comprar um imóvel.\n\nBairro ou cidade: \nFaixa de preço: ',
  },
  {
    id: 'vender',
    title: 'Quer vender?',
    text: 'Avalio o seu imóvel para chegar a um preço justo, faço a divulgação e cuido da negociação com os interessados até a venda ser concluída.',
    points: [
      'Avaliação feita por perito avaliador',
      'Divulgação do imóvel',
      'Negociação com os compradores',
    ],
    cta: 'Quero vender',
    message: 'Olá, Maldonado! Quero vender um imóvel.\n\nTipo de imóvel: \nBairro ou cidade: ',
  },
] as const;

/**
 * Listings published on Instagram @maldonadocorretor. Photos cropped from the
 * same posts.
 */
// TODO: confirm with client which ones are still available, and the prices.
export const listings = [
  {
    ref: '10227',
    title: 'Apartamento garden',
    district: 'Parque da Fonte',
    city: 'São José dos Pinhais',
    price: 350000,
    bedrooms: 2,
    parking: 1,
    details:
      'Garden privativo e varanda com churrasqueira. Condomínio com academia, quadra e portaria 24 horas.',
    photoAlt: 'Entrada do condomínio Plaza Royal, com muro de tijolos e prédios ao fundo',
    post: 'https://www.instagram.com/maldonadocorretor/p/DhLTP7KG2UL/',
  },
  {
    ref: '10226',
    title: 'Apartamento nunca habitado',
    district: 'Santa Cândida',
    city: 'Curitiba',
    price: 260000,
    bedrooms: 2,
    parking: 1,
    details:
      'Sala para dois ambientes. Condomínio com espaço gourmet, quadra, playground e portaria 24 horas.',
    photoAlt: 'Portaria do Residencial Chievo, com jardim na entrada',
    post: 'https://www.instagram.com/maldonadocorretor/p/DhA3MS6G9-n/',
  },
  {
    ref: '10225',
    title: 'Apartamento térreo reformado',
    district: 'CIC',
    city: 'Curitiba',
    price: 228000,
    bedrooms: 2,
    parking: 0,
    details: 'Peças amplas, sala para dois ambientes, cozinha e lavanderia.',
    photoAlt: 'Prédio baixo de paredes claras visto da rua, com portão de grade',
    post: 'https://www.instagram.com/maldonadocorretor/p/DfXhrE8Gxbu/',
  },
  {
    ref: '1022',
    title: 'Apartamento semimobiliado',
    district: 'Afonso Pena',
    city: 'São José dos Pinhais',
    price: 260000,
    oldPrice: 280000,
    bedrooms: 2,
    parking: 1,
    details: 'Primeiro andar, de frente para a rua, com sol e ventilação. Vaga coberta.',
    photoAlt: 'Prédio de três andares com sacadas, atrás de uma grade branca',
    post: 'https://www.instagram.com/maldonadocorretor/p/DbbUGLyFVMV/',
  },
] as const;

/** Client testimonials already published on the client's current site. */
export const testimonials = [
  {
    name: 'Fernanda Santos',
    text: 'Sem dúvidas um profissional incrível, não mediu esforços para encontrar o imóvel certo para mim!! E sem contar que é uma pessoa de coração gigante, sou grata por ter insistido em me mostrar que o sonho da casa própria poderia sim se tornar realidade!!',
  },
  {
    name: 'Francine Fábrega',
    text: 'Trabalho do Maldonado foi fundamental para a conquista do meu imóvel. Trabalho impecável! Recomendo.',
  },
  {
    name: 'Luana Castro',
    text: 'Me ajudou bastante na compra do meu apartamento (...) melhor corretor de são José',
  },
] as const;

export const faqs = [
  {
    q: 'Como escolher um corretor?',
    a: 'Peça o número do CRECI e confira o registro no site do conselho. Procure também avaliações de quem já comprou ou vendeu com ele. O meu registro é CRECI-PR F52097.',
  },
  {
    q: 'Como funciona o processo de compra?',
    a: 'Começa pela busca do imóvel, passa pela negociação do valor e termina na assinatura do contrato. Acompanho você em todas essas fases.',
  },
  {
    q: 'Quanto preciso ter além do valor financiado?',
    a: 'Reserve dinheiro para a entrada e para a documentação, que inclui taxas e registro. O valor exato depende do imóvel e da negociação, então só dá para calcular depois da escolha.',
  },
  {
    q: 'Quando devo pedir a análise de crédito?',
    a: 'Antes de visitar os imóveis, se você pretende financiar. Com a análise feita, você já procura dentro do valor que consegue pagar.',
  },
  {
    q: 'Como posso vender meu imóvel?',
    a: 'Me chame no WhatsApp e conte onde fica o imóvel. Faço a avaliação, ajudo a definir o preço, divulgo e converso com os interessados.',
  },
] as const;

export const formatPrice = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
