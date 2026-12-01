/**
 * Page content for the Donizete site. Visible text is pt-BR.
 *
 * TODO: confirm with client — the symptoms, the four steps of the service and
 * the FAQ answers are generic, standard-industry wording. They make no promise
 * about price, deadline, warranty or brands; those are left to the WhatsApp
 * conversation until Donizete confirms what he actually offers.
 */

export type ApplianceId = 'geladeira' | 'freezer' | 'lavadora' | 'secadora' | 'microondas';

export const services: ReadonlyArray<{
  id: ApplianceId;
  title: string;
  text: string;
  points: readonly string[];
}> = [
  {
    id: 'geladeira',
    title: 'Geladeira',
    text: 'Geladeira que não gela direito, forma gelo demais, pinga água ou faz barulho esquisito. A gente descobre a causa e conserta.',
    points: [
      'Não gela ou gela pouco',
      'Vazamento de água',
      'Gelo em excesso',
      'Barulho e vibração',
    ],
  },
  {
    id: 'freezer',
    title: 'Freezer',
    text: 'Freezer horizontal ou vertical que não congela, desliga sozinho ou não para de funcionar.',
    points: ['Não congela', 'Compressor não liga', 'Gelo acumulado', 'Borracha de vedação'],
  },
  {
    id: 'lavadora',
    title: 'Máquina de lavar',
    text: 'Máquina que não enche, não drena, não centrifuga, não liga ou balança demais durante a lavagem.',
    points: ['Não enche ou não drena', 'Não centrifuga', 'Não liga', 'Barulho e vibração'],
  },
  {
    id: 'secadora',
    title: 'Secadora de roupa',
    text: 'Secadora que não aquece, deixa a roupa úmida, não gira ou desliga no meio do ciclo.',
    points: ['Não seca', 'Não aquece', 'Não gira', 'Desliga sozinha'],
  },
  {
    id: 'microondas',
    title: 'Micro-ondas',
    text: 'Micro-ondas que não esquenta, faz faísca, não gira o prato ou tem o painel sem resposta.',
    points: ['Não esquenta', 'Faísca', 'Prato não gira', 'Painel não responde'],
  },
];

/** Names of the appliances, in the order printed on the client's sign. */
export const applianceNames = services.map((s) => s.title);

/**
 * The service as a refrigeration cycle: the circuit starts stalled and hot
 * (the defect) and ends running and cold (fixed). `temp` feeds the readout.
 */
export const steps = [
  {
    kicker: 'Passo 01',
    title: 'Você chama',
    text: 'Manda uma mensagem no WhatsApp contando o aparelho, a marca e o que está acontecendo. Foto ou vídeo do defeito adianta a conversa.',
    part: 'Compressor',
  },
  {
    kicker: 'Passo 02',
    title: 'Diagnóstico',
    text: 'O técnico avalia o aparelho e testa os componentes para achar a causa real do defeito, antes de falar em trocar qualquer peça.',
    part: 'Condensador',
  },
  {
    kicker: 'Passo 03',
    title: 'Orçamento claro',
    text: 'Você fica sabendo o que tem de errado e quanto custa resolver. O conserto só segue se você aprovar.',
    part: 'Válvula de expansão',
  },
  {
    kicker: 'Passo 04',
    title: 'Conserto e teste',
    text: 'Com o seu aval, o conserto é feito e o aparelho é testado funcionando antes de a gente encerrar o atendimento.',
    part: 'Evaporador',
  },
] as const;

export const faqs: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'Quais aparelhos o Donizete conserta?',
    a: 'Geladeira, freezer, máquina de lavar, secadora de roupa e micro-ondas — aparelhos de refrigeração e máquinas de uso residencial.',
  },
  {
    q: 'Como peço um orçamento?',
    a: 'Pelo WhatsApp (41) 99582-2342. Conte qual é o aparelho, a marca e o modelo, e o que está acontecendo. Se puder, mande uma foto ou um vídeo do defeito e da etiqueta do aparelho.',
  },
  {
    q: 'O Donizete atende no meu bairro?',
    a: 'O atendimento é na região de Curitiba. Para confirmar se ele atende o seu bairro, mande o nome da cidade e do bairro no WhatsApp.',
  },
  {
    q: 'Vale mais a pena consertar ou comprar um aparelho novo?',
    a: 'Depende da idade do aparelho, do defeito e do custo da peça. Por isso o primeiro passo é o diagnóstico: com a causa e o valor em mãos, a decisão é sua.',
  },
  {
    q: 'O que fazer com o aparelho enquanto espero o técnico?',
    a: 'Se houver cheiro de queimado, faísca ou choque, desligue da tomada e não use mais. Na geladeira e no freezer, evite abrir a porta para conservar o frio dentro por mais tempo.',
  },
];
