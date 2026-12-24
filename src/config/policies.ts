/**
 * Policy texts, taken verbatim from the client's current site (last updated by
 * the client on 2026-10-06). A string is a paragraph, an array is a list.
 * These are contract terms: change them only when the client asks.
 */
export type PolicyBlock = string | string[];
export type PolicyText = {
  intro: string[];
  sections: { title: string; blocks: PolicyBlock[] }[];
};

export const policyTexts: Record<'use' | 'refund' | 'privacy', PolicyText> = {
  use: {
    intro: [
      'Ao contratar uma consulta de tarot realizada por Símbolos que Guiam, Nathalia Ferreira, Cartomante, a pessoa consulente declara ter lido e compreendido estes Termos, bem como as demais políticas disponibilizadas no site, comprometendo-se a observá-los durante a contratação e a realização do serviço.',
    ],
    sections: [
      {
        title: 'Sobre o serviço',
        blocks: [
          'As consultas oferecidas pela Símbolos que Guiam são serviços de cartomancia realizados individualmente, de forma online e personalizada, a partir das informações fornecidas pela pessoa consulente.',
          'As consultas utilizam o tarot como ferramenta de interpretação simbólica, reflexão e orientação diante das questões apresentadas pela pessoa consulente.',
          'O tarot não oferece garantias sobre acontecimentos futuros. As interpretações apresentadas representam possibilidades, tendências e potenciais identificados a partir da consulta, considerando que circunstâncias, escolhas e comportamentos podem se modificar ao longo do tempo.',
          'A consulta não substitui acompanhamento, orientação, tratamento ou avaliação realizada por profissionais habilitados em áreas como medicina, psicologia, psiquiatria, direito, contabilidade, finanças ou quaisquer outras áreas especializadas.',
        ],
      },
      {
        title: 'Consultas oferecidas',
        blocks: [
          'Atualmente, são oferecidas as seguintes modalidades:',
          'Consulta Objetiva: destinada a questões pontuais, com foco na situação apresentada, suas possíveis tendências, direcionamentos e aconselhamento.',
          'Consulta Raio-X: destinada a situações mais complexas ou à análise aprofundada de determinados aspectos da vida da pessoa consulente.',
          'Consulta Planejamento Mensal: destinada à análise das principais tendências e acontecimentos de um período mensal, permitindo uma visão geral das diferentes áreas da vida e auxiliando no planejamento.',
          'Consulta Mapa da Vida: destinada a uma análise mais ampla dos principais aspectos da vida da pessoa consulente, proporcionando uma visão geral do período analisado, seus possíveis movimentos, direcionamentos e aconselhamentos.',
          'Temas: Relacionamentos amorosos, profissional, financeiro, família, amigos, espiritualidade.',
          'A pessoa interessada poderá receber orientação sobre a modalidade mais adequada à situação que deseja consultar antes da contratação.',
        ],
      },
      {
        title: 'Público atendido',
        blocks: [
          'As consultas são destinadas exclusivamente a pessoas com 18 anos ou mais.',
          'A contratação do serviço implica a declaração de que a pessoa consulente possui a idade mínima necessária para contratar o serviço.',
          'As consultas são realizadas em português e podem ser contratadas por pessoas residentes no Brasil ou em outros países.',
        ],
      },
      {
        title: 'Como funciona a contratação',
        blocks: [
          'O atendimento é realizado de forma online.',
          'Antes da contratação, a pessoa interessada pode entrar em contato pelo WhatsApp para esclarecer dúvidas sobre o funcionamento das consultas e, quando necessário, receber orientação sobre a modalidade mais adequada à sua situação.',
          'A contratação é realizada mediante pagamento do serviço escolhido por meio da plataforma de pagamento disponibilizada pela Símbolos que Guiam.',
          'Após a confirmação do pagamento, a pessoa consulente deverá preencher o formulário enviado para fornecer as informações necessárias à realização da consulta.',
          'O preenchimento do formulário é obrigatório para a realização da consulta e constitui parte necessária do processo de contratação.',
        ],
      },
      {
        title: 'Formulário e informações fornecidas pela pessoa consulente',
        blocks: [
          'O formulário tem como finalidade reunir as informações necessárias para que a consulta possa ser realizada de maneira individualizada.',
          'As informações solicitadas podem incluir dados de identificação e contato, data de nascimento, informações sobre a pessoa consulente, contexto relacionado à consulta e as perguntas que deseja realizar.',
          'A pessoa consulente é responsável pela veracidade, clareza e suficiência das informações fornecidas.',
          'No campo destinado ao relato ou contexto da situação, recomenda-se compartilhar apenas as informações relevantes para a realização da consulta, evitando o fornecimento de dados pessoais desnecessários, especialmente informações de terceiros.',
          'Caso as informações fornecidas sejam insuficientes para a realização adequada da consulta, a pessoa consulente poderá ser contatada para esclarecimentos ou complementação.',
          'Nessa situação, o andamento da consulta poderá ficar condicionado ao recebimento das informações necessárias.',
        ],
      },
      {
        title: 'Alteração da pergunta',
        blocks: [
          'Após o envio do formulário, a pessoa consulente poderá solicitar uma alteração da pergunta apresentada, desde que o pedido seja realizado em até 2 horas após o envio do formulário.',
          'Após esse período, não será garantida a possibilidade de alteração da pergunta ou do tema inicialmente informado.',
          'A alteração solicitada deverá permanecer dentro da modalidade de consulta contratada.',
        ],
      },
      {
        title: 'Prazo para realização e entrega',
        blocks: [
          'O prazo para realização e entrega da consulta é de até 3 dias úteis, contados a partir do preenchimento e envio completo do formulário.',
          'O prazo de 3 dias úteis é o prazo máximo de entrega e não significa que a consulta será realizada somente no terceiro dia útil.',
          'A consulta poderá ser realizada e entregue antes desse prazo, de acordo com a disponibilidade da agenda da cartomante.',
          'O prazo de entrega somente começa a ser contado quando o formulário tiver sido devidamente preenchido e enviado com as informações necessárias para a realização da consulta.',
          'Caso seja necessário solicitar informações adicionais à pessoa consulente para possibilitar a realização da consulta, o andamento poderá aguardar o recebimento dessas informações.',
        ],
      },
      {
        title: 'Forma de entrega',
        blocks: [
          'A consulta será entregue pelo WhatsApp, por meio de fotografia do jogo realizado e arquivos de áudio contendo a interpretação.',
          'A pessoa consulente não precisa estar disponível no momento da realização ou do envio da consulta. Após o recebimento, poderá ouvir os áudios e consultar o material no momento que considerar mais adequado.',
        ],
      },
      {
        title: 'Dúvidas após a consulta',
        blocks: [
          'Após o recebimento da consulta, a pessoa consulente poderá enviar dúvidas relacionadas à interpretação apresentada pelo período de até 1 dia após a entrega.',
          'Esse período destina-se exclusivamente ao esclarecimento de dúvidas relacionadas ao conteúdo da consulta realizada.',
          'Não está incluído no serviço um acompanhamento contínuo após a consulta, novas análises da mesma situação ou consultas adicionais não contratadas.',
        ],
      },
      {
        title: 'Assuntos que não são atendidos',
        blocks: [
          'Para preservar os limites de atuação da cartomancia e a segurança das pessoas envolvidas, não são realizadas consultas destinadas a:',
          [
            'diagnóstico, prognóstico ou orientação médica;',
            'questões relacionadas à saúde, incluindo doenças, tratamentos, sintomas, exames ou evolução de condições de saúde;',
            'gravidez ou possibilidade de gravidez;',
            'previsão ou investigação de morte;',
            'comunicação ou consultas relacionadas a pessoas falecidas;',
            'crimes, práticas ilícitas ou formas de evitar consequências legais;',
            'decisões que envolvam diretamente a vida ou a morte de uma pessoa;',
            'consultas destinadas a investigar ou reproduzir o conteúdo de uma consulta realizada por outra cartomante ou profissional;',
            'situações que, pela sua natureza, exijam atuação ou avaliação de profissional habilitado em área específica.',
          ],
          'A Símbolos que Guiam poderá não realizar uma consulta quando a situação apresentada estiver fora do escopo dos serviços oferecidos.',
          'Quando uma questão exigir conhecimento técnico ou atuação profissional específica, a pessoa consulente será orientada a buscar o profissional habilitado correspondente.',
        ],
      },
      {
        title: 'Questões envolvendo terceiros',
        blocks: [
          'As consultas podem abordar situações que envolvam outras pessoas quando houver relação direta com a vida, as escolhas ou as circunstâncias da pessoa consulente.',
          'A consulta não deve ser utilizada como forma de obtenção ou investigação de dados pessoais privados de terceiros.',
          'A pessoa consulente também é responsável por evitar o fornecimento de informações pessoais desnecessárias de terceiros no formulário.',
        ],
      },
      {
        title: 'Natureza da interpretação e responsabilidade pelas escolhas',
        blocks: [
          'A consulta de tarot apresenta interpretações, possibilidades, tendências e direcionamentos a partir da situação apresentada no momento da leitura.',
          'As interpretações não constituem promessa ou garantia de que determinado acontecimento ocorrerá.',
          'A pessoa consulente permanece responsável por suas decisões, escolhas e atitudes após a consulta.',
          'As informações apresentadas durante a consulta não devem ser utilizadas como único fundamento para decisões que possam produzir consequências relevantes nas áreas médica, psicológica, jurídica, financeira, profissional ou em qualquer outra área que exija avaliação especializada.',
        ],
      },
      {
        title: 'Uso pessoal do conteúdo da consulta',
        blocks: [
          'A consulta é realizada de forma individual e seu conteúdo é destinado ao uso pessoal da pessoa consulente.',
          'É permitido à pessoa consulente conversar sobre sua experiência com a consulta e compartilhar suas impressões pessoais.',
          'Entretanto, não é autorizada, sem prévia autorização expressa da cartomante, a reprodução, distribuição ou publicação do material da consulta, integral ou parcialmente, incluindo:',
          [
            'áudios;',
            'fotografias do jogo;',
            'capturas de tela;',
            'transcrições;',
            'reproduções ou cópias do conteúdo;',
            'adaptações do conteúdo para publicação.',
          ],
          'A publicação ou disponibilização desse material em redes sociais, sites, blogs, fóruns, grupos públicos, plataformas de vídeo ou outros meios de divulgação também depende de autorização prévia e expressa.',
          'Não é permitida a utilização comercial, venda, reprodução como material próprio ou qualquer outra forma de exploração do conteúdo da consulta sem autorização.',
          'A pessoa consulente poderá solicitar autorização para compartilhar determinado conteúdo ou material, que será analisada individualmente.',
        ],
      },
      {
        title: 'Conduta durante o atendimento',
        blocks: [
          'A comunicação entre a cartomante e a pessoa consulente deve ocorrer de maneira respeitosa.',
          'Não serão tolerados comportamentos como:',
          [
            'ameaças;',
            'agressões;',
            'ofensas ou insultos;',
            'assédio;',
            'perseguição ou insistência após solicitação de encerramento do contato;',
            'envio de conteúdo inadequado ou ofensivo;',
            'qualquer comportamento que comprometa a segurança ou o respeito durante o atendimento.',
          ],
          'Em situações dessa natureza, a prestação do serviço poderá ser encerrada.',
          'As consequências financeiras decorrentes do encerramento do atendimento por violação destas regras serão tratadas de acordo com a Política de Cancelamento e Reembolso e a legislação aplicável.',
        ],
      },
      {
        title: 'Comunicação pelo WhatsApp',
        blocks: [
          'O WhatsApp é utilizado para comunicações relacionadas à contratação, realização, entrega e esclarecimento de dúvidas sobre a consulta.',
          'A pessoa consulente deverá utilizar esse canal para assuntos relacionados ao serviço contratado, evitando o envio de mensagens que não tenham relação com a consulta.',
          'O atendimento não pressupõe disponibilidade imediata ou atendimento em tempo real. As mensagens serão respondidas conforme a disponibilidade da cartomante e dentro dos prazos aplicáveis a cada situação.',
        ],
      },
      {
        title: 'Pagamento',
        blocks: [
          'Os pagamentos são realizados por meio da plataforma de pagamento disponibilizada pela Símbolos que Guiam.',
          'São disponibilizadas as modalidades de pagamento informadas no momento da contratação.',
          'O pagamento parcelado poderá estar sujeito aos encargos informados pela plataforma no momento da compra.',
          'Eventuais taxas adicionais apresentadas antes da conclusão da compra deverão ser consideradas pela pessoa consulente no valor final da contratação.',
          'A contratação da consulta será considerada confirmada após a confirmação do pagamento.',
        ],
      },
      {
        title: 'Promoções e condições especiais',
        blocks: [
          'Eventuais descontos, promoções ou condições especiais divulgados pela Símbolos que Guiam estarão sujeitos às condições apresentadas no momento da oferta.',
          'Salvo indicação expressa em contrário, as regras de prestação de serviço, cancelamento e reembolso aplicam-se também às consultas adquiridas em condições promocionais.',
        ],
      },
      {
        title: 'Cancelamento e reembolso',
        blocks: [
          'As regras específicas relacionadas a cancelamento, reembolso e demais situações relacionadas ao encerramento da contratação estão descritas na Política de Cancelamento e Reembolso, que integra estes Termos.',
          'Nenhuma disposição destes Termos tem a finalidade de afastar direitos que sejam assegurados obrigatoriamente pela legislação aplicável.',
        ],
      },
      {
        title: 'Privacidade e tratamento de dados pessoais',
        blocks: [
          'As informações fornecidas pela pessoa consulente durante a contratação e realização da consulta serão tratadas de acordo com a Política de Privacidade da Símbolos que Guiam.',
          'A Política de Privacidade apresenta informações sobre os dados coletados, as finalidades do tratamento, os meios utilizados para armazenamento e as condições aplicáveis ao tratamento dessas informações.',
        ],
      },
      {
        title: 'Atualizações destes Termos',
        blocks: [
          'Estes Termos de Uso e Política de Prestação de Serviços poderão ser atualizados sempre que necessário para refletir alterações nos serviços, no funcionamento do negócio ou na legislação aplicável.',
          'A versão vigente estará disponível no site.',
          'Para contratações já realizadas, serão observadas as condições aplicáveis no momento da contratação, ressalvadas as alterações que decorram de obrigação legal.',
        ],
      },
    ],
  },
  refund: {
    intro: [
      'Cada consulta é preparada de forma individual, a partir das informações e perguntas fornecidas pela consulente. Por isso, esta política estabelece de forma clara como funcionam os cancelamentos, os reembolsos e as situações em que a consulta não puder ser realizada conforme o previsto.',
      'O objetivo é deixar transparentes as condições da contratação e o que acontece em diferentes situações, tanto para garantir uma experiência mais segura para a consulente quanto para organizar a prestação do serviço.',
      'Esta política complementa os Termos de Uso e Política de Prestação de Serviços e deve ser lida antes da contratação.',
    ],
    sections: [
      {
        title: 'Atraso na entrega',
        blocks: [
          'O prazo máximo para entrega da consulta é de 3 (três) dias úteis, contados a partir do recebimento do formulário devidamente preenchido e com todas as informações necessárias para a realização da consulta.',
          'Caso a consulta não seja entregue dentro do prazo informado por responsabilidade da prestadora, a consulente poderá solicitar o cancelamento da contratação e o reembolso integral do valor pago, sem prejuízo de outros direitos eventualmente assegurados pela legislação aplicável.',
          'O prazo de entrega poderá ficar suspenso enquanto forem necessárias informações ou esclarecimentos da consulente para a realização da consulta.',
        ],
      },
      {
        title: 'Cancelamento pela prestadora',
        blocks: [
          'Em situações excepcionais em que a consulta não possa ser realizada pela prestadora, a contratação poderá ser cancelada e o valor pago será integralmente reembolsado.',
          'Quando possível, a consulente será informada sobre o cancelamento e sobre o procedimento para restituição do valor.',
        ],
      },
      {
        title: 'Informações insuficientes ou ausência de resposta',
        blocks: [
          'O formulário é parte necessária da contratação e fornece as informações utilizadas na elaboração da consulta.',
          'Caso as informações enviadas sejam insuficientes para a realização do serviço, poderão ser solicitados esclarecimentos adicionais.',
          'Enquanto essas informações não forem fornecidas, o prazo de entrega permanecerá suspenso.',
          'A ausência de resposta da consulente não será considerada, por si só, como atraso na entrega da consulta.',
        ],
      },
      {
        title: 'Insatisfação com a interpretação',
        blocks: [
          'A consulta de tarot possui natureza interpretativa e personalizada. Por isso, a simples insatisfação com a resposta, a discordância em relação à interpretação, a expectativa de receber determinado resultado ou o recebimento de uma orientação diferente daquela esperada não caracteriza, por si só, falha na prestação do serviço.',
          'Isso decorre da própria natureza da consulta: o tarot apresenta possibilidades, tendências, potenciais e direcionamentos, e não uma promessa de determinado resultado.',
          'Esta disposição não impede a análise de situações em que exista efetivamente falha na prestação do serviço ou outro direito previsto na legislação aplicável.',
        ],
      },
      {
        title: 'Cancelamento por descumprimento das regras de atendimento',
        blocks: [
          'Em situações de agressividade, ameaças, assédio, ofensas, perseguição, envio de conteúdo inadequado ou outras condutas que comprometam a segurança e o respeito necessários ao atendimento, a prestação do serviço poderá ser encerrada, conforme previsto nos Termos de Uso.',
          'As consequências financeiras de eventual encerramento serão analisadas de acordo com as circunstâncias do caso, esta Política e a legislação aplicável.',
        ],
      },
      {
        title: 'Forma de reembolso',
        blocks: [
          'Quando houver direito ao reembolso, a restituição será realizada, sempre que possível, pelo mesmo meio de pagamento utilizado na contratação.',
          'No caso de pagamentos processados por plataformas de pagamento, o procedimento poderá depender dos mecanismos disponibilizados pela própria plataforma e pela instituição financeira responsável pela transação.',
          'Para reembolsos tratados segundo as regras desta Política, o processamento poderá ocorrer em até 7 (sete) dias úteis após a confirmação do direito ao reembolso.',
          'O prazo efetivo para que o valor esteja disponível poderá variar de acordo com o meio de pagamento, a instituição financeira e os procedimentos da plataforma de pagamento.',
          'Quando houver prazo ou procedimento específico determinado pela legislação aplicável, ele prevalecerá.',
        ],
      },
      {
        title: 'Promoções e descontos',
        blocks: [
          'Consultas adquiridas durante promoções, campanhas ou condições especiais estão sujeitas às mesmas regras de cancelamento e reembolso previstas nesta Política, salvo quando a própria oferta informar expressamente alguma condição específica.',
          'Eventual desconto promocional não elimina direitos assegurados pela legislação aplicável.',
        ],
      },
      {
        title: 'Como solicitar cancelamento ou reembolso',
        blocks: [
          'Para solicitar um cancelamento ou reembolso, a consulente deverá entrar em contato pelo canal de atendimento informado no site, identificando, sempre que possível:',
          [
            'nome utilizado na contratação;',
            'serviço adquirido;',
            'data da contratação;',
            'motivo da solicitação, quando desejar informar;',
            'comprovante ou informações que permitam localizar o pagamento, caso necessário.',
          ],
          'A solicitação será analisada de acordo com esta Política, os Termos de Uso e a legislação aplicável.',
        ],
      },
    ],
  },
  privacy: {
    intro: [
      'Para realizar uma consulta de tarot personalizada, algumas informações precisam ser fornecidas pela consulente. É importante que você saiba como essas informações são utilizadas, armazenadas e protegidas, bem como quais são os seus direitos em relação aos seus dados pessoais.',
      'Esta Política de Privacidade explica, de forma clara e transparente, quais informações podem ser coletadas durante a prestação do serviço, para quais finalidades são utilizadas, como são armazenadas e em quais situações podem ser compartilhadas.',
      'No Símbolos que Guiam, a privacidade e o cuidado com as informações compartilhadas pelas consulentes fazem parte da forma como o serviço é prestado. Por isso, as informações fornecidas para a realização da consulta são tratadas com responsabilidade e utilizadas apenas para as finalidades relacionadas à prestação do serviço, ao cumprimento de obrigações legais e ao exercício de direitos, conforme aplicável.',
      'O tratamento das informações é realizado de acordo com a legislação aplicável, especialmente a Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018).',
    ],
    sections: [
      {
        title: 'Quem é responsável pelos dados',
        blocks: [
          'Símbolos que Guiam, Nathalia Ferreira, Cartomante',
          'Para questões relacionadas ao tratamento de dados pessoais e ao exercício dos direitos previstos na LGPD, a consulente poderá entrar em contato por meio do canal indicado ao final desta Política.',
        ],
      },
      {
        title: 'Quais informações podem ser coletadas',
        blocks: [
          'Para a realização da consulta, podem ser solicitadas informações como:',
          [
            'nome;',
            'endereço de e-mail;',
            'número de telefone;',
            'data de nascimento;',
            'cidade;',
            'informações fornecidas pela própria consulente sobre si mesma;',
            'contexto relacionado à situação apresentada;',
            'pergunta(s) que deseja realizar;',
            'outras informações necessárias para compreender adequadamente a situação apresentada na consulta.',
          ],
          'Essas informações são fornecidas principalmente por meio do formulário preenchido após a contratação do serviço.',
          'A consulente é responsável pela veracidade e adequação das informações fornecidas e deve compartilhar apenas aquilo que for relevante e necessário para a realização da consulta.',
          'Não é necessário fornecer dados pessoais de terceiros para a realização da consulta. Caso a consulente mencione outras pessoas em seu relato, recomenda-se evitar o fornecimento de informações pessoais desnecessárias sobre elas.',
        ],
      },
      {
        title: 'Como os dados são utilizados',
        blocks: [
          'As informações fornecidas podem ser utilizadas para:',
          [
            'realizar e personalizar a consulta contratada;',
            'compreender o contexto apresentado pela consulente;',
            'entrar em contato caso seja necessário esclarecer alguma informação;',
            'enviar a consulta e eventuais esclarecimentos relacionados ao seu conteúdo;',
            'manter registros necessários à prestação do serviço;',
            'cumprir obrigações legais ou exercer direitos;',
            'atender solicitações relacionadas aos direitos da titular dos dados.',
          ],
        ],
      },
      {
        title: 'A consulta e o uso das informações fornecidas',
        blocks: [
          'As informações compartilhadas pela consulente são utilizadas para compreender a situação apresentada e realizar uma leitura individualizada de acordo com o serviço contratado.',
          'As informações fornecidas para a realização da consulta não são utilizadas para criação de conteúdos públicos, divulgação ou marketing.',
          'O uso de depoimentos, relatos ou qualquer material relacionado à experiência da consulente para fins de divulgação dependerá de autorização específica e separada.',
        ],
      },
      {
        title: 'Privacidade das informações e do conteúdo da consulta',
        blocks: [
          'As informações compartilhadas pela consulente são tratadas de forma privada e não são disponibilizadas publicamente pela prestadora.',
          'Os materiais produzidos durante a consulta, incluindo fotografias da tiragem, áudios, interpretações, textos, orientações e demais conteúdos fornecidos, destinam-se ao uso pessoal da consulente.',
          'A consulente não está autorizada a publicar, disponibilizar, distribuir ou reproduzir, integral ou parcialmente, o conteúdo da consulta em redes sociais, sites, blogs, fóruns, grupos públicos, plataformas de vídeo ou outros espaços acessíveis a terceiros, nem a utilizar esse material comercialmente, sem autorização prévia e expressa da prestadora.',
          'Essa restrição inclui, entre outros formatos:',
          [
            'áudios;',
            'fotografias;',
            'capturas de tela;',
            'transcrições;',
            'cópias;',
            'adaptações ou reproduções do conteúdo da consulta.',
          ],
          'A consulente pode compartilhar sua experiência e suas impressões sobre a consulta, desde que isso não implique a publicação ou disponibilização do conteúdo da consulta sem a devida autorização.',
          'Caso haja interesse em utilizar um depoimento ou material específico para divulgação, a autorização será solicitada separadamente e de forma expressa.',
        ],
      },
      {
        title: 'Armazenamento das informações',
        blocks: [
          'As informações fornecidas poderão ser armazenadas nos sistemas e ferramentas utilizados para receber, organizar, armazenar e transmitir os dados necessários à prestação do serviço.',
          'O histórico relacionado às consultas poderá permanecer armazenado pelo período necessário para a prestação do serviço, cumprimento de obrigações legais, manutenção de registros ou exercício regular de direitos.',
        ],
      },
      {
        title: 'Quem pode ter acesso às informações',
        blocks: [
          'O acesso às informações pessoais é restrito ao necessário para a prestação do serviço.',
          'Os dados não são vendidos, alugados ou disponibilizados publicamente.',
        ],
      },
      {
        title: 'Informações de terceiros',
        blocks: [
          'Uma consulta pode envolver situações relacionadas a outras pessoas.',
          'A consulente não deve fornecer dados pessoais de terceiros que sejam desnecessários para a realização da consulta.',
          'Caso informações de terceiros sejam voluntariamente incluídas no relato, elas poderão ser tratadas na medida necessária para compreender e realizar a consulta.',
        ],
      },
      {
        title: 'Compartilhamento de informações',
        blocks: [
          'Os dados pessoais não são compartilhados para fins de venda, publicidade ou comercialização.',
          'Quando necessário para o funcionamento do serviço, determinados fornecedores de ferramentas e serviços utilizados na operação poderão ter acesso técnico às informações.',
          'Os dados também poderão ser compartilhados quando necessário para:',
          [
            'cumprimento de obrigação legal ou regulatória;',
            'atendimento de determinação de autoridade competente;',
            'exercício ou defesa de direitos;',
            'cumprimento de outras hipóteses legalmente autorizadas.',
          ],
        ],
      },
      {
        title: 'Alterações nesta Política',
        blocks: [
          'Esta Política poderá ser atualizada para refletir mudanças nos serviços, procedimentos, práticas de tratamento de dados ou na legislação aplicável.',
          'Para dúvidas, solicitações ou assuntos relacionados à privacidade e ao tratamento de dados pessoais, entre em contato.',
        ],
      },
    ],
  },
};
