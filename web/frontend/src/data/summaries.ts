export type SummaryStatus = 'ready' | 'processing' | 'failed'

export type Depth = 'brief' | 'medium' | 'full'

export interface TranscriptTurn {
  speaker: string
  time: string
  text: string
}

export interface BriefLayer {
  lede: string
  points: string[]
}

export interface MediumLayer {
  intro: string
  sections: { heading: string; paragraphs: string[] }[]
  decisions: { text: string; owner: string }[]
}

export interface Summary {
  id: string
  title: string
  createdAt: string
  durationSec: number
  participants: string[]
  status: SummaryStatus
  progress?: number
  stage?: string
  brief?: BriefLayer
  medium?: MediumLayer
  transcript?: TranscriptTurn[]
}

export const summaries: Summary[] = [
  {
    id: 'planejamento-infraestrutura',
    title: 'Planejamento de infraestrutura',
    createdAt: '2026-11-21T09:30:00-03:00',
    durationSec: 28 * 60 + 12,
    participants: ['Rafael Lima', 'Caio Ferreira', 'Luiza Prado'],
    status: 'processing',
    progress: 66,
    stage: 'Transcrito — escrevendo o resumo',
    transcript: [
      {
        speaker: 'Rafael Lima',
        time: '00:01:12',
        text: 'A fila está aguentando o volume, mas o pico da manhã ainda concentra quase tudo entre nove e onze. É ali que a espera aparece.',
      },
      {
        speaker: 'Luiza Prado',
        time: '00:04:48',
        text: 'A transcrição de um arquivo de trinta minutos levou quatro minutos a mais do que na semana passada, com o mesmo tamanho. Não é volume, é alguma coisa no caminho.',
      },
      {
        speaker: 'Caio Ferreira',
        time: '00:11:30',
        text: 'Vou instrumentar as duas etapas separadamente. Hoje a gente mede o total e não sabe se a espera está na transcrição ou no resumo.',
      },
      {
        speaker: 'Rafael Lima',
        time: '00:19:05',
        text: 'Combinado. Antes de mexer no limite de envio, quero o gráfico das duas etapas no mesmo eixo.',
      },
    ],
  },
  {
    id: 'produto-ciclo-outubro',
    title: 'Alinhamento de produto — ciclo de outubro',
    createdAt: '2026-11-20T14:00:00-03:00',
    durationSec: 47 * 60 + 30,
    participants: ['Marina Alves', 'Caio Ferreira', 'Beatriz Nunes', 'Rafael Lima'],
    status: 'ready',
    brief: {
      lede: 'O ciclo de outubro tem uma promessa única: encurtar o caminho entre o fim da reunião e o primeiro resumo útil. Para isso, o time cortou duas frentes do roadmap e concentrou o trabalho em envio, processamento visível e leitura em camadas.',
      points: [
        'O envio de áudio passa a mostrar em que etapa o arquivo está, em vez de apenas confirmar que chegou.',
        'Breve, médio e transcrição deixam de ser etapas e viram três formas de ler a mesma reunião.',
        'Compartilhamento público sai do ciclo e volta depois que a leitura estiver estável.',
      ],
    },
    medium: {
      intro:
        'A reunião começou com uma revisão do que travou o ciclo anterior: as pessoas enviavam o áudio e voltavam horas depois sem saber se o processamento tinha avançado. A decisão foi tratar o estado do processamento como parte da experiência, não como detalhe técnico.',
      sections: [
        {
          heading: 'O que mudou no escopo',
          paragraphs: [
            'Entraram para o ciclo a faixa de envio com progresso por etapa, a leitura em três profundidades e a busca no índice de reuniões. Saíram o compartilhamento por link público e os comentários no resumo.',
            'A justificativa foi de foco. Com as duas frentes fora, o time consegue testar a promessa central com pessoas reais antes de abrir o produto para fora.',
          ],
        },
        {
          heading: 'Como vamos medir',
          paragraphs: [
            'A métrica principal é o tempo entre o término do envio e a primeira leitura do resumo. A meta do ciclo é reduzir a mediana pela metade. Tempo de transcrição e tempo de resumo passam a ser registrados separadamente para saber onde a espera acontece.',
            'Também vamos observar quantas pessoas abrem a transcrição depois de ler o resumo. Se o número for alto, o resumo breve ainda não está respondendo à pergunta certa.',
          ],
        },
        {
          heading: 'O que fica para depois',
          paragraphs: [
            'Compartilhamento público, comentários e edição manual do resumo ficam no próximo ciclo. A decisão foi consciente: cada uma dessas frentes depende de uma leitura que ainda estamos validando.',
          ],
        },
      ],
      decisions: [
        { text: 'Manter as três camadas como leituras paralelas, não como etapas', owner: 'Marina Alves' },
        { text: 'Medir o tempo até a primeira leitura do resumo como métrica do ciclo', owner: 'Caio Ferreira' },
        { text: 'Adiar o compartilhamento público para o ciclo seguinte', owner: 'Beatriz Nunes' },
      ],
    },
    transcript: [
      {
        speaker: 'Marina Alves',
        time: '00:02:10',
        text: 'Antes de entrar no escopo, queria olhar para o ciclo que fechou. A sensação é que a gente entregou as peças, mas ninguém conseguiu usar o produto de ponta a ponta sem perguntar alguma coisa para alguém do time.',
      },
      {
        speaker: 'Caio Ferreira',
        time: '00:05:34',
        text: 'O envio é o ponto mais frágil. A pessoa escolhe o arquivo, aparece uma confirmação e some. Não tem nenhum sinal de que o áudio está sendo processado. Se ela volta em dez minutos, encontra a mesma tela.',
      },
      {
        speaker: 'Beatriz Nunes',
        time: '00:09:12',
        text: 'E quando o resumo aparece, ele aparece inteiro de uma vez. A pessoa não sabe se está lendo um resumo de verdade ou a transcrição com parágrafos. Os nomes das camadas também não ajudam.',
      },
      {
        speaker: 'Rafael Lima',
        time: '00:14:48',
        text: 'Do lado técnico, a gente já tem os estados. Recebido, transcrito, resumido. O que falta é a interface contar essa história em vez de esconder.',
      },
      {
        speaker: 'Marina Alves',
        time: '00:21:03',
        text: 'Então a proposta é: o processamento fica visível na própria faixa de envio, e a leitura vira três profundidades explícitas. Breve para decidir se vale abrir, médio para lembrar o que aconteceu, completo para conferir quem disse o quê.',
      },
      {
        speaker: 'Caio Ferreira',
        time: '00:27:40',
        text: 'Concordo, com uma condição: as três não podem parecer um funil. Se a pessoa quiser começar pela transcrição, ela começa pela transcrição. Nada de bloquear a leitura completa até passar pelo resumo.',
      },
      {
        speaker: 'Beatriz Nunes',
        time: '00:34:22',
        text: 'E o compartilhamento? Se a gente mantém no ciclo, vai sobrar pouco tempo para testar essa leitura.',
      },
      {
        speaker: 'Marina Alves',
        time: '00:38:15',
        text: 'Sai do ciclo. Compartilhar antes de validar a leitura é abrir a porta de uma casa que ainda está sem móveis. Voltamos com isso quando a leitura estiver de pé.',
      },
      {
        speaker: 'Rafael Lima',
        time: '00:42:06',
        text: 'Fechado. Eu começo pela instrumentação das etapas, porque sem isso a métrica do ciclo não existe.',
      },
    ],
  },
  {
    id: 'revisao-engenharia',
    title: 'Revisão semanal de engenharia',
    createdAt: '2026-11-18T10:15:00-03:00',
    durationSec: 32 * 60 + 8,
    participants: ['Caio Ferreira', 'Rafael Lima', 'Luiza Prado'],
    status: 'ready',
    brief: {
      lede: 'A semana fechou com a fila de processamento estável e um problema claro: o tempo de transcrição cresce mais rápido que o tamanho do arquivo. O time decidiu atacar o pico antes de aumentar o limite de envio.',
      points: [
        'A fila aguentou o dobro do volume do ciclo anterior sem perder arquivos.',
        'Arquivos acima de vinte minutos concentram a maior parte da espera.',
        'O limite de envio só sobe depois que o pico estiver controlado.',
      ],
    },
    medium: {
      intro:
        'A revisão foi curta e focada em duas perguntas: a fila está saudável e onde a espera aparece. As duas respostas vieram dos mesmos números.',
      sections: [
        {
          heading: 'Estado da fila',
          paragraphs: [
            'Nenhum arquivo foi perdido na semana. O tempo médio de espera caiu, mas a distribuição ficou mais desigual: arquivos curtos terminam rápido, arquivos longos se acumulam no mesmo horário.',
          ],
        },
        {
          heading: 'Onde a espera aparece',
          paragraphs: [
            'A medição atual soma transcrição e resumo em um único número. Sem separar as duas etapas, qualquer otimização vira chute. A instrumentação entra antes de qualquer mudança de infraestrutura.',
          ],
        },
        {
          heading: 'Próximos passos',
          paragraphs: [
            'Rafael instrumenta as etapas, Luiza acompanha o pico da manhã e Caio revisa o limite de tamanho com os números na mão. Nada de aumentar o limite por percepção.',
          ],
        },
      ],
      decisions: [
        { text: 'Instrumentar transcrição e resumo separadamente antes de mexer no limite', owner: 'Rafael Lima' },
        { text: 'Manter o limite atual de envio neste ciclo', owner: 'Caio Ferreira' },
      ],
    },
    transcript: [
      {
        speaker: 'Caio Ferreira',
        time: '00:00:45',
        text: 'Começando pelo número que interessa: quantos arquivos entraram e quantos terminaram na semana.',
      },
      {
        speaker: 'Luiza Prado',
        time: '00:03:20',
        text: 'Entraram quarenta e dois, terminaram quarenta e dois. Nenhum perdido. Só que o tempo dos arquivos longos quase dobrou.',
      },
      {
        speaker: 'Rafael Lima',
        time: '00:08:55',
        text: 'O que a gente chama de tempo de processamento hoje é a soma das duas etapas. Não dá para saber se o problema é transcrição lenta ou resumo esperando.',
      },
      {
        speaker: 'Caio Ferreira',
        time: '00:14:10',
        text: 'Então a próxima entrega é instrumentação, não otimização. Vou registrar isso como decisão da semana.',
      },
      {
        speaker: 'Luiza Prado',
        time: '00:21:38',
        text: 'E o limite de envio? Tem gente pedindo arquivo maior.',
      },
      {
        speaker: 'Rafael Lima',
        time: '00:24:02',
        text: 'Pedido não é medida. Se a gente sobe o limite agora, o pico piora e a espera vira reclamação. Segura como está até ter o gráfico.',
      },
    ],
  },
  {
    id: 'retrospectiva-ciclo-14',
    title: 'Retrospectiva do ciclo 14',
    createdAt: '2026-11-17T16:30:00-03:00',
    durationSec: 54 * 60 + 40,
    participants: ['Marina Alves', 'Caio Ferreira', 'Beatriz Nunes', 'Luiza Prado', 'Rafael Lima'],
    status: 'ready',
    brief: {
      lede: 'O ciclo 14 entregou o índice de reuniões e a leitura em camadas, mas deixou uma lição: o time subestimou o custo de revisar texto gerado. A retrospectiva separou o que funcionou do que precisa mudar no próximo ciclo.',
      points: [
        'A leitura em camadas foi a entrega mais usada e a que exigiu menos retrabalho.',
        'A revisão de resumos ocupou mais tempo do que o previsto e não tinha dono claro.',
        'O próximo ciclo começa com um acordo explícito sobre quem revisa o quê.',
      ],
    },
    medium: {
      intro:
        'A retrospectiva evitou a lista de elogios e reclamações. Cada pessoa trouxe um momento concreto do ciclo, e o time agrupou os momentos por causa em vez de por área.',
      sections: [
        {
          heading: 'O que funcionou',
          paragraphs: [
            'A leitura em camadas resolveu uma confusão antiga: as pessoas pararam de procurar o botão de resumo completo. O índice também reduziu o tempo até encontrar uma reunião, porque a data voltou a ser o primeiro sinal.',
            'A decisão de cortar o compartilhamento público liberou tempo de engenharia e não foi sentida como perda por quem testou.',
          ],
        },
        {
          heading: 'O que pesou',
          paragraphs: [
            'A revisão de texto gerado ficou distribuída entre quem tinha tempo, não entre quem tinha contexto. Duas semanas antes da entrega, ninguém sabia dizer quem aprovava uma mudança de resumo.',
          ],
        },
        {
          heading: 'Acordos para o ciclo 15',
          paragraphs: [
            'Cada camada de leitura terá uma pessoa responsável pela revisão. A responsabilidade muda a cada ciclo, mas nunca fica vaga. O tempo de revisão entra no planejamento como trabalho, não como sobra.',
          ],
        },
      ],
      decisions: [
        { text: 'Definir uma pessoa responsável por camada de leitura a cada ciclo', owner: 'Marina Alves' },
        { text: 'Planejar o tempo de revisão como trabalho de entrega', owner: 'Beatriz Nunes' },
        { text: 'Manter o compartilhamento público fora até a leitura estabilizar', owner: 'Marina Alves' },
      ],
    },
    transcript: [
      {
        speaker: 'Marina Alves',
        time: '00:01:30',
        text: 'A regra de hoje: um momento concreto por pessoa. Sem opinião geral sobre o ciclo.',
      },
      {
        speaker: 'Luiza Prado',
        time: '00:06:18',
        text: 'Meu momento foi abrir o índice e achar a reunião pela data, sem lembrar o título. Isso não funcionava antes. Para mim, foi a mudança mais útil.',
      },
      {
        speaker: 'Caio Ferreira',
        time: '00:13:40',
        text: 'O meu foi contrário. Passei dois dias revisando resumos que ninguém tinha pedido para revisar, porque não estava claro de quem era a decisão de aprovar.',
      },
      {
        speaker: 'Beatriz Nunes',
        time: '00:19:05',
        text: 'E eu descobri na véspera da entrega que dois textos tinham sido reescritos sem passar por mim. Não por má-fé, por falta de dono mesmo.',
      },
      {
        speaker: 'Rafael Lima',
        time: '00:28:22',
        text: 'Do lado técnico, o ciclo foi tranquilo. A parte de texto é que ficou sem processo. A gente trata revisão como se fosse de graça.',
      },
      {
        speaker: 'Marina Alves',
        time: '00:36:10',
        text: 'Então o acordo é: uma pessoa por camada, definida no começo do ciclo, e o tempo de revisão entra no planejamento. Quem não tem dono não entra na entrega.',
      },
      {
        speaker: 'Beatriz Nunes',
        time: '00:44:55',
        text: 'E o compartilhamento continua fora, certo? Não quero abrir link público com texto que ainda muda de dono.',
      },
      {
        speaker: 'Marina Alves',
        time: '00:48:12',
        text: 'Continua fora. A gente reabre quando a revisão tiver nome e prazo.',
      },
    ],
  },
  {
    id: 'conversa-onboarding',
    title: 'Conversa sobre onboarding',
    createdAt: '2026-11-13T11:00:00-03:00',
    durationSec: 39 * 60 + 5,
    participants: ['Beatriz Nunes', 'Marina Alves'],
    status: 'ready',
    brief: {
      lede: 'A primeira sessão com uma pessoa nova mostrou que o produto explica o processamento melhor do que explica o que fazer com o resumo. A conversa virou uma lista curta de ajustes de texto e de ordem na tela.',
      points: [
        'A pessoa entendeu o envio de primeira; hesitou na hora de escolher entre breve, médio e transcrição.',
        'O rótulo "transcrição completa" foi lido como um passo obrigatório, não como uma opção.',
        'O próximo teste usa "ler a conversa inteira" no lugar do rótulo atual.',
      ],
    },
    medium: {
      intro:
        'A sessão durou menos do que o roteiro previa. O envio funcionou sem tropeço; a hesitação apareceu depois, no momento de escolher como ler o resultado.',
      sections: [
        {
          heading: 'O que a sessão mostrou',
          paragraphs: [
            'A pessoa arrastou o arquivo, acompanhou o progresso e esperou o resumo sem perguntar nada. Na tela de leitura, parou por alguns segundos diante das três opções e perguntou se precisava "passar" pelas anteriores.',
            'A pergunta revelou o problema: os rótulos atuais sugerem uma sequência. Breve, médio e completo parecem degraus, e não três jeitos de ler a mesma coisa.',
          ],
        },
        {
          heading: 'Mudanças de texto',
          paragraphs: [
            'A próxima versão troca "transcrição completa" por "ler a conversa inteira" e move a frase de apoio para baixo das opções, não acima. A ordem também muda: breve, conversa inteira, médio — a opção mais concreta fica no meio, onde o olho para.',
          ],
        },
        {
          heading: 'O que ainda não sabemos',
          paragraphs: [
            'Uma sessão não fecha a questão. A próxima rodada precisa observar alguém que já conhece o produto, para separar hesitação de primeira vez de hesitação causada pelo rótulo.',
          ],
        },
      ],
      decisions: [
        { text: 'Trocar "transcrição completa" por "ler a conversa inteira"', owner: 'Beatriz Nunes' },
        { text: 'Testar a nova ordem das camadas com alguém que já usa o produto', owner: 'Marina Alves' },
      ],
    },
    transcript: [
      {
        speaker: 'Beatriz Nunes',
        time: '00:02:05',
        text: 'Pode falar o que você está fazendo enquanto abre a tela. Não tem certo nem errado.',
      },
      {
        speaker: 'Marina Alves',
        time: '00:03:12',
        text: 'Eu tenho uma reunião gravada no celular. Vou arrastar aqui… já apareceu que recebeu. Está processando, certo?',
      },
      {
        speaker: 'Beatriz Nunes',
        time: '00:06:40',
        text: 'Isso. E agora que o resumo abriu, o que você faria?',
      },
      {
        speaker: 'Marina Alves',
        time: '00:07:02',
        text: 'Eu quero lembrar o que ficou decidido. Tem "breve", "médio" e "transcrição completa". Preciso ler o breve antes de liberar o completo?',
      },
      {
        speaker: 'Beatriz Nunes',
        time: '00:12:18',
        text: 'Não precisa. São três formas de ler a mesma reunião. Mas a sua pergunta já responde o que a gente precisa mudar no rótulo.',
      },
      {
        speaker: 'Marina Alves',
        time: '00:18:30',
        text: 'Ah, então eu clicaria em "transcrição completa" direto, porque é o que tem tudo. O nome parece o mais importante.',
      },
      {
        speaker: 'Beatriz Nunes',
        time: '00:25:44',
        text: 'Anotado. "Completa" está carregando uma ideia de hierarquia que a gente não quer.',
      },
    ],
  },
]
