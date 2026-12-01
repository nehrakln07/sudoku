export const pages = {
  home: {
    title: 'Sudoku Online Grátis – Jogue sem Cadastro | Sudoku Toki',
    description:
      'Jogue sudoku online grátis, com um jogo novo a cada partida. Anotações, dicas, sudoku diário e quatro níveis. Sem cadastro e funciona offline.',
    h1: 'Jogar Sudoku Online Grátis',
    lead: 'Jogue sudoku online grátis: um jogo de nível médio já está pronto. Escolha uma célula, digite um número e veja até onde a lógica leva você.',
    sections: [
      {
        heading: 'Um cantinho tranquilo para jogar sudoku',
        paragraphs: [
          'O Sudoku Toki oferece um tabuleiro limpo, um começo rápido e nada atrapalhando. O jogo acima é de nível médio, um bom meio-termo para quem conhece as regras, mas ainda quer pensar. Ao terminar, toque em Novo jogo para continuar. Há milhares de jogos esperando em cada nível.',
          'Todo jogo tem uma única solução e pode ser resolvido só com lógica, então você nunca precisa chutar. Se travar, o botão Dica preenche uma célula correta e diz qual técnica a descobre. Assim a dica vira uma pequena aula, e não um spoiler.',
        ],
      },
      {
        heading: 'Feito para celular e teclado',
        paragraphs: [
          'Toque em uma célula e use o teclado numérico, que mostra quantos de cada número ainda faltam. No computador, use as setas para se mover, as teclas numéricas para digitar e a tecla N para ligar as anotações. O jogo é salvo automaticamente, então você pode fechar a aba e continuar depois, até offline.',
        ],
      },
      {
        heading: 'Encontre o seu nível',
        paragraphs: [
          'Está começando? Vá de Fácil e leia o guia de como jogar. Quer desafio? Os níveis Difícil e Especialista pedem padrões como X-Wing e XY-Wing, todos explicados nos guias de estratégia. Prefere competir com todo mundo? O sudoku diário de hoje é o mesmo para todos.',
        ],
      },
    ],
    faq: [
      {
        question: 'O Sudoku Toki é mesmo grátis?',
        answer: 'Sim. Não há cadastro, nem pagamento, nem limite de quantos jogos você pode fazer.',
      },
      {
        question: 'Dá para jogar sem internet?',
        answer:
          'Dá. Depois que o site carregar, você pode instalá-lo como um aplicativo e continuar jogando os sudokus que já baixou.',
      },
      {
        question: 'Os jogos sempre podem ser resolvidos com lógica?',
        answer:
          'Sim. Cada jogo tem uma só solução e é classificado pelas técnicas que exige, e não pela quantidade de números iniciais.',
      },
      {
        question: 'Onde fica salvo o meu progresso?',
        answer: 'Só no seu navegador, no seu dispositivo. Nada é enviado a um servidor.',
      },
    ],
  },
  levels: {
    easy: {
      title: 'Sudoku Fácil – Jogos Grátis para Iniciantes | Sudoku Toki',
      description:
        'Jogue sudoku fácil online grátis. Jogos para iniciantes que usam só técnicas básicas, com anotações, dicas e salvamento automático.',
      h1: 'Sudoku Fácil',
      lead: 'Sudoku fácil para iniciantes: jogos tranquilos que só pedem as duas técnicas básicas, único nu e único oculto. Um ótimo ponto de partida.',
      sections: [
        {
          heading: 'O que torna um sudoku fácil?',
          paragraphs: [
            'Um sudoku fácil pode ser terminado só com únicos nus e únicos ocultos. Um único nu é uma célula em que só um número ainda cabe. Um único oculto é um número que tem um só lugar possível em uma linha, coluna ou bloco. Se você enxergar esses dois padrões, resolve todos os jogos desta página.',
            'Classificamos os jogos pelas técnicas que eles exigem, e não pela quantidade de números no tabuleiro. Os jogos fáceis também já começam com muitas pistas, então sempre há uma próxima jogada à vista.',
          ],
        },
        {
          heading: 'Dicas para iniciantes',
          paragraphs: [
            'Olhe um número de cada vez. Veja onde já está um 5 e risque o resto da linha, da coluna e do bloco dele. Os espaços que sobrarem muitas vezes apontam para uma única célula. Para ver a lógica explicada, toque em Dica e leia o nome da técnica que aparece.',
          ],
        },
      ],
      faq: [
        {
          question: 'Os jogos fáceis exigem chute?',
          answer: 'Nunca. Todo sudoku fácil pode ser completado com únicos nus e únicos ocultos.',
        },
        {
          question: 'Devo usar anotações no nível fácil?',
          answer: 'Não é obrigatório, mas as anotações deixam os únicos ocultos mais fáceis de ver. Ative-as pelo botão Anotações ou pela tecla N.',
        },
        {
          question: 'Quanto tempo leva um sudoku fácil?',
          answer: 'A maioria dos jogadores termina em cinco a quinze minutos. O cronômetro e o seu melhor tempo ficam salvos no seu dispositivo.',
        },
      ],
    },
    medium: {
      title: 'Sudoku Médio – Jogue Online Grátis | Sudoku Toki',
      description:
        'Jogue sudoku médio online grátis. Jogos que pedem pares nus, pares apontadores e redução bloco-linha, com anotações, dicas e progresso salvo.',
      h1: 'Sudoku Médio',
      lead: 'Sudoku médio: um degrau acima do básico. Só os únicos já não bastam, e as anotações começam a valer a pena.',
      sections: [
        {
          heading: 'O que esperar',
          paragraphs: [
            'Nos jogos médios chega um ponto em que os únicos acabam. Para seguir em frente, você precisa de uma de três técnicas: par nu, par apontador ou redução bloco-linha. Cada uma elimina candidatos das suas anotações até que apareça um único de novo.',
            'Este é o nível em que as anotações deixam de ser opcionais. Preencha os candidatos de uma região, procure duas células com os mesmos dois números, e o tabuleiro começa a se abrir.',
          ],
        },
        {
          heading: 'Um bom jeito de evoluir',
          paragraphs: [
            'Se um sudoku médio emperrar, confira cada bloco em busca de um número restrito a uma só linha ou coluna. Isso é um par apontador, e ele elimina esse número do resto da linha. Os guias de estratégia mostram cada padrão com um diagrama.',
            'Não tenha pressa de colocar um número só porque ele parece provável. Neste nível, um palpite rápido costuma ser o começo de um erro, enquanto uma eliminação lenta e cuidadosa quase sempre acerta.',
          ],
        },
      ],
      faq: [
        {
          question: 'Quais técnicas os jogos médios usam?',
          answer: 'Pares nus, pares apontadores e redução bloco-linha, além dos únicos básicos.',
        },
        {
          question: 'Por que este jogo pareceu mais difícil que o último médio?',
          answer: 'A dificuldade depende da técnica exigida e da profundidade da cadeia de raciocínio, então existe uma variação natural.',
        },
        {
          question: 'Posso pedir uma dica sem estragar o jogo?',
          answer: 'O botão Dica preenche uma célula e diz o nome da técnica, para você aprender o padrão para a próxima vez.',
        },
      ],
    },
    hard: {
      title: 'Sudoku Difícil – Desafios Grátis Online | Sudoku Toki',
      description:
        'Jogue sudoku difícil online grátis. Jogos que exigem pares ocultos, trios nus e X-Wing. Com anotações, desfazer, dicas e salvamento automático.',
      h1: 'Sudoku Difícil',
      lead: 'Sudoku difícil para quem já domina o básico. Prepare-se para pares ocultos, trios nus e X-Wings.',
      sections: [
        {
          heading: 'As técnicas de que você vai precisar',
          paragraphs: [
            'Os jogos difíceis exigem pelo menos um de três padrões avançados: par oculto, trio nu ou X-Wing. Não se trata de chutar, e sim de ler os candidatos com mais cuidado do que o tabuleiro sugere à primeira vista.',
            'O X-Wing é o que mais surpreende. Quando um número só pode ir em duas colunas em cada uma de duas linhas, ele tem de ocupar os cantos de um retângulo, e todas as outras células dessas colunas podem descartá-lo.',
          ],
        },
        {
          heading: 'Como se manter organizado',
          paragraphs: [
            'Trabalhe com todas as anotações e atualize-as a cada número colocado. O botão Desfazer está aí para quando um padrão se revelar um erro de leitura. Se travar de vez, uma dica só custa o orgulho e mostra qual técnica se aplica.',
            'Nos jogos difíceis, paciência vale mais do que velocidade. Largue o tabuleiro por um minuto, volte e olhe outro número, diferente daquele em que estava fixado. Olhos descansados enxergam um X-Wing muito mais rápido.',
          ],
        },
      ],
      faq: [
        {
          question: 'Um sudoku difícil é justo?',
          answer: 'É. Cada um tem uma única solução que a lógica alcança. Você nunca precisa chutar.',
        },
        {
          question: 'Qual a diferença entre difícil e especialista?',
          answer: 'O difícil vai até o X-Wing. O especialista exige Swordfish, XY-Wing ou algo ainda mais profundo.',
        },
        {
          question: 'Onde posso aprender o X-Wing?',
          answer: 'A seção de estratégia tem um guia com diagrama para cada técnica usada neste site, inclusive o X-Wing.',
        },
      ],
    },
    expert: {
      title: 'Sudoku Especialista – Os Mais Difíceis | Sudoku Toki',
      description:
        'Jogue sudoku especialista online grátis. Os jogos mais difíceis, com Swordfish, XY-Wing e lógica mais profunda. Dicas, anotações e progresso salvo.',
      h1: 'Sudoku Especialista',
      lead: 'Sudoku especialista: os jogos mais difíceis do site, com Swordfish, XY-Wing e uma lógica que vai ainda mais longe.',
      sections: [
        {
          heading: 'Feito para quem tem paciência',
          paragraphs: [
            'Os jogos de especialista podem exigir Swordfish, XY-Wing ou cadeias de raciocínio além das técnicas dos nossos guias. Muitos têm pouquíssimas pistas além do mínimo, e uma única anotação errada pode enganar você por muito tempo.',
            'Reserve meia hora ou mais. É normal, e o cronômetro para sempre que você precisar de uma pausa.',
          ],
        },
        {
          heading: 'Quando você bater na parede',
          paragraphs: [
            'Confira as anotações com o tabuleiro antes de procurar algo exótico, porque a maioria dos travamentos vem de uma eliminação esquecida. Se ainda assim não sair, toque em Dica. Nas posições mais difíceis ela pode mostrar Lógica avançada, o que significa que nenhuma técnica da nossa lista encontra a próxima célula.',
            'Terminar um sudoku de especialista sem nenhuma dica é uma conquista de verdade, então não desanime se precisar de uma ou duas. Cada dica mostra um padrão que você pode procurar na próxima vez.',
          ],
        },
      ],
      faq: [
        {
          question: 'Os jogos de especialista têm solução única garantida?',
          answer: 'Sim. Cada jogo é verificado e tem exatamente uma solução antes de ser publicado.',
        },
        {
          question: 'O que significa Lógica avançada em uma dica?',
          answer: 'Nenhuma das dez técnicas dos nossos guias encontra a próxima jogada, então a dica apenas revela uma célula correta.',
        },
        {
          question: 'Posso pausar um jogo de especialista?',
          answer: 'Pode. Pausar para o relógio e oculta o tabuleiro, e o jogo fica salvo se você sair.',
        },
      ],
    },
  },
  daily: {
    title: 'Sudoku Diário – Desafio de Hoje | Sudoku Toki',
    description:
      'O sudoku diário grátis de hoje, o mesmo jogo para todos. Mantenha sua sequência e explore o arquivo dos desafios anteriores.',
    h1: 'Sudoku Diário',
    lead: 'O sudoku diário de hoje é um jogo por dia, igual para todo mundo. Vença no mesmo dia para aumentar a sua sequência.',
    sections: [
      {
        heading: 'Como funciona o sudoku diário',
        paragraphs: [
          'Um novo jogo aparece à meia-noite UTC. Todo mundo no planeta recebe o mesmo, e a dificuldade segue o dia da semana: tranquilo na segunda e na terça, mais difícil perto do fim de semana, com o sábado reservado para um jogo de especialista.',
          'Vença antes de o dia UTC acabar e a sua sequência diária cresce em um. Se perder um dia, a sequência recomeça, mas a sua maior sequência fica sempre registrada nas estatísticas.',
        ],
      },
      {
        heading: 'Recupere os dias perdidos',
        paragraphs: [
          'Todos os jogos dos últimos noventa dias ficam no arquivo, abaixo do tabuleiro. Os jogos do arquivo nunca mudam, então você pode comparar tempos com os amigos e ver quem resolveu a mesma grade mais rápido. Eles não contam para a sequência.',
          'Depois de vencer, você pode copiar o resultado com o botão Compartilhar e mandar o seu tempo para os amigos, sem precisar de conta. Nada do seu jogo é enviado para lugar nenhum.',
        ],
      },
    ],
    faq: [
      {
        question: 'Quando o sudoku diário muda?',
        answer: 'Às 00:00 UTC de todos os dias, no mesmo instante para todos os jogadores.',
      },
      {
        question: 'O arquivo afeta a minha sequência?',
        answer: 'Não. Só o jogo do dia UTC atual aumenta a sua sequência.',
      },
      {
        question: 'Por que a minha sequência sumiu?',
        answer: 'A sequência é zerada quando passa um dia inteiro sem vitória. A sua maior sequência continua guardada no seu dispositivo.',
      },
    ],
  },
  archive: {
    title: 'Sudoku Diário de {date}',
    description: 'Jogue o sudoku diário de {date} (nível {difficulty}) grátis, com anotações, dicas e progresso salvo, na grade de todos.',
    h1: 'Sudoku Diário, {date}',
    lead: 'O sudoku de nível {difficulty} de {weekday}. Os jogos do arquivo nunca mudam.',
    previous: '← Dia anterior',
    next: 'Próximo dia →',
    backToToday: 'Voltar ao sudoku de hoje',
    nearbyHeading: 'Dias próximos',
    levelTechniques: {
      easy: 'ele pode ser resolvido só com únicos nus e únicos ocultos',
      medium: 'ele exige pares nus, pares apontadores ou redução bloco-linha',
      hard: 'ele exige pares ocultos, trios nus ou um X-Wing',
      expert: 'ele exige um Swordfish, um XY-Wing ou uma lógica mais profunda',
    },
    levelTips: {
      easy: 'Olhe um número de cada vez e risque a linha, a coluna e o bloco dele. As células que sobrarem são as suas próximas jogadas.',
      medium: 'Preencha as anotações de um bloco inteiro e procure duas células com os mesmos dois candidatos.',
      hard: 'Mantenha todas as anotações e atualize-as a cada número colocado. Padrões como o X-Wing só aparecem com candidatos limpos.',
      expert: 'Confira as anotações com o tabuleiro antes de procurar algo exótico, pois a maioria dos travamentos vem de uma eliminação esquecida.',
    },
    sections: [
      {
        heading: 'Sobre este sudoku',
        paragraphs: [
          'Este é o sudoku diário de nível {difficulty} de {weekday}, {date}. Todos os jogadores viram a mesma grade naquele dia, e ela nunca muda, então o arquivo é um lugar justo para comparar o seu tempo com o dos amigos.',
          'Ele começa com {clues} números dados e tem exatamente uma solução. A dificuldade vem das técnicas que o jogo exige, e não da quantidade de pistas: {technique}.',
        ],
      },
      {
        heading: 'Como funciona o arquivo diário',
        paragraphs: [
          'Os últimos {days} sudokus diários ficam guardados aqui. Terminar um deles conta nas suas estatísticas do respectivo nível, mas não aumenta a sua sequência diária. Só o jogo do dia UTC atual faz isso.',
          'Use os links de anterior e próximo para andar pelos dias, ou volte ao sudoku de hoje para manter a sua sequência viva.',
        ],
      },
      {
        heading: 'Uma dica para este nível',
        paragraphs: ['{tip} Se travar, o botão Dica preenche uma célula correta e diz qual técnica está por trás dela.'],
      },
    ],
    faq: [
      {
        question: 'Este é o mesmo sudoku que todos receberam em {date}?',
        answer: 'É. Os sudokus diários são escolhidos só pela data, então todos os jogadores receberam exatamente esta grade.',
      },
      {
        question: 'Terminá-lo conta para a minha sequência?',
        answer: 'Não. Só o jogo do dia UTC atual aumenta a sua sequência, mas o seu tempo continua valendo nas estatísticas.',
      },
      {
        question: 'Qual é a dificuldade deste?',
        answer: 'Ele é de nível {difficulty}, ou seja, {technique}.',
      },
    ],
  },
  solver: {
    title: 'Resolver Sudoku – Passo a Passo Online | Sudoku Toki',
    description:
      'Resolver sudoku passo a passo: digite qualquer jogo e veja a solução com a explicação de cada técnica usada. Grátis, instantâneo e privado.',
    h1: 'Resolvedor de Sudoku',
    lead: 'Digite qualquer sudoku e veja como ele é resolvido, uma técnica de cada vez.',
    intro: [
      'Preencha os números que você conhece e toque em Resolver. Primeiro o resolvedor comprova que o seu sudoku tem exatamente uma solução e depois o resolve como uma pessoa faria, dizendo o nome de cada técnica usada.',
      'Se o jogo exigir uma lógica além das nossas dez técnicas, as células restantes são completadas por uma busca e aparecem claramente identificadas.',
    ],
    labels: {
      gridLabel: 'Grade para digitar o sudoku',
      cellLabel: 'Linha {row}, coluna {col}',
      solve: 'Resolver',
      clear: 'Limpar',
      example: 'Carregar exemplo',
      importLabel: 'Cole um sudoku em 81 caracteres',
      importButton: 'Importar',
      importError: 'Cole exatamente 81 caracteres, usando 1–9 para os números e 0 ou ponto para os espaços vazios.',
      invalid: 'Alguns números quebram as regras: o mesmo número aparece duas vezes em uma linha, coluna ou bloco.',
      noSolution: 'Este sudoku não tem solução. Confira os números digitados.',
      multiple: 'Este sudoku tem mais de uma solução. Uma delas aparece abaixo.',
      solved: 'Resolvido. Aqui estão a solução e os passos.',
      solutionHeading: 'Solução',
      stepsHeading: 'Passos',
      searchStep: '{count, plural, one {A célula restante foi preenchida} other {As # células restantes foram preenchidas}} por busca, porque nenhuma técnica da lista se aplica.',
      stepPlace: '{technique}: linha {row}, coluna {col} é {digit}.',
      stepEliminate: '{technique}: remova {digits} de {cells}.',
      stepCount: '{count, plural, one {# passo} other {# passos}}',
      showAll: 'Mostrar todos os passos',
      showFewer: 'Mostrar menos passos',
      given: 'Dado',
      found: 'Resolvido',
      cellsList: 'L{row}C{col}',
    },
  },
  printable: {
    title: 'Sudoku para Imprimir – Jogos Grátis | Sudoku Toki',
    description:
      'Sudoku para imprimir grátis, de qualquer nível. Escolha o nível e quantos jogos por página, com as respostas em uma página separada.',
    h1: 'Sudoku para Imprimir',
    lead: 'Sudoku para imprimir em quatro níveis: escolha o nível, defina quantos jogos quer e imprima uma folha limpa.',
    intro: [
      'Cada folha é montada para papel A4 e Carta, com grades grandes e de alto contraste. Ative a opção de respostas para imprimir uma página de gabarito depois dos jogos.',
    ],
    labels: {
      difficulty: 'Dificuldade',
      count: 'Quantidade de jogos',
      solutions: 'Incluir página de respostas',
      generate: 'Criar folha',
      print: 'Imprimir',
      loading: 'Carregando jogos…',
      error: 'Não foi possível carregar os jogos. Verifique sua conexão e tente de novo.',
      puzzleTitle: 'Jogo {number}',
      solutionsTitle: 'Respostas',
      sheetHeading: '{site} · {difficulty}',
      gridLabel: 'Sudoku {number}',
    },
  },
  about: {
    title: 'Sobre o Sudoku Toki | Sudoku Toki',
    description: 'Por que o Sudoku Toki existe, como os jogos são criados e classificados e o que o site faz (e não faz) com os seus dados.',
    h1: 'Sobre o Sudoku Toki',
    sections: [
      {
        heading: 'O que é este site',
        paragraphs: [
          'O Sudoku Toki é um site de sudoku rápido e gratuito. Não tem cadastro, nem pop-ups, nem espera para carregar um jogo. Tudo roda no seu navegador, e as páginas são simples arquivos estáticos.',
        ],
      },
      {
        heading: 'Como os jogos são criados',
        paragraphs: [
          'Cada sudoku foi gerado antecipadamente por um programa que remove números de uma grade completa, um de cada vez, e só mantém a remoção se o jogo continuar com exatamente uma solução. Depois, um segundo programa classifica cada jogo resolvendo-o como uma pessoa faria e registrando a técnica mais difícil de que precisou.',
          'Por isso a dificuldade de um jogo diz o que você precisará saber, e não apenas com quantos números você começa. A biblioteca tem dois mil jogos para cada um dos quatro níveis.',
        ],
      },
      {
        heading: 'Idiomas e acessibilidade',
        paragraphs: [
          'O site está disponível em inglês, japonês, alemão, francês e português do Brasil, cada um escrito para leitores nativos, e não traduzido palavra por palavra. O tabuleiro pode ser jogado só com o teclado, e cada célula informa linha, coluna e valor aos leitores de tela.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Política de Privacidade | Sudoku Toki',
    description: 'Como o Sudoku Toki trata os dados: o que fica no seu dispositivo, como funcionam os anúncios e cookies do Google AdSense e as suas escolhas.',
    h1: 'Política de Privacidade',
    updated: 'Última atualização: 1 de dezembro de 2026',
    sections: [
      {
        heading: 'Resumindo',
        paragraphs: [
          'O Sudoku Toki não tem contas, nunca pede informações pessoais e os seus jogos ficam no seu navegador. Para manter o site gratuito, mostramos anúncios do Google AdSense e usamos o Google Tag Manager para medir o uso de forma anônima. Esses serviços do Google podem usar cookies e tecnologias semelhantes, como explicado abaixo.',
        ],
      },
      {
        heading: 'O que fica guardado no seu dispositivo',
        paragraphs: [
          'Para salvar o seu jogo e as suas estatísticas, o site usa o armazenamento local do navegador. Isso inclui o sudoku atual, as anotações, o cronômetro, os melhores tempos, o número de vitórias, a sequência diária e a escolha de tema. Esses dados nunca saem do seu dispositivo, e você pode apagá-los quando quiser limpando os dados do site no navegador.',
          'Se o navegador bloquear o armazenamento local, o jogo continua funcionando, mas o progresso se perde ao fechar a página.',
        ],
      },
      {
        heading: 'Uso offline',
        paragraphs: [
          'O site pode ser instalado como um aplicativo. Para isso, o navegador guarda no cache uma cópia das páginas e dos arquivos de jogos que você abriu, para que funcionem sem conexão.',
        ],
      },
      {
        heading: 'Hospedagem',
        paragraphs: [
          'O site é hospedado na Vercel. Como qualquer provedor de hospedagem, a Vercel processa dados técnicos das requisições, como endereços IP, para entregar e proteger o site. Isso é regido pela política de privacidade da própria Vercel, e nós não usamos essas informações.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Página não encontrada | Sudoku Toki',
    description: 'A página que você procurava não existe.',
    h1: 'Página não encontrada',
    text: 'Não encontramos essa página. Ela pode ter mudado de lugar, ou o endereço tem algum erro de digitação.',
    link: 'Jogar sudoku',
  },
  strategyIndex: {
    title: 'Estratégias de Sudoku – Todas as Técnicas | Sudoku Toki',
    description:
      'Aprenda todas as técnicas de sudoku, do único nu ao Swordfish. Guias passo a passo com diagramas, do fácil ao especialista.',
    h1: 'Estratégias de Sudoku',
    lead: 'Dez técnicas, da primeira que todo jogador aprende aos padrões em que os especialistas confiam. Cada guia tem um diagrama e um exemplo prático.',
    levelHeadings: {
      easy: 'Técnicas fáceis',
      medium: 'Técnicas médias',
      hard: 'Técnicas difíceis',
      expert: 'Técnicas de especialista',
    },
  },
};
