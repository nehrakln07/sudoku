/**
 * Textos longos dos guias: a central de estratégias, os dez guias de técnicas, as páginas de regras e
 * de resolvedor, o glossário, a explicação dos níveis de dificuldade e os textos extras de "Sobre" e de outras páginas.
 *
 * Números nunca são escritos aqui. Tudo o que é contado (quantos jogos exigem uma técnica, quantas pistas
 * tem um nível, os tabuleiros dos exemplos práticos) é calculado a partir da biblioteca de jogos por
 * scripts/technique-stats.ts e preenchido nos {marcadores} na hora da publicação.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Última atualização: {date}',
    nav: { glossary: 'Glossário', levels: 'Níveis de dificuldade' },
    whenToUse: 'Quando usar',
    howToSpot: 'Como identificar',
    whyItWorks: 'Por que funciona',
    tips: 'Dicas para achar mais rápido',
    mistakes: 'Erros comuns',
    faq: 'Perguntas frequentes',
    keepLearning: 'Continue aprendendo',
    compareHeading: 'Comparação: {technique} e {other}',
    dataHeading: 'Com que frequência os nossos jogos exigem esta técnica',
    exampleHeading: 'Exemplo prático em um tabuleiro real',
    practiceLink: 'Exercícios: {technique}',
    lessonLink: 'Fazer a lição: {technique}',
    hubLink: 'Todas as estratégias de sudoku',
    solverLink: 'Abrir o resolvedor passo a passo',
    glossaryLink: 'Glossário de sudoku',
    levelsLink: 'Como funcionam os níveis de dificuldade',
    relatedHeading: 'Duas técnicas relacionadas',
    stepName: 'Passo {n}',
    table: {
      feature: 'Característica',
      cells: 'Células envolvidas',
      level: 'Nível de dificuldade',
      share: 'Nossos jogos que usam esta técnica',
      effect: 'O que ela faz',
    },
    example: {
      intro:
        'Esta é uma posição real do jogo {puzzle} da nossa biblioteca. {filled} das 81 células estão preenchidas e {empty} ainda estão vazias.',
      diagramLabel: 'Tabuleiro de sudoku do jogo {puzzle} mostrando o padrão desta técnica',
      caption: 'As células destacadas formam o padrão. Os candidatos riscados são os que a técnica remove.',
      cellsLead: 'Candidatos nas células que importam:',
      cellCandidates: '{cell}: {digits}',
      resultPlace: 'Resultado: {cell} é {digit}.',
      resultEliminate: 'Resultado: estes candidatos são removidos: {list}.',
      eliminated: '{cell} (perde {digits})',
    },
    data: {
      summary:
        'Dos {total} jogos da nossa biblioteca, {used} ({percent}) usam a técnica {technique} ao menos uma vez no caminho até a solução.',
      hardest: 'Em {count} deles, ela é a técnica mais difícil de que o jogo precisa.',
      levelColumn: 'Nível',
      puzzlesColumn: 'Jogos',
      useColumn: 'Usam',
      shareColumn: 'Parcela',
      hardestColumn: 'Exigem como a mais difícil',
      note: 'Uma técnica é contada quando o nosso resolvedor, que sempre escolhe primeiro o passo mais simples disponível, a aplica ao menos uma vez. Um padrão que está no tabuleiro, mas não é necessário, não conta. Estes números são recalculados a partir dos arquivos de jogos toda vez que o site é publicado.',
    },
    techniqueFooter: {
      practiceIntro: 'Tente você mesmo em posições reais:',
      relatedIntro: 'Técnicas que funcionam bem em conjunto com ela:',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Estratégias de Sudoku: 10 Técnicas e Truques Explicados',
    description:
      'Estratégias de sudoku do único nu ao Swordfish, em ordem de dificuldade. Cada técnica tem exemplo prático, comparação e dados reais.',
    h1: 'Guia de Estratégias de Sudoku',
    definition:
      'Estratégia de sudoku é o conjunto de técnicas lógicas que permitem preencher todas as células sem chutar. Comece pelos únicos, que colocam um número direto, passe para truques de eliminação, como os pares e os pares apontadores, e chegue por fim a padrões como o X-Wing, o XY-Wing e o Swordfish. Este guia ordena as dez técnicas por dificuldade.',
    whenHeading: 'Qual técnica usar em cada situação',
    when: [
      'Uma célula ou uma região está quase cheia: procure únicos nus e únicos ocultos.',
      'Você travou e já preencheu as anotações: procure pares nus, pares apontadores e redução bloco-linha.',
      'As anotações estão prontas e o tabuleiro está cheio de células com dois candidatos: procure pares ocultos, trios nus e o XY-Wing.',
      'Um número se repete nas mesmas linhas ou colunas: procure um X-Wing e depois um Swordfish.',
    ],
    orderHeading: 'A ordem para trabalhar',
    order: [
      'Procure únicos nus e ocultos até não sobrar nenhum.',
      'Ligue as anotações ou preencha todos os candidatos à mão.',
      'Procure pares apontadores e redução bloco-linha, que precisam de um número de cada vez.',
      'Procure pares nus e, depois, pares ocultos e trios nus.',
      'Só então procure X-Wings, XY-Wings e Swordfish.',
      'Depois de cada eliminação, volte ao passo 1: pode ter surgido um único.',
    ],
    tableHeading: 'As dez técnicas lado a lado',
    tableName: 'Técnica',
    tableLevel: 'Nível',
    tableCells: 'Células envolvidas',
    tableShare: 'Nossos jogos que usam esta técnica',
    levelIntro: 'Técnicas deste nível:',
    mistakesHeading: 'Erros comuns de estratégia',
    mistakes: [
      'Chutar em vez de eliminar. Todo jogo daqui pode ser resolvido só com lógica, então chutar nunca é preciso.',
      'Pular para padrões avançados antes de terminar a varredura fácil. Um único esquecido custa mais tempo do que qualquer asa.',
      'Deixar as anotações ficarem desatualizadas. Um candidato antigo faz aparecer padrões que não existem e esconde os que existem.',
      'Tomar o nome de uma técnica como se fosse a regra dela. Confira se os números e as células realmente batem antes de remover qualquer coisa.',
    ],
    faqHeading: 'Perguntas frequentes',
    faq: [
      {
        question: 'Qual é a melhor estratégia para resolver sudoku?',
        answer:
          'Procure primeiro os únicos, ligue as anotações quando eles acabarem e depois busque eliminações: pares apontadores e redução bloco-linha, depois pares e trios, depois asas e peixes. Sempre volte a procurar únicos depois de cada eliminação.',
      },
      {
        question: 'Existem truques de sudoku que sempre funcionam?',
        answer:
          'Nenhum truque sozinho resolve todos os jogos, mas a ordem importa. Uma varredura rápida de um número de cada vez acha únicos ocultos, e as técnicas desta página cobrem tudo o que os nossos jogos exigem, então nenhum pede chute.',
      },
      {
        question: 'Qual técnica devo aprender depois dos únicos?',
        answer:
          'Aprenda o par apontador. Ele precisa de um número de cada vez, destrava muitos jogos médios e prepara você para a redução bloco-linha e para o par nu.',
      },
      {
        question: 'Preciso das dez técnicas para resolver um jogo?',
        answer:
          'Não nos jogos fáceis e médios. Os fáceis só pedem os dois únicos, e os médios acrescentam pares e truques de linha. Os difíceis e os de especialista exigem o restante, e a tabela de dados desta página mostra quantos jogos usam cada técnica.',
      },
    ],
    practiceLink: 'Praticar exercícios de técnicas',
    learnLink: 'Seguir as lições guiadas',
  },

  rules: {
    title: 'Regras do Sudoku: Como Jogar para Iniciantes',
    description:
      'As regras do sudoku em um minuto: como jogar, como achar a primeira jogada e um exemplo prático em um tabuleiro real, com referências de células.',
    h1: 'Como Jogar Sudoku: as Regras',
    definition:
      'O sudoku se joga em uma grade de 9×9 dividida em nove blocos de 3×3. As regras são simples: preencha cada célula vazia com um número de 1 a 9 de modo que cada linha, cada coluna e cada bloco tenha todos os números exatamente uma vez. Não é preciso fazer conta, e todo jogo daqui tem uma única solução.',
    glanceHeading: 'As regras num relance',
    glance: [
      'Toda linha contém os números de 1 a 9 exatamente uma vez.',
      'Toda coluna contém os números de 1 a 9 exatamente uma vez.',
      'Todo bloco de 3×3 contém os números de 1 a 9 exatamente uma vez.',
    ],
    stepsHeading: 'Como achar a sua primeira jogada',
    exampleHeading: 'Sua primeira jogada, em um tabuleiro real',
    levelsHeading: 'O que cada nível de dificuldade pede de você',
    levelsIntro:
      'As regras nunca mudam entre os níveis. O que muda é a técnica de que você precisa e o quanto o jogo já entrega no começo.',
    levelsTable: { level: 'Nível', techniques: 'Técnica mais difícil exigida', givens: 'Números dados no início' },
    givensRange: 'de {min} a {max}',
    mistakesHeading: 'Erros comuns de iniciantes',
    mistakes: [
      'Chutar. Se estiver em dúvida, procure uma célula ou região em que só uma coisa é possível, ou use o botão de dica.',
      'Repetir um número em um bloco. Muita gente confere linhas e colunas e se esquece do bloco.',
      'Tratar o sudoku como aritmética. Os números são só símbolos, e somas nunca importam.',
      'Digitar números sem anotações em um jogo mais difícil. As anotações a lápis são o que deixa as técnicas seguintes visíveis.',
    ],
    faqExtra: [
      {
        question: 'Todo sudoku tem uma única solução?',
        answer:
          'Um jogo bem feito tem. Todo jogo deste site tem exatamente uma solução, que comprovamos quando o jogo é gerado e conferimos de novo toda vez que o site é publicado.',
      },
      {
        question: 'Algum dia preciso chutar no sudoku?',
        answer:
          'Aqui, não. Todo jogo deste site pode ser completado com as dez técnicas dos nossos guias de estratégia, então tentativa e erro nunca é necessária.',
      },
    ],
    practiceLink: 'Jogar um sudoku fácil',
    strategyLink: 'Conhecer as técnicas por trás das dicas',
  },

  solver: {
    title: 'Resolvedor de Sudoku com Explicação Passo a Passo',
    description:
      'Digite qualquer sudoku e veja-o resolvido uma técnica de cada vez, com cada passo explicado. Grátis, instantâneo e nada sai do seu dispositivo.',
    h1: 'Resolver Sudoku: Resolvedor com Explicação de Cada Passo',
    definition:
      'Um resolvedor de sudoku encontra a resposta do jogo que você digita. Este também explica cada passo: ele resolve como uma pessoa faria, dizendo o nome da técnica por trás de cada jogada, como um único nu ou um X-Wing, e mostrando exatamente quais células estão envolvidas. Ele roda no seu navegador, então o seu jogo continua privado.',
    whenHeading: 'Quando usar o resolvedor',
    when: [
      'Você travou em um jogo de livro ou jornal e quer entender a próxima jogada, e não só ver a resposta.',
      'Você quer conferir se um jogo que digitou tem exatamente uma solução.',
      'Você está aprendendo técnicas e quer vê-las aplicadas em uma grade real.',
      'Você quer descobrir o quanto um jogo é difícil de verdade.',
    ],
    spotHeading: 'Como usar',
    spot: [
      'Digite na grade os números que você conhece ou cole os 81 caracteres, com 0 ou ponto para as células vazias.',
      'Toque em Resolver. O resolvedor primeiro confere se o jogo tem exatamente uma solução.',
      'Leia os passos em ordem. Cada um diz a técnica e as células que ela usa.',
      'Se você só precisa de uma jogada, pare depois do primeiro passo e faça-o você mesmo.',
      'Se o resolvedor disser que o jogo exige mais do que as nossas dez técnicas, as células restantes são completadas por uma busca e aparecem identificadas como tal.',
    ],
    exampleHeading: 'Como é um passo',
    compareHeading: 'Resolvedor passo a passo comparado com um que só dá a resposta',
    compareTable: {
      feature: 'Pergunta',
      ours: 'Este resolvedor',
      plain: 'Resolvedor que só dá a resposta',
      rows: [
        { label: 'Mostra a resposta', ours: 'Sim', plain: 'Sim' },
        { label: 'Explica cada passo', ours: 'Sim, em linguagem simples', plain: 'Não' },
        { label: 'Diz a técnica usada', ours: 'Sim', plain: 'Não' },
        { label: 'Confere se o jogo tem uma só solução', ours: 'Sim, antes de resolver', plain: 'Às vezes' },
        { label: 'Avisa quando a lógica acaba', ours: 'Sim, os passos de busca são identificados', plain: 'Não' },
      ],
    },
    dataHeading: 'As técnicas que o resolvedor sabe nomear',
    dataIntro:
      'Todos os {total} jogos da nossa biblioteca são resolvidos pelo resolvedor passo a passo usando só as técnicas abaixo, sem chute. A tabela mostra quantos deles usam cada técnica ao menos uma vez.',
    dataTable: { technique: 'Técnica', puzzles: 'Jogos que a usam', share: 'Parcela da biblioteca' },
    mistakesHeading: 'Erros comuns ao digitar um jogo',
    mistakes: [
      'Errar um número dado. Um único número errado costuma deixar o jogo sem solução, e o resolvedor avisa.',
      'Esquecer um número ao copiar de um jornal. Um jogo com poucas pistas pode ter muitas soluções.',
      'Esperar uma resposta única de um jogo com várias soluções. O resolvedor avisa em vez de escolher uma.',
      'Digitar candidatos como se fossem números dados. Só números fixos entram na grade, e não anotações.',
    ],
    faqHeading: 'Perguntas frequentes',
    faq: [
      {
        question: 'Como funciona um resolvedor de sudoku passo a passo?',
        answer:
          'Ele procura a jogada lógica mais simples disponível, aplica e repete. Cada jogada é nomeada e explicada, então você vê o mesmo raciocínio que uma pessoa usaria, e não uma busca por força bruta.',
      },
      {
        question: 'O meu jogo é enviado para um servidor?',
        answer:
          'Não. O resolvedor roda no seu navegador e nada do que você digita é enviado. O site nem tem servidor próprio.',
      },
      {
        question: 'O que acontece se o jogo não tem solução ou tem mais de uma?',
        answer:
          'O resolvedor confere isso primeiro. Se não há solução, ou há mais de uma, ele avisa em vez de chutar, porque um jogo com várias soluções não é um sudoku bem feito.',
      },
      {
        question: 'Posso usar o resolvedor com um jogo de uma foto?',
        answer:
          'Pode. A página Jogar qualquer sudoku lê a foto de uma grade impressa no seu navegador, deixa você corrigir qualquer número que ela não tenha certeza e depois permite jogar o sudoku ou pedir dicas.',
      },
    ],
    importLink: 'Jogar qualquer sudoku a partir de uma foto ou link',
    strategyLink: 'Conhecer as técnicas que ele nomeia',
  },

  glossary: {
    title: 'Glossário de Sudoku: Termos que Todo Jogador Deve Conhecer',
    description:
      'Definições claras dos termos do sudoku: candidato, região, único nu, X-Wing, célula bivalente e mais, cada uma com um link que você pode compartilhar.',
    h1: 'Glossário de Sudoku',
    definition:
      'Este glossário define as palavras usadas nos guias de sudoku, do próprio tabuleiro (célula, linha, bloco) às técnicas de resolução (único nu, X-Wing, Swordfish). Cada verbete é um parágrafo curto com o seu próprio link, para você compartilhar a definição exata de que precisa. Os termos que têm guia completo levam até ele.',
    jumpLabel: 'Ir para um termo',
    readGuide: 'Ler o guia',
    termSetName: 'Glossário de sudoku',
    terms: [
      { id: 'cell', term: 'Célula', definition: 'Um dos 81 quadrados da grade do sudoku. Uma célula guarda um número de 1 a 9 ou está vazia. As células são nomeadas por linha e coluna, então L4C7 é a célula da linha 4, coluna 7.' },
      { id: 'row', term: 'Linha', definition: 'Uma fileira horizontal de nove células. Cada linha deve conter todos os números de 1 a 9 exatamente uma vez. As linhas são numeradas de 1 a 9, de cima para baixo.' },
      { id: 'column', term: 'Coluna', definition: 'Uma fileira vertical de nove células. Cada coluna deve conter todos os números de 1 a 9 exatamente uma vez. As colunas são numeradas de 1 a 9, da esquerda para a direita.' },
      { id: 'box', term: 'Bloco', definition: 'Um dos nove quadrados de 3×3 que formam a grade, também chamado de caixa ou quadrante. Cada bloco deve conter todos os números de 1 a 9 exatamente uma vez. Os blocos são numerados de 1 a 9, da esquerda para a direita e de cima para baixo.' },
      { id: 'unit', term: 'Região', definition: 'Uma linha, uma coluna ou um bloco. Toda região tem nove células e deve conter cada número uma vez, e é por isso que a maioria das técnicas é descrita como agindo dentro de uma região. Uma grade tem 27 regiões.' },
      { id: 'peers', term: 'Células vizinhas', definition: 'As células que dividem linha, coluna ou bloco com uma célula dada, e que por isso “enxergam” essa célula. Toda célula tem 20 vizinhas. Um número colocado em uma célula é descartado em todas as suas vizinhas.' },
      { id: 'given', term: 'Número dado', definition: 'Um número impresso no tabuleiro quando o jogo começa, também chamado de pista. Os números dados não podem ser mudados. Os jogos mais fáceis tendem a começar com mais pistas, mas a dificuldade vem das técnicas exigidas.' },
      { id: 'candidate', term: 'Candidato', definition: 'Um número que ainda poderia ir, sem quebrar as regras, em uma célula vazia, considerando os números já colocados na linha, na coluna e no bloco dela. As técnicas funcionam removendo candidatos até sobrar só um.' },
      { id: 'notes', term: 'Anotações', definition: 'Números pequenos escritos em uma célula para registrar os candidatos que sobraram, também chamados de anotações a lápis. As anotações deixam visíveis técnicas de eliminação como pares e peixes. As anotações automáticas as preenchem para você.' },
      { id: 'placement', term: 'Colocação', definition: 'Escrever um número definitivo em uma célula. Os únicos levam a colocações, enquanto a maioria das outras técnicas leva a eliminações que preparam uma colocação posterior.' },
      { id: 'elimination', term: 'Eliminação', definition: 'Remover um candidato de uma célula porque o número não pode ir ali. A maioria das técnicas avançadas não coloca números direto. Elas eliminam candidatos até aparecer um único.' },
      { id: 'naked-single', term: 'Único nu', definition: 'Uma célula vazia com só um candidato sobrando. O número tem de ir ali. É a técnica mais básica, e se acha olhando para uma única célula e para as suas vizinhas.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Único oculto', definition: 'Um número que só tem uma célula possível em uma linha, coluna ou bloco. A célula pode até listar outros candidatos, mas o número não tem outro lugar para ir nessa região.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Par nu', definition: 'Duas células de uma região que têm exatamente os mesmos dois candidatos. Esses números pertencem a essas duas células, então são removidos das outras células da região.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Trio nu', definition: 'Três células de uma região cujos candidatos, juntos, são apenas três números. Os três números pertencem a essas células, então são removidos do resto da região.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Par oculto', definition: 'Dois números que só podem ir nas mesmas duas células de uma região. Essas células não podem conter mais nada, então os outros candidatos delas são removidos.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Par apontador', definition: 'Um número cujos candidatos em um bloco ficam todos em uma linha ou coluna. O número é removido do resto dessa linha fora do bloco. Com três células, é um trio apontador.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Redução bloco-linha', definition: 'Um número cujos candidatos em uma linha ou coluna ficam todos em um bloco. O número é removido do resto desse bloco. É a imagem espelhada de um par apontador.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Candidatos travados', definition: 'O nome comum para o par apontador e a redução bloco-linha juntos. Um candidato fica travado quando um bloco e uma linha se sobrepõem de modo que o número tem de estar na sobreposição.' },
      { id: 'x-wing', term: 'X-Wing', definition: 'Um retângulo de um número em duas linhas e duas colunas. Se o número só tem duas células em cada uma de duas linhas, e elas ficam nas mesmas duas colunas, ele é removido do resto dessas colunas.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Swordfish', definition: 'Um padrão de peixe para um número em três linhas e três colunas. Se três linhas têm o número só nas mesmas três colunas, ele é removido do resto dessas colunas.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Peixe (fish)', definition: 'A família de padrões que inclui o X-Wing (tamanho dois), o Swordfish (tamanho três) e o jellyfish (tamanho quatro). Um peixe usa um número, um conjunto de linhas-base e o mesmo tanto de linhas de cobertura.' },
      { id: 'xy-wing', term: 'XY-Wing', definition: 'Três células com dois candidatos: um pivô com X e Y e duas pinças, uma com X e Z e outra com Y e Z. Z é removido de toda célula que enxerga as duas pinças.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-Wing', definition: 'Uma variação do XY-Wing em que o pivô tem três candidatos, X, Y e Z. Z é removido das células que enxergam o pivô e as duas pinças. O resolvedor deste site não precisa dela.' },
      { id: 'bivalue-cell', term: 'Célula bivalente', definition: 'Uma célula vazia com exatamente dois candidatos. As células bivalentes são as peças do XY-Wing e são bons pontos de partida para procurar asas.' },
      { id: 'pivot', term: 'Pivô', definition: 'A célula central de um XY-Wing, que tem os dois números X e Y. Cada uma das duas pinças divide com o pivô um desses números.' },
      { id: 'pincer', term: 'Pinça', definition: 'Uma das duas células externas de um XY-Wing. Cada pinça enxerga o pivô e tem um dos números do pivô mais o número em comum Z.' },
      { id: 'base-line', term: 'Linha-base', definition: 'Em um padrão de peixe, uma das linhas (ou colunas) que tem o número em um conjunto limitado de posições. As linhas-base decidem a quais linhas de cobertura o número fica restrito.' },
      { id: 'cover-line', term: 'Linha de cobertura', definition: 'Em um padrão de peixe, uma das colunas (ou linhas) em que caem os candidatos das linhas-base. O número é removido das linhas de cobertura fora das linhas-base.' },
      { id: 'house', term: 'House (região)', definition: 'Outro nome para uma região: uma linha, uma coluna ou um bloco. Alguns autores de sudoku dizem “house”, outros dizem “unidade” ou simplesmente região.' },
      { id: 'unique-solution', term: 'Solução única', definition: 'Um sudoku bem feito tem exatamente uma forma válida de ser completado. Todo jogo deste site foi comprovado como tendo uma, e a solução é conferida de novo a cada publicação.' },
      { id: 'guessing', term: 'Chute', definition: 'Tentar um número sem motivo lógico para ver o que acontece, também chamado de tentativa e erro ou bifurcação. Nossos jogos são feitos para que chutar nunca seja necessário.' },
      { id: 'backtracking', term: 'Backtracking', definition: 'Um método de computador que tenta números em ordem e os desfaz quando falham. Sempre acha a resposta, mas não a explica em termos humanos. Só o usamos para comprovar que um jogo tem uma única solução.' },
      { id: 'human-solver', term: 'Resolvedor ao estilo humano', definition: 'Um resolvedor que aplica as técnicas que uma pessoa usaria, sempre escolhendo primeiro o passo mais simples disponível. Nós o usamos para classificar os jogos e para alimentar as dicas e o resolvedor passo a passo.' },
      { id: 'difficulty-rating', term: 'Classificação de dificuldade', definition: 'A técnica mais difícil de que um jogo precisa. Neste site, o fácil exige únicos, o médio acrescenta pares e truques de linha, o difícil acrescenta pares ocultos, trios e X-Wing, e o especialista acrescenta XY-Wing e Swordfish.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Quantidade de pistas', definition: 'O número de pistas com que um jogo começa. É um indicador fraco de dificuldade, porque um jogo com poucas pistas ainda pode ser resolvido com técnicas simples.' },
      { id: 'daily-puzzle', term: 'Sudoku diário', definition: 'Um jogo por dia, igual para todos os jogadores. A dificuldade segue o dia da semana, e vencer no próprio dia aumenta a sua sequência.', link: '/daily/' },
      { id: 'streak', term: 'Sequência diária', definition: 'O número de dias seguidos em que você completou o sudoku diário. Ela fica guardada apenas no seu dispositivo.' },
      { id: 'auto-notes', term: 'Anotações automáticas', definition: 'Uma opção do jogo que preenche todos os candidatos e os mantém atualizados enquanto você joga. Poupa o trabalho de contabilidade para você se concentrar em achar padrões.' },
    ],
  },

  levels: {
    title: 'Níveis de Dificuldade do Sudoku: Como Classificamos',
    description:
      'Como o Sudoku Toki classifica os jogos: fácil, médio, difícil e especialista são definidos pelas técnicas exigidas, e não pelos números dados.',
    h1: 'Níveis de Dificuldade do Sudoku Explicados',
    definition:
      'Os níveis do sudoku dizem o quanto um jogo é difícil de resolver por lógica. Aqui, o nível é a técnica mais difícil que o jogo exige: o fácil pede só únicos, o médio acrescenta pares e truques de linha, o difícil, pares ocultos, trios e X-Wing, e o especialista, XY-Wing e Swordfish. Nunca é a quantidade de pistas.',
    howHeading: 'Como um jogo recebe a sua classificação',
    how: [
      'Um programa monta uma grade completa e remove números um de cada vez, mantendo a remoção só se o jogo continuar com exatamente uma solução.',
      'Um segundo programa resolve então o jogo como uma pessoa faria, sempre escolhendo a técnica mais simples disponível. Ele registra todas as técnicas que usa.',
      'A técnica mais difícil dessa lista decide o nível. Um jogo que só pede únicos é fácil. Um que pede um X-Wing é difícil. Um que pede um Swordfish ou um XY-Wing é de especialista.',
      'Os jogos que o resolvedor não consegue terminar com as nossas dez técnicas são descartados, então nenhum jogo exige chute.',
    ],
    tableHeading: 'Os quatro níveis num relance',
    table: {
      level: 'Nível',
      techniques: 'Técnicas exigidas',
      givens: 'Números dados no início',
      puzzles: 'Jogos na biblioteca',
    },
    perLevel: {
      easy: 'Únicos nus e únicos ocultos',
      medium: 'Acrescenta pares nus, pares apontadores e redução bloco-linha',
      hard: 'Acrescenta pares ocultos, trios nus e o X-Wing',
      expert: 'Acrescenta o XY-Wing e o Swordfish',
    },
    givensRange: 'de {min} a {max}',
    whoHeading: 'Qual nível combina com você',
    who: [
      'Fácil: você está começando no sudoku ou quer um jogo relaxante que não precisa de anotações.',
      'Médio: você conhece as regras e os dois únicos e quer começar a usar anotações e eliminações.',
      'Difícil: você está à vontade com os pares e quer conhecer pares ocultos, trios e X-Wings.',
      'Especialista: você gosta de longas cadeias de lógica e não se importa de procurar asas e peixes.',
    ],
    notHeading: 'O que não define o nível',
    not: [
      'A quantidade de pistas, sozinha. Os nossos jogos mais fáceis até começam com mais números em média, mas o nível vem das técnicas que o jogo exige, e não de o quanto a grade parece cheia.',
      'O tempo que leva para resolver. O tempo depende de você tanto quanto do jogo.',
      'Simetria ou aparência. Uma grade com cara arrumada não é uma grade mais fácil.',
    ],
    faqHeading: 'Perguntas frequentes',
    faq: [
      {
        question: 'Como o Sudoku Toki decide se um jogo é fácil ou difícil?',
        answer:
          'Um resolvedor que se comporta como uma pessoa resolve cada jogo e registra a técnica mais difícil de que precisa. Essa técnica decide o nível, então a classificação de um jogo diz o que você precisará saber, e não quantos números vêm impressos.',
      },
      {
        question: 'Um jogo difícil algum dia exige chute?',
        answer:
          'Não. Os jogos que o resolvedor não consegue terminar com as nossas dez técnicas nomeadas são descartados durante a geração, e a verificação é repetida toda vez que o site é publicado.',
      },
      {
        question: 'Por que vocês não classificam pela quantidade de pistas?',
        answer:
          'A quantidade de pistas é um indicador fraco em geral: jogos com o mesmo número de pistas podem variar muito nas técnicas que exigem. Classificar pela técnica é um guia mais honesto do que é resolver o jogo.',
      },
      {
        question: 'Posso ver quais técnicas um jogo exige?',
        answer:
          'Pode. Cada página de jogo tem uma lista recolhida chamada “Técnicas que este sudoku exige”. Ela vem recolhida porque é um spoiler.',
      },
    ],
    strategyLink: 'Conhecer as técnicas por trás de cada nível',
  },

  about: {
    whoHeading: 'Quem faz este site',
    who: [
      'O Sudoku Toki é um projeto independente. Não é mantido por uma editora nem por uma rede de publicidade, e os guias, o gerador de jogos e o próprio site são construídos juntos em um só projeto.',
      'O site não tem contas, e os seus jogos ficam no seu navegador. Ele é gratuito e se mantém com anúncios do Google AdSense, que nunca aparecem dentro do tabuleiro nem na seção Crianças.',
    ],
    guaranteeHeading: 'A garantia de zero chute',
    guarantee: [
      'Todo jogo pode ser terminado usando só as dez técnicas nomeadas dos nossos guias de estratégia, então nenhum precisa de tentativa e erro. Um resolvedor que aplica essas técnicas é executado na biblioteca inteira toda vez que o site é publicado, e a publicação para se um único jogo falhar.',
      'Na última contagem, essa verificação cobriu {total} jogos, e todos os {solved} foram terminados só com lógica.',
    ],
    contactHeading: 'Contato',
    contact: 'Dúvidas, correções e ideias são bem-vindas. Use a nossa página de {link} para falar com a gente.',
    contactLinkText: 'contato',
    contactLabel: 'Contato',
  },

  extras: {
    kids: [
      {
        heading: 'Por que o sudoku funciona para crianças',
        paragraphs: [
          'O sudoku para crianças é uma introdução suave ao raciocínio lógico. O tabuleiro de 4×4 tem só quatro números e quatro blocos pequenos, então a criança enxerga o jogo inteiro de uma vez. O de 6×6 traz um pouco mais para guardar na cabeça e é um bom próximo passo.',
          'Não é preciso ler nem fazer conta. A criança só coloca cada número de modo que ele nunca se repita em uma linha, coluna ou bloco. Quando um número não cabe, o jogo explica o motivo em palavras simples, em vez de marcar como errado.',
        ],
      },
      {
        heading: 'Dicas para pais e professores',
        paragraphs: [
          'Deixe a criança começar pelo tabuleiro de 4×4 e achar uma casa em que só cabe um número. Peça que explique como sabe, porque dizer o motivo em voz alta é onde o aprendizado acontece. Não há cronômetro, então não há pressa nem pressão.',
          'Quando os tabuleiros de 4×4 ficarem fáceis, passe para o 6×6. Se a criança gostar, o jogo completo de 9×9 começa no nível fácil, junto com o guia de como jogar.',
        ],
      },
    ],
    printable: [
      {
        heading: 'Como funcionam os sudokus para imprimir',
        paragraphs: [
          'As folhas de sudoku para imprimir são feitas para ficar claras no papel: números grandes, linhas grossas nos blocos e bastante espaço para anotações a lápis. Você escolhe quantos jogos vão em cada página, de um jogo grande a seis pequenos, e imprime as respostas separadamente.',
          'Cada nível tem um pacote semanal de doze jogos, que muda toda semana, e a página daqui cria uma folha personalizada de jogos aleatórios quando você quiser. Todo jogo tem exatamente uma solução e não exige chute, igual aos jogos que você joga na tela.',
        ],
      },
      {
        heading: 'Dicas de impressão',
        paragraphs: [
          'Use a janela de impressão do navegador e escolha “Ajustar à página” ou escala de 100%. Desative cabeçalhos e rodapés para uma folha limpa. A impressão em preto e branco funciona bem, porque o layout não depende de cor.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: 'O “sudoko” é o mesmo jogo que o sudoku?',
      answer:
        'É. Muita gente escreve assim quando quer dizer sudoku e chega ao mesmo jogo. É o quebra-cabeça de números de 9×9 em que toda linha, coluna e bloco tem os números de 1 a 9 uma só vez.',
    },
  },
};
