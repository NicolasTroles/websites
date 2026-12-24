/** Page copy. Facts come from the client's current site and its policies. */

export type CardName = 'star' | 'justice' | 'hermit' | 'moon' | 'world';

// The order matches the cards drawn by lib/readingScene.ts. Pairing each
// consultation with an arcanum is a design choice, not the client's.
// TODO: confirm the four pairings with the client.
export const consultations: {
  id: string;
  title: string;
  card: CardName;
  cardAlt: string;
  lead: string;
  text: string;
}[] = [
  {
    id: 'objetiva',
    title: 'Objetiva',
    card: 'justice',
    cardAlt: 'Carta A Justiça: uma espada e uma balança sob um arco',
    lead: 'Para questões pontuais da vida.',
    text: 'Você traz uma situação e a leitura mostra as tendências, um direcionamento, o conselho e o resultado.',
  },
  {
    id: 'raio-x',
    title: 'Raio-X',
    card: 'hermit',
    cardAlt: 'Carta O Eremita: uma lanterna acesa acima das montanhas',
    lead: 'Para entender a fundo uma área da vida ou uma situação complexa.',
    text: 'Uma leitura detalhada, que olha a mesma questão por vários lados, com conselho e resultado.',
  },
  {
    id: 'planejamento-mensal',
    title: 'Planejamento Mensal',
    card: 'moon',
    cardAlt: 'Carta A Lua: uma lua crescente sobre duas torres e um caminho',
    lead: 'Para se organizar antes de o mês acontecer.',
    text: 'Mostra os principais acontecimentos do seu mês e uma visão geral das áreas da vida, para você se planejar e aproveitar melhor o período.',
  },
  {
    id: 'mapa-da-vida',
    title: 'Mapa da Vida',
    card: 'world',
    cardAlt: 'Carta O Mundo: uma coroa de folhas em volta de uma rosa dos ventos',
    lead: 'Para ver o conjunto.',
    text: 'Uma análise ampla de relacionamentos, trabalho, dinheiro, família, amigos e espiritualidade, com conselho e resultado, para você se preparar para cada fase.',
  },
];

export const steps = [
  {
    title: 'Mande uma mensagem',
    text: 'Tire suas dúvidas pelo WhatsApp. Se não souber qual consulta escolher, eu ajudo.',
  },
  {
    title: 'Faça o pagamento',
    text: 'O link é enviado na conversa, com as formas de pagamento disponíveis.',
  },
  {
    title: 'Preencha o formulário',
    text: 'É nele que você conta o contexto e escreve suas perguntas. O prazo começa a contar quando ele chega completo.',
  },
  {
    title: 'Receba a leitura',
    text: 'Em até 3 dias úteis, a foto do jogo e os áudios com a interpretação chegam no seu WhatsApp.',
  },
];

export const faq = [
  {
    question: 'Preciso estar disponível na hora da consulta?',
    answer:
      'Não. A leitura é feita sem você precisar estar online. A foto e os áudios chegam no WhatsApp e você ouve quando quiser.',
  },
  {
    question: 'Posso mudar a pergunta depois de enviar o formulário?',
    answer:
      'Pode, em até 2 horas após o envio, desde que a nova pergunta caiba na consulta que você contratou.',
  },
  {
    question: 'E se eu ficar com dúvida sobre a interpretação?',
    answer:
      'Você tem até 1 dia após a entrega para mandar dúvidas sobre o que foi dito na leitura. Novas perguntas entram em outra consulta.',
  },
  {
    question: 'O tarot prevê o futuro?',
    answer:
      'O tarot mostra possibilidades, tendências e potenciais. Ele não garante acontecimentos, porque as circunstâncias e as suas escolhas mudam com o tempo.',
  },
  {
    question: 'Que assuntos não são atendidos?',
    answer:
      'Saúde, gravidez, morte, contato com pessoas falecidas e crimes, entre outros temas que pedem um profissional habilitado. A lista completa está na Política de Uso.',
  },
  {
    question: 'Quem pode contratar?',
    answer:
      'Pessoas com 18 anos ou mais, no Brasil ou em outros países. As consultas são feitas em português.',
  },
];
