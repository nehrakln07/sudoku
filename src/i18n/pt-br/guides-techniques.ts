/**
 * Guias completos, um por técnica. Tudo o que está aqui trata de como a técnica funciona;
 * todo número das páginas (quantos jogos nossos a usam, o exemplo prático) é calculado na
 * hora da publicação a partir da biblioteca de jogos e nunca é escrito à mão.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Único Nu no Sudoku: Como Achar o Candidato Único',
    description:
      'O que é um único nu no sudoku, como achar um em segundos, com exemplo prático e referências de células, e os erros mais comuns a evitar.',
    h1: 'Único Nu no Sudoku',
    definition:
      'Um único nu, também chamado de candidato único, é uma célula vazia do sudoku que tem só um candidato sobrando, porque todos os outros números já aparecem na linha, na coluna ou no bloco dela. Esse último número tem de ir ali. É a técnica mais básica do sudoku e a que mais se usa para preencher uma grade.',
    whenToUse: [
      'A grade está quase cheia em volta de uma célula, com linha, coluna e bloco que já têm vários números.',
      'Você acabou de colocar um número e quer conferir quais células vizinhas ele afetou.',
      'Você usa anotações e uma célula ficou com uma única anotação.',
      'Você travou em um padrão mais difícil e faz tempo que não olha de novo o básico.',
    ],
    spot: [
      'Escolha uma célula vazia, de preferência uma em que a linha, a coluna e o bloco já estejam cheios.',
      'Liste os números que já estão na linha da célula e depois some os da coluna e os do bloco.',
      'Risque esses números de 1 a 9.',
      'Se sobrar exatamente um número, escreva-o. Se sobrarem dois ou mais, passe para outra célula.',
      'Depois de escrever o número, olhe as 20 células que dividem linha, coluna ou bloco com ele. Cada uma pode ter perdido um candidato e virado um único nu.',
    ],
    why: [
      'O sudoku pede cada número exatamente uma vez em toda linha, coluna e bloco. Uma célula enxerga outras 20: oito na linha, oito na coluna e mais quatro no bloco que não estão na linha nem na coluna. Qualquer número que apareça entre essas 20 está descartado para a célula.',
      'Quando oito números diferentes estão descartados, o nono é o único valor possível. Não há o que comparar nem o que chutar: a célula é decidida pelo que já está no tabuleiro.',
      'O único nu não exige nenhum preparo: basta o tabuleiro à sua frente. Na nossa escala de dificuldade ele fica na base, porque um jogo fácil nunca pede nada mais difícil do que um único nu ou oculto.',
      'Quando você achar únicos nus com rapidez, a próxima habilidade é perceber quando não sobrou nenhum. É a hora de ligar as anotações e procurar únicos ocultos e, depois, eliminações como os pares.',
    ],
    facts: { cells: '1 célula', effect: 'Coloca um número' },
    compare:
      'O único nu olha para uma célula e pergunta quais números ela ainda aceita. O único oculto olha para uma região e pergunta qual célula ainda aceita um número. As duas visões encontram o mesmo tipo de jogada forçada por lados opostos, e é por isso que bons jogadores alternam entre elas.',
    mistakes: [
      'Esquecer um número do bloco. Muita gente confere a linha e a coluna com cuidado e se esquece de que o bloco também descarta números.',
      'Contar um número que é só uma anotação. Só os números colocados descartam outros, nunca as anotações.',
      'Escrever um número sem conferir depois de uma varredura longa. Se o tabuleiro já tem um erro antigo, um “único nu” pode estar errado.',
      'Parar depois de uma jogada. Cada número novo pode criar o próximo único nu em uma célula vizinha.',
    ],
    tips: [
      'Comece pelas células do bloco mais cheio. Quanto mais números um bloco já tem, menos candidatos sobram em cada célula vazia dele.',
      'Olhe número por número, além de célula por célula. Perguntar onde um 7 ainda cabe em um bloco é a visão do único oculto e acha jogadas que a visão por célula deixa passar.',
      'Depois de colocar um número, confira na hora as 20 células vizinhas em vez de recomeçar a busca do topo. Os únicos nus costumam vir em sequência.',
    ],
    faq: [
      {
        question: 'Qual é a diferença entre um único nu e um único oculto?',
        answer:
          'O único nu é uma célula com um só candidato sobrando. O único oculto é um número que só tem uma célula possível em uma linha, coluna ou bloco, mesmo que essa célula ainda tenha outros candidatos. Os dois colocam um número, mas você os acha olhando para coisas diferentes: uma célula no único nu, uma região no único oculto.',
      },
      {
        question: 'Preciso de anotações para achar únicos nus?',
        answer:
          'Não. Dá para achá-los olhando mentalmente a linha, a coluna e o bloco de uma célula. As anotações ajudam, porque uma célula com uma só anotação é um único nu à primeira vista, e a opção de anotações automáticas do jogo as preenche para você.',
      },
      {
        question: 'Dá para resolver um sudoku inteiro só com únicos nus?',
        answer:
          'Alguns jogos bem fáceis, sim. A maioria também exige únicos ocultos, e os mais difíceis pedem técnicas de eliminação, como os pares. Nossos jogos fáceis são feitos para que os únicos sempre bastem.',
      },
      {
        question: 'Por que o resolvedor tenta o único nu primeiro?',
        answer:
          'Porque é a jogada mais simples e nunca precisa de anotações. Um resolvedor que sempre escolhe o passo mais simples classifica o jogo pela técnica mais difícil de que ele realmente precisa, e é assim que definimos os níveis de dificuldade.',
      },
    ],
  },
  'hidden-single': {
    title: 'Único Oculto no Sudoku: Técnica Explicada',
    description:
      'Como achar um único oculto no sudoku: a única célula em que um número ainda cabe em uma linha, coluna ou bloco, com exemplo prático.',
    h1: 'Único Oculto no Sudoku',
    definition:
      'Um único oculto é um número que cabe em apenas uma célula de uma linha, coluna ou bloco, mesmo que essa célula ainda tenha vários candidatos. Como o número precisa aparecer em algum lugar da região, ele tem de ir nessa célula. Os únicos ocultos destravam a maioria dos sudokus fáceis e muitos dos médios.',
    whenToUse: [
      'Falta um número em um bloco, linha ou coluna, e várias cópias desse número já estão em outros pontos do tabuleiro.',
      'A busca por únicos nus parou de achar jogadas.',
      'Você está com as anotações ligadas e um número aparece nas anotações de uma só célula dentro de uma região.',
      'Você quer uma varredura rápida: escolha um número e confira os nove blocos atrás dele.',
    ],
    spot: [
      'Escolha um número, por exemplo o 5, e um bloco que ainda não o tenha.',
      'Ache cada 5 do tabuleiro que divide linha ou coluna com o bloco. Risque essas linhas e colunas dentro do bloco.',
      'Risque também as células do bloco que já estão preenchidas.',
      'Se sobrar exatamente uma célula vazia, o 5 vai nela. Se sobrarem duas ou mais, tente outro bloco ou outro número.',
      'Repita a mesma varredura com linhas e colunas, que pegam únicos ocultos que os blocos deixam escapar.',
    ],
    why: [
      'Toda região precisa conter cada número exatamente uma vez. Se um número foi bloqueado em todas as células de uma região, menos uma, só resta um jeito de dar à região a sua cópia dele.',
      'A célula pode continuar cheia de outros candidatos, e é por isso que o único é “oculto”. Esses outros candidatos não importam: assim que o número é forçado ali, a célula é esse número.',
      'Os únicos ocultos são o principal motivo de os jogos fáceis parecerem diretos. Alguns jogos fáceis desta biblioteca não terminam só com únicos nus, mas únicos nus e ocultos juntos terminam todos.',
      'A técnica também escala bem. Nas anotações, o único oculto aparece como um número que está nas anotações de uma só célula dentro de uma região, e dá para caçá-lo de forma sistemática, sem chute.',
    ],
    facts: { cells: '1 célula de uma linha, coluna ou bloco', effect: 'Coloca um número' },
    compare:
      'O único nu parte de uma célula e descobre que só um número cabe. O único oculto parte de uma região e descobre que só uma célula aceita um número. Uma célula pode ser um único oculto com cinco candidatos, algo que a busca por únicos nus jamais apontaria.',
    mistakes: [
      'Olhar só os blocos. As linhas e as colunas escondem únicos que a visão por bloco não enxerga.',
      'Esquecer que um número colocado bloqueia a linha e a coluna inteiras dentro do bloco, e não só a própria célula.',
      'Dar a varredura por encerrada depois de um número. Números diferentes se escondem em regiões diferentes, então confira os nove.',
      'Confundir as anotações. Um único oculto exige que o número esteja ausente dos candidatos de todas as outras células da região, e não só ausente das suas anotações.',
    ],
    tips: [
      'Comece pelos blocos. Um bloco com três ou quatro cópias de um número em volta costuma ter só uma brecha para ele.',
      'Pegue um número de cada vez e percorra os nove blocos antes de passar ao próximo. Os números que já aparecem bastante no tabuleiro são os mais produtivos.',
      'Se uma linha ou coluna tem só uma célula livre para um número, isso também é um único oculto. Confira as linhas quando a busca por blocos secar.',
    ],
    faq: [
      {
        question: 'Por que se chama único oculto?',
        answer:
          'A célula vencedora ainda tem vários candidatos, então o número certo está escondido entre eles. Você só o vê olhando a região inteira e notando que nenhuma outra célula aceita esse número.',
      },
      {
        question: 'Qual é mais fácil de achar: o único nu ou o único oculto?',
        answer:
          'A maioria dos jogadores acha primeiro os únicos nus, porque envolvem uma só célula. Os únicos ocultos pedem um pouco mais de varredura, mas são igualmente seguros. Quem tem experiência procura únicos ocultos primeiro nos blocos, já que um bloco com três ou quatro linhas e colunas bloqueadas costuma ter uma só brecha.',
      },
      {
        question: 'Os únicos ocultos aparecem em jogos difíceis?',
        answer:
          'Aparecem. Todos os níveis os usam, porque são o jeito mais barato de avançar quando a grade começa a encher. Na nossa biblioteca, a parcela de jogos que os exigem está na tabela desta página, nível por nível.',
      },
      {
        question: 'Um único oculto pode estar errado?',
        answer:
          'Não, se o tabuleiro estiver certo. A técnica só repete uma regra do sudoku. Se um único oculto contradiz outra coisa, algum número anterior foi digitado errado, e a contradição é o sinal para olhar para trás.',
      },
    ],
  },
  'naked-pair': {
    title: 'Par Nu no Sudoku: Guia Passo a Passo',
    description:
      'Aprenda o par nu no sudoku: duas células com os mesmos dois candidatos. Veja como achar um, um exemplo prático e os erros mais comuns.',
    h1: 'Par Nu no Sudoku',
    definition:
      'Um par nu são duas células da mesma linha, coluna ou bloco que contêm exatamente os mesmos dois candidatos e mais nada. Esses dois números têm de preencher essas duas células, então podem ser removidos de todas as outras células da região. O par nu costuma ser a primeira técnica de eliminação que os jogadores aprendem.',
    whenToUse: [
      'Os únicos pararam de funcionar e você já preencheu as anotações da grade inteira.',
      'Uma linha, coluna ou bloco tem várias células vazias e a maioria delas tem só dois ou três candidatos.',
      'Duas células de uma região mostram os mesmos dois números e mais nada.',
      'Uma região em que sobraram poucas células vazias, onde os pares são mais fáceis de ver.',
    ],
    spot: [
      'Preencha todos os candidatos das células vazias ou ligue as anotações automáticas.',
      'Escolha uma linha, coluna ou bloco e procure células com exatamente dois candidatos.',
      'Ache duas delas, na mesma região, com os mesmos dois números, por exemplo 3 e 8.',
      'Remova esses dois números das anotações de todas as outras células da região.',
      'Confira se alguma célula ficou reduzida a um único candidato e olhe as regiões vizinhas atrás de um novo par.',
    ],
    why: [
      'Duas células que só podem conter os números 3 e 8 vão gastar esses dois números entre si. Uma será 3 e a outra será 8, embora você ainda não saiba qual é qual.',
      'A região precisa de um 3 e de um 8, e o par já os reservou. Nenhuma outra célula da região pode ser 3 ou 8, então esses candidatos podem ser apagados com segurança.',
      'O par nu é a primeira técnica que remove candidatos em vez de colocar um número. Essa mudança de mentalidade importa: daqui em diante, avançar quase sempre significa encolher as anotações até aparecer um único.',
      'Ele também apresenta a ideia por trás de toda técnica de subconjuntos. Se n células de uma região só podem conter n números entre si, esses números pertencem a elas. O trio nu e os subconjuntos ocultos são a mesma ideia em outro tamanho.',
    ],
    facts: { cells: '2 células de uma linha, coluna ou bloco', effect: 'Remove 2 números do resto da região' },
    compare:
      'O par nu aparece direto nas anotações: duas células mostram os mesmos dois números e mais nada. O par oculto é o espelho, em que dois números aparecem em só duas células, mas essas células também carregam outros candidatos. O par nu remove números das outras células; o par oculto remove números das próprias células do par.',
    mistakes: [
      'Chamar duas células de par quando elas dividem só um número. As duas precisam ter exatamente os mesmos dois candidatos.',
      'Incluir uma célula com três candidatos. Uma célula do par tem dois e não mais, senão faz parte de outro padrão.',
      'Remover os números das próprias células do par. A eliminação vale só para as outras células da região.',
      'Aplicar o par em duas regiões que só parecem alinhadas. As células precisam dividir uma linha, uma coluna ou um bloco.',
    ],
    tips: [
      'Comece pelas regiões com menos células vazias. Os pares são mais fáceis de ver quando restam só quatro ou cinco células.',
      'Procure antes de tudo as células com dois candidatos e compare cada uma com as outras células de dois candidatos da linha, da coluna e do bloco dela.',
      'Depois de cada par, confira as células que você alterou. Um par nu muitas vezes deixa um único na mesma região.',
    ],
    faq: [
      {
        question: 'O que é um par nu no sudoku?',
        answer:
          'São duas células de uma linha, coluna ou bloco cujos únicos candidatos são os mesmos dois números. Juntas, elas têm de usar os dois números, então você pode apagar esses números das outras células da região.',
      },
      {
        question: 'Um par nu pode estar em um bloco e em uma linha ao mesmo tempo?',
        answer:
          'Pode. Se as duas células estiverem no mesmo bloco e na mesma linha, o par vale nas duas regiões, e você pode remover os dois números do resto da linha e do resto do bloco.',
      },
      {
        question: 'Qual é a diferença entre um par nu e um par apontador?',
        answer:
          'O par nu são duas células com candidatos idênticos em uma região. O par apontador é um único número preso a uma linha dentro de um bloco. Os nomes parecem, mas a lógica é outra: um trata de dois números em duas células, o outro de um número em uma linha.',
      },
      {
        question: 'Preciso de anotações para usar pares nus?',
        answer:
          'Na prática, sim. É difícil ver pares sem os candidatos escritos. Ligue as anotações, ou as anotações automáticas, antes de começar a procurá-los.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Par Apontador no Sudoku: Técnica Explicada',
    description:
      'Pares e trios apontadores no sudoku: quando um número de um bloco fica preso a uma linha, remova-o do resto dela. Com exemplo prático.',
    h1: 'Par Apontador no Sudoku',
    definition:
      'Um par apontador é um número cujos únicos candidatos dentro de um bloco ficam todos na mesma linha ou na mesma coluna. Como o bloco precisa ter esse número nessa linha, ele pode ser removido do resto da linha fora do bloco. Com três células alinhadas, o mesmo padrão se chama trio apontador.',
    whenToUse: [
      'Os únicos acabaram e você já tem anotações no tabuleiro.',
      'Um bloco tem um número cujos candidatos estão todos em uma linha ou em uma coluna dele.',
      'Uma linha ou coluna que cruza um bloco tem o mesmo número como candidato em muitas células, e você desconfia que o bloco é o responsável.',
      'Você quer uma eliminação que não exija nenhum par de células idênticas.',
    ],
    spot: [
      'Escolha um bloco e um número que ainda não esteja colocado nele.',
      'Marque todas as células do bloco em que esse número ainda é candidato.',
      'Veja se todas elas estão na mesma linha ou na mesma coluna.',
      'Se estiverem, olhe ao longo dessa linha, fora do bloco, e remova o número de todas as outras células.',
      'Procure novos únicos nas células que você alterou e repita com os outros números do bloco.',
    ],
    why: [
      'O bloco precisa ter o número em algum lugar, e todos os lugares possíveis estão em uma só linha. Então, qualquer que seja a célula que fique com o número, ela está nessa linha.',
      'A linha também precisa de exatamente uma cópia do número, e o bloco vai fornecê-la. Qualquer outra célula da mesma linha, fora do bloco, daria à linha uma segunda cópia, então o número é impossível ali.',
      'Os pares apontadores e a redução bloco-linha são chamados de técnicas de interseção porque funcionam onde um bloco e uma linha se cruzam. Não precisam de pares de células idênticas, só de um número espremido em uma sobreposição.',
      'Muitos jogos médios emperram exatamente neste ponto: as anotações estão cheias, os únicos acabaram e não existe par, mas um número fica em uma só linha dentro de um bloco. Perceber isso muitas vezes é a jogada que destrava o resto do jogo.',
    ],
    facts: { cells: '2 a 3 células de um bloco, na mesma linha', effect: 'Remove 1 número do resto dessa linha' },
    compare:
      'O par apontador e a redução bloco-linha são dois sentidos da mesma ideia. No par apontador, o bloco prende um número a uma linha e a eliminação acontece ao longo da linha, fora do bloco. Na redução bloco-linha, a linha prende o número a um bloco e a eliminação acontece no bloco, fora da linha.',
    mistakes: [
      'Remover o número dentro do bloco. A eliminação acontece na linha, fora do bloco, porque o número ainda pertence a algum lugar do bloco.',
      'Tratar o padrão como válido quando os candidatos estão em duas linhas diferentes. Todas as células do bloco precisam estar na mesma linha.',
      'Deixar passar uma terceira célula. Se outra célula do bloco também tem o número, ela precisa estar na mesma linha, senão o padrão não existe.',
      'Usar a técnica com um número que já está colocado no bloco. Um número colocado não deixa candidatos para raciocinar.',
    ],
    tips: [
      'Trabalhe bloco por bloco, um número de cada vez. Para cada número, marque as células que ainda o aceitam no bloco e veja se estão alinhadas.',
      'Um bloco com só duas ou três células sobrando para um número é o melhor lugar para olhar.',
      'Quando uma linha ou coluna está cheia de anotações de um número, veja qual bloco ela cruza. A causa muitas vezes é um par apontador nesse bloco.',
    ],
    faq: [
      {
        question: 'Por que se chama par apontador?',
        answer:
          'As duas células candidatas do bloco “apontam” ao longo da linha ou coluna que dividem. A linha para a qual elas apontam é onde a eliminação acontece, fora do bloco.',
      },
      {
        question: 'Um trio apontador é diferente de um par apontador?',
        answer:
          'Só no número de células. Se três células do bloco estão na mesma linha, a lógica é exatamente a mesma. Tratamos os dois como uma única técnica e a chamamos de par apontador.',
      },
      {
        question: 'Como o par apontador se relaciona com a redução bloco-linha?',
        answer:
          'São espelhos um do outro. O par apontador começa em um bloco e elimina ao longo de uma linha. A redução bloco-linha começa em uma linha e elimina dentro de um bloco. Juntos, costumam ser chamados de remoção por interseção ou candidatos travados.',
      },
      {
        question: 'Preciso de anotações para achar um par apontador?',
        answer:
          'As anotações ajudam muito. Sem elas, você teria de guardar de cabeça todos os candidatos de um número ao longo do bloco. Com as anotações, dá para ver o número parado em uma só linha.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Redução Bloco-Linha no Sudoku: Técnica Explicada',
    description:
      'Redução bloco-linha no sudoku: quando um número de uma linha ou coluna fica preso a um bloco, remova-o do resto do bloco. Com exemplo.',
    h1: 'Redução Bloco-Linha no Sudoku',
    definition:
      'A redução bloco-linha vale quando todos os candidatos de um número em uma linha ou coluna estão dentro de um mesmo bloco. A linha precisa pôr a sua cópia do número nesse bloco, então o número pode ser removido das outras células do bloco. É o espelho do par apontador, e também é conhecida como reivindicação.',
    whenToUse: [
      'Você tem anotações no tabuleiro e os únicos e os pares apontadores pararam de render jogadas.',
      'Um bloco tem muitos candidatos de um número e você desconfia que uma linha ou coluna está reivindicando esse número.',
      'Uma linha ou coluna tem só duas ou três células sobrando para um número, todas dentro de um bloco.',
      'Você quer limpar um bloco cheio sem achar um par de células iguais.',
    ],
    spot: [
      'Escolha uma linha ou coluna e um número que ainda não esteja colocado nela.',
      'Marque as células dessa linha em que o número ainda é candidato.',
      'Veja se todas elas estão dentro do mesmo bloco.',
      'Se estiverem, remova o número de todas as células desse bloco que não fazem parte da linha.',
      'Procure novos únicos nas células que você alterou e repita com os outros números e linhas.',
    ],
    why: [
      'A linha precisa de uma cópia do número, e todas as células em que ele poderia ir estão dentro de um único bloco. Logo, a cópia da linha vai estar nesse bloco.',
      'Um bloco contém cada número exatamente uma vez. Se a cópia da linha já está no bloco, nenhuma outra célula do bloco pode ter o mesmo número. Esses candidatos no resto do bloco podem ser riscados.',
      'A redução bloco-linha costuma ser a segunda do par que os jogadores aprendem, porque olha o tabuleiro do ponto de vista da linha. É tão comum quanto o par apontador, e os dois juntos destravam muitos jogos médios emperrados.',
      'Um bom hábito é tratar os dois como uma só busca. Para cada número, veja se ele está preso a uma linha dentro de um bloco ou a um bloco dentro de uma linha, e aplique o que achar.',
    ],
    facts: { cells: '2 a 3 células de uma linha ou coluna, dentro de um bloco', effect: 'Remove 1 número do resto do bloco' },
    compare:
      'As duas técnicas tratam de um número preso à sobreposição entre um bloco e uma linha. A redução bloco-linha parte da linha e limpa o bloco. O par apontador parte do bloco e limpa a linha. Se você conhece uma, acha a outra trocando a região que examina primeiro.',
    mistakes: [
      'Limpar a linha em vez do bloco. A eliminação é no bloco, nas células que não estão na linha.',
      'Não notar que todos os candidatos da linha precisam estar em um só bloco. Se eles se espalham por dois blocos, nada se conclui.',
      'Ler o padrão a partir do número errado. Cada número é conferido sozinho, um de cada vez.',
      'Pular o padrão porque as células não são vizinhas. A redução bloco-linha funciona mesmo que as células não se toquem.',
    ],
    tips: [
      'Escolha uma linha ou coluna e um número e pergunte quantas células da linha ainda o aceitam. Duas ou três é o ponto ideal.',
      'Se todas essas células estão em um bloco, o padrão está lá. Anote quais células do bloco não fazem parte da linha.',
      'Olhe as linhas que cruzam um bloco cheio de anotações. Um bloco carregado muitas vezes tem uma linha que o reduz.',
    ],
    faq: [
      {
        question: 'O que é a redução bloco-linha no sudoku?',
        answer:
          'É uma técnica em que todos os candidatos de um número em uma linha ou coluna estão em um só bloco. O bloco passa a ser o único lugar em que a linha pode pôr o número, então o número é removido do resto do bloco.',
      },
      {
        question: 'A redução bloco-linha é a mesma coisa que o par apontador?',
        answer:
          'Não, mas são muito parecidos. O par apontador remove um número de uma linha fora de um bloco. A redução bloco-linha remove um número de um bloco fora de uma linha. Alguns guias chamam as duas de “candidatos travados”.',
      },
      {
        question: 'Como lembrar em qual sentido ela funciona?',
        answer:
          'Pergunte qual região prende o número. Se um bloco o prende a uma linha, limpe o resto da linha. Se uma linha o prende a um bloco, limpe o resto do bloco.',
      },
      {
        question: 'Por que essa técnica aparece em jogos médios?',
        answer:
          'Ela pede anotações e alguma varredura, mas só um número de cada vez e nenhum par igual. Isso a coloca um degrau acima dos únicos e um abaixo dos pares de células com candidatos idênticos, que é onde a pomos na nossa escala de dificuldade.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Par Oculto no Sudoku: Como a Técnica Funciona',
    description:
      'Como achar um par oculto no sudoku: dois números que cabem em apenas duas células de uma região. Com exemplo prático e erros comuns.',
    h1: 'Par Oculto no Sudoku',
    definition:
      'Um par oculto são dois números que, em uma linha, coluna ou bloco, só podem ir nas mesmas duas células. Essas duas células precisam conter esses dois números, então todos os outros candidatos delas podem ser removidos. Chama-se oculto porque o par fica enterrado entre os outros candidatos dessas duas células.',
    whenToUse: [
      'Você tem anotações no tabuleiro e não sobrou nenhum único, par apontador ou par nu.',
      'Dois números aparecem nas anotações de só duas células de uma região, mas essas células também listam outros números.',
      'Uma região tem poucas células vazias e uns dois números que parecem aparecer sempre nos mesmos lugares.',
      'Você desconfia que há um par nu, mas não acha células idênticas.',
    ],
    spot: [
      'Escolha uma linha, coluna ou bloco com várias células vazias e preencha todos os candidatos.',
      'Para cada número que falta na região, conte as células da região que ainda o listam como candidato.',
      'Procure dois números que apareçam, cada um, em exatamente duas células, e que sejam as mesmas duas células.',
      'Nessas duas células, apague todos os candidatos, menos os dois números do par.',
      'Procure novos únicos ou pares nas células que agora têm menos candidatos.',
    ],
    why: [
      'A região precisa de uma cópia de cada um dos dois números, e cada número só tem as mesmas duas células para ir. Uma célula vai ficar com um dos números e a outra com o outro.',
      'As duas células já estão, portanto, reservadas. Tudo o mais que elas listam nunca poderá ser colocado ali, então esses candidatos extras podem ser removidos.',
      'Os pares ocultos são o espelho dos pares nus, e em uma região com poucas células vazias as duas visões se complementam. Se a região tem seis células vazias, um par oculto entre elas corresponde a um quarteto nu nas outras quatro, e é por isso que a forma oculta costuma ser mais fácil de ver em uma região cheia.',
      'Nossos jogos difíceis são os primeiros a exigir esta técnica, porque ela pede anotações completas e uma contagem deliberada. Praticar nas posições de treino é o jeito mais rápido de aprender como é um par oculto em anotações reais.',
    ],
    facts: { cells: '2 células de uma linha, coluna ou bloco', effect: 'Remove os outros candidatos dessas 2 células' },
    compare:
      'O par nu remove os seus dois números das outras células da região. O par oculto faz o contrário e remove tudo, menos o par, das suas próprias duas células. O par nu é fácil de ver depois que as anotações estão prontas; o par oculto exige contar em quantas células aparece cada número.',
    mistakes: [
      'Confundir um par oculto com um par nu. Veja quais células carregam candidatos extras antes de decidir onde remover números.',
      'Aceitar dois números que só dividem uma célula. Os dois números precisam estar presos às mesmas duas células.',
      'Remover os números do par do resto da região. A eliminação acontece dentro das duas células do par.',
      'Contar células a partir de anotações desatualizadas. Um único candidato antigo pode quebrar o padrão ou inventar um falso.',
    ],
    tips: [
      'Conte, não varra. Para cada número que falta em uma região, conte as células que ainda o listam e procure números que aparecem em exatamente duas.',
      'Dois números assim, que dividem as mesmas duas células, formam o par. Anote-os antes de começar a apagar.',
      'Inverta o problema se travar: um par nu nas outras células da região muitas vezes significa um par oculto nas células do próprio par.',
    ],
    faq: [
      {
        question: 'Qual é a diferença entre um par oculto e um par nu?',
        answer:
          'No par nu, as duas células mostram só dois candidatos, e você remove esses números do resto da região. No par oculto, as duas células mostram também candidatos extras, e você remove os extras. O par oculto é a visão inversa da mesma lógica.',
      },
      {
        question: 'Existe único, par e trio oculto?',
        answer:
          'Existe. Os subconjuntos ocultos existem nos tamanhos um, dois, três e quatro. O único oculto é o caso de tamanho um, e o par oculto exige dois números presos a duas células. Nossos guias cobrem o único oculto e o par oculto, além do único nu, do par nu e do trio nu.',
      },
      {
        question: 'Por que o par oculto é mais difícil que o par nu?',
        answer:
          'As células de um par nu parecem idênticas à primeira vista. As de um par oculto carregam outros números, então você precisa contar onde cada número pode ir. Essa contagem extra é o motivo de o classificarmos um degrau acima.',
      },
      {
        question: 'Um par oculto pode aparecer em um bloco, em uma linha e em uma coluna?',
        answer:
          'Ele vive na região que contém as duas células. Se as duas células estão na mesma linha e no mesmo bloco, o padrão vale nas duas regiões, e qualquer uma das visões o encontra.',
      },
    ],
  },
  'naked-triple': {
    title: 'Trio Nu no Sudoku: Técnica Explicada',
    description:
      'O que é um trio nu no sudoku: três células que dividem três candidatos. Aprenda a achar um, com exemplo prático e os erros mais comuns.',
    h1: 'Trio Nu no Sudoku',
    definition:
      'Um trio nu são três células da mesma linha, coluna ou bloco cujos candidatos, somados, são apenas três números. Esses três números têm de preencher essas três células, então podem ser removidos de todas as outras células da região. Não é preciso que cada célula tenha os três números.',
    whenToUse: [
      'Você tem anotações completas no tabuleiro e os pares pararam de funcionar.',
      'Uma região tem várias células com dois ou três candidatos cada, tirados de um pequeno conjunto de números.',
      'Três células de uma região, juntas, citam só três números diferentes em todas as anotações.',
      'Você precisa de uma eliminação em uma região cheia, com poucas células vazias.',
    ],
    spot: [
      'Escolha uma região com pelo menos cinco células vazias e preencha todos os candidatos.',
      'Liste as células que têm dois ou três candidatos.',
      'Procure três dessas células cujos candidatos, juntos, formem só três números diferentes, por exemplo 1/4, 4/7 e 1/4/7.',
      'Remova esses três números de todas as outras células da região.',
      'Confira nas células alteradas se surgiram únicos ou outros padrões.',
    ],
    why: [
      'Três células que, entre si, só podem conter três números vão usar os três. Não sobra número para elas pegarem, então cada número cai em uma das três células.',
      'A região precisa de uma cópia de cada um desses números, e o trio reservou os três. As outras células da região não podem ter nenhum deles.',
      'O trio nu é o ponto em que os padrões nas anotações deixam de ser óbvios. Você já não procura duas células idênticas; precisa comparar várias células e perceber que as anotações vêm de um pequeno conjunto comum.',
      'É também a menos comum das técnicas de subconjunto na nossa biblioteca. A maioria dos jogos que pedem eliminação usa pares e interseções, e o trio só aparece quando o jogo é feito para exigi-lo.',
    ],
    facts: { cells: '3 células de uma linha, coluna ou bloco', effect: 'Remove 3 números do resto da região' },
    compare:
      'O trio nu é a versão de três células do par nu. É mais difícil porque as células não precisam ser iguais: 1/4, 4/7 e 1/4/7 formam um trio mesmo sem duas células idênticas. Esse formato mais solto é o que faz os trios passarem despercebidos.',
    mistakes: [
      'Exigir que toda célula tenha os três números. Um trio válido só precisa que os candidatos somados sejam três números.',
      'Aceitar quatro números nas três células. A união precisa ser de exatamente três números.',
      'Esquecer as células da região que ficam fora do trio. A eliminação vale para todas elas.',
      'Procurar em uma região quase vazia. Os trios são práticos quando várias células já têm poucos candidatos.',
    ],
    tips: [
      'Procure células com dois ou três candidatos e agrupe as que usam os mesmos três números.',
      'Escreva os três números em um papel se precisar. É fácil perder o trio de vista de cabeça.',
      'Confira regiões com cinco ou mais células vazias. Em uma região com quatro células vazias, o que se esconde é um par ou um único.',
    ],
    faq: [
      {
        question: 'Toda célula de um trio nu precisa ter três candidatos?',
        answer:
          'Não. Uma célula pode ter dois ou três candidatos, desde que as três células juntas usem só três números diferentes. Por exemplo, células com 2/5, 5/9 e 2/9 formam um trio válido.',
      },
      {
        question: 'Os trios nus são comuns?',
        answer:
          'Na nossa biblioteca são raros, em comparação com os pares e os únicos. A parcela exata de jogos que usam um está na tabela desta página.',
      },
      {
        question: 'Qual é a diferença entre um trio nu e um trio oculto?',
        answer:
          'O trio nu aparece nos candidatos de três células. O trio oculto são três números presos a três células que também têm outros candidatos. Cobrimos a versão nua; o par oculto é a versão oculta de duas células.',
      },
      {
        question: 'Dá para achar um trio nu sem anotações?',
        answer:
          'Na prática, não. O padrão pede os candidatos de várias células ao mesmo tempo, então escreva-os ou use as anotações automáticas.',
      },
    ],
  },
  'x-wing': {
    title: 'X-Wing no Sudoku: Regras e Exemplo',
    description:
      'Como funciona o X-Wing no sudoku: um retângulo de um número em duas linhas e duas colunas. Exemplo prático, comparação com Swordfish e FAQ.',
    h1: 'X-Wing no Sudoku',
    definition:
      'O X-Wing, ou “asa em X”, é um padrão de um número em quatro células que formam um retângulo. Se o número só tem duas células possíveis em cada uma de duas linhas, e elas ficam nas mesmas duas colunas, ele tem de ocupar cantos opostos. O número pode então ser removido do resto das duas colunas.',
    whenToUse: [
      'Você tem anotações ligadas e as técnicas mais simples pararam de achar jogadas.',
      'Um número aparece em só duas células em cada uma de duas linhas, ou em duas colunas.',
      'As duas células de uma linha estão alinhadas nas mesmas colunas das duas células de outra linha.',
      'Você travou em um jogo difícil e quer uma eliminação que não dependa de pares de células.',
    ],
    spot: [
      'Escolha um número e olhe os candidatos dele linha por linha.',
      'Ache uma linha em que o número tenha exatamente duas células candidatas. Anote as colunas delas.',
      'Ache uma segunda linha em que o número tenha exatamente dois candidatos nessas mesmas duas colunas.',
      'As quatro células formam um retângulo. Remova o número de todas as outras células dessas duas colunas.',
      'Repita com as colunas como linhas-base, o que remove o número do resto das duas linhas.',
    ],
    why: [
      'Cada uma das duas linhas-base precisa de uma cópia do número, colocada em uma das duas células dela. Só há dois jeitos de fazer isso sem pôr duas cópias na mesma coluna: o número fica em uma diagonal do retângulo ou na outra.',
      'Nos dois casos, as duas colunas recebem a sua cópia do número do retângulo. Nenhuma outra célula dessas colunas pode tê-lo, então esses candidatos são removidos.',
      'O X-Wing é a primeira técnica que age sobre a grade inteira, e não dentro de uma só região. As duas linhas podem estar distantes e as células não precisam se tocar, e é por isso que ele é difícil de ver olhando o tabuleiro e fácil de achar listando os candidatos.',
      'Ele também é a porta de entrada da família dos peixes. Quando o X-Wing faz sentido, o Swordfish é a mesma ideia com três linhas, e o jellyfish com quatro.',
    ],
    facts: { cells: '4 células em 2 linhas e 2 colunas', effect: 'Remove 1 número do resto de 2 linhas' },
    compare:
      'O X-Wing é um Swordfish de tamanho dois. O Swordfish usa três linhas e três colunas em vez de duas, e as linhas dele podem ter dois ou três candidatos cada. Quando se aplica, remove mais candidatos, mas é bem mais difícil de ver e aparece muito menos.',
    mistakes: [
      'Usar linhas que têm três candidatos. Cada linha-base precisa ter exatamente dois candidatos do número.',
      'Usar colunas que não coincidem. As duas linhas precisam ter os dois candidatos nas mesmas duas colunas.',
      'Remover o número das próprias células do retângulo. A eliminação é nas outras células das duas colunas.',
      'Esquecer a versão transposta. O mesmo padrão funciona com as colunas como linhas-base e as linhas como linhas de cobertura.',
    ],
    tips: [
      'Escolha o número com menos candidatos sobrando no tabuleiro. Os padrões de peixe são mais fáceis de ver para números quase todos colocados.',
      'Liste, para esse número, as linhas em que ele tem exatamente dois candidatos. Se duas delas usam as mesmas duas colunas, você tem um X-Wing.',
      'Faça o mesmo com as colunas. O padrão é simétrico, então vale conferir as duas direções.',
    ],
    faq: [
      {
        question: 'O que é um X-Wing no sudoku?',
        answer:
          'É um retângulo de quatro células em que um número só pode ir em duas células de cada uma de duas linhas, e essas células ficam nas mesmas duas colunas. O número tem de ocupar cantos opostos, então é removido do resto das duas colunas.',
      },
      {
        question: 'Por que se chama X-Wing?',
        answer:
          'Se você ligar as duas diagonais possíveis do retângulo, elas formam um X. O número fica em exatamente uma das duas diagonais.',
      },
      {
        question: 'O X-Wing funciona com colunas no lugar de linhas?',
        answer:
          'Funciona. Se o número tem dois candidatos em cada uma de duas colunas e eles ficam nas mesmas duas linhas, o número é removido do resto dessas duas linhas.',
      },
      {
        question: 'Qual é a diferença entre um X-Wing e um Swordfish?',
        answer:
          'O X-Wing usa duas linhas e duas colunas. O Swordfish usa três linhas e três colunas. A lógica é a mesma, mas o Swordfish é mais raro e mais difícil de enxergar.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-Wing no Sudoku: Como Achar Esse Padrão',
    description:
      'Como funciona o XY-Wing no sudoku: uma célula pivô e duas pinças que forçam a saída de um número. Exemplo prático com referências de células.',
    h1: 'XY-Wing no Sudoku',
    definition:
      'O XY-Wing, ou “asa XY”, usa três células com exatamente dois candidatos cada: um pivô com os números X e Y e duas pinças que enxergam o pivô e têm X com Z e Y com Z. Uma das pinças tem de ser Z, então Z pode ser removido de toda célula que enxerga as duas pinças.',
    whenToUse: [
      'Você tem anotações completas e muitas células com exatamente dois candidatos.',
      'Os únicos, os pares e os padrões de peixe pararam de funcionar.',
      'Uma célula bivalente enxerga duas outras células bivalentes que dividem, cada uma, um número com ela.',
      'Você quer uma eliminação que funcione entre regiões diferentes, e não dentro de uma só linha, coluna ou bloco.',
    ],
    spot: [
      'Liste as células que têm exatamente dois candidatos, chamadas de células bivalentes.',
      'Escolha uma como pivô, com os candidatos X e Y.',
      'Ache uma célula que enxerga o pivô e tem X e Z, e outra que enxerga o pivô e tem Y e Z, com o mesmo Z.',
      'Ache as células que enxergam as duas pinças e têm Z como candidato.',
      'Remova Z dessas células. Se não existir nenhuma, tente outro pivô.',
    ],
    why: [
      'O pivô é X ou Y. Se for X, a pinça que tem X e Z não pode ser X, então vira Z. Se for Y, a outra pinça não pode ser Y, então vira Z.',
      'Em qualquer dos casos, uma das pinças é Z. Uma célula que enxerga as duas pinças enxergaria esse Z para qualquer lado que o pivô vá, então não pode ser Z.',
      'O XY-Wing é uma cadeia de raciocínio com três elos: o pivô é um número ou o outro, e qualquer escolha força o mesmo número em uma das pinças. É o padrão mais simples em que você precisa pensar no que tem de ser verdade em todos os ramos.',
      'Na nossa biblioteca, o XY-Wing é a técnica que mais separa os jogos de especialista dos difíceis. Aprender a achar células bivalentes depressa compensa muito além deste único padrão.',
    ],
    facts: { cells: '3 células: um pivô e 2 pinças', effect: 'Remove 1 número das células que enxergam as duas pinças' },
    compare:
      'O X-Wing é feito de um número repetido em um retângulo. O XY-Wing é feito de três números diferentes em três células, e as células não precisam formar um retângulo nem dividir uma região. Ele só precisa de células bivalentes, o que o torna mais fácil de achar com anotações completas do que um padrão de peixe.',
    mistakes: [
      'Escolher pinças que não enxergam o pivô. Cada pinça precisa dividir linha, coluna ou bloco com o pivô.',
      'Usar pinças com números Z diferentes. As duas pinças precisam dividir o mesmo terceiro número.',
      'Remover Z de células que enxergam só uma pinça. A célula precisa enxergar as duas pinças para perder o Z.',
      'Usar uma célula com três candidatos como pivô ou pinça. As três células precisam ser bivalentes.',
    ],
    tips: [
      'Marque toda célula com exatamente dois candidatos. Se você usa anotações automáticas, são as células que mostram dois números pequenos.',
      'Para cada uma delas, olhe as células de dois candidatos que ela enxerga. Um bom pivô enxerga dois parceiros que dividem, cada um, um número com ele e carregam o mesmo terceiro número.',
      'Confira as células que enxergam as duas pinças. Só elas perdem o número em comum.',
    ],
    faq: [
      {
        question: 'O que é um XY-Wing no sudoku?',
        answer:
          'É um padrão de três células, com um pivô bivalente e duas pinças bivalentes. O pivô tem X e Y, uma pinça tem X e Z e a outra tem Y e Z. Uma das pinças tem de ser Z, então Z é removido das células que enxergam as duas.',
      },
      {
        question: 'O que é um XYZ-Wing?',
        answer:
          'O XYZ-Wing é uma variação em que o pivô tem três candidatos, X, Y e Z, e as pinças têm X com Z e Y com Z. Z é removido das células que enxergam o pivô e as duas pinças. As nossas dicas e classificações de jogos usam apenas o XY-Wing, e todo jogo daqui pode ser resolvido sem um XYZ-Wing.',
      },
      {
        question: 'O XY-Wing precisa formar um retângulo?',
        answer:
          'Não. As três células só precisam se enxergar no padrão pivô-pinça. Elas podem estar em linhas, colunas e blocos diferentes.',
      },
      {
        question: 'Por que o XY-Wing é uma técnica de especialista?',
        answer:
          'Porque ele pede que você acompanhe três números diferentes em três células de regiões diferentes. Ele não segue uma única linha ou coluna, então é mais difícil de notar. Os nossos jogos de especialista são os que o exigem.',
      },
    ],
  },
  swordfish: {
    title: 'Swordfish no Sudoku: Regras e Exemplo',
    description:
      'O Swordfish no sudoku explicado: um número em três linhas e três colunas. Exemplo prático, comparação com o X-Wing e perguntas frequentes.',
    h1: 'Swordfish no Sudoku',
    definition:
      'O Swordfish, ou “peixe-espada”, é um padrão de um número em três linhas e três colunas. Se o número só tem duas ou três células possíveis em cada uma de três linhas, e todas elas ficam nas mesmas três colunas, ele pode ser removido do resto dessas colunas. É o X-Wing estendido de duas linhas para três.',
    whenToUse: [
      'Você tem anotações no tabuleiro e a busca por um X-Wing não achou nada.',
      'Um número tem duas ou três células candidatas em cada uma de três linhas.',
      'As células candidatas dessas três linhas, juntas, ficam em apenas três colunas.',
      'Você está em um jogo de especialista e todas as técnicas mais simples pararam.',
    ],
    spot: [
      'Escolha um número e liste as colunas dos candidatos dele em cada linha.',
      'Selecione as linhas em que o número tem dois ou três candidatos.',
      'Ache três dessas linhas cujos candidatos, juntos, ficam em apenas três colunas.',
      'Remova o número de todas as outras células dessas três colunas.',
      'Repita com as colunas como linhas-base, o que remove o número do resto das três linhas.',
    ],
    why: [
      'Cada uma das três linhas precisa de uma cópia do número, e os únicos lugares que sobraram estão em três colunas. As três linhas precisam usar as três colunas exatamente uma vez, sem dividir coluna, porque uma coluna só pode ter uma cópia do número.',
      'Assim, as três colunas recebem as suas cópias do número dessas três linhas. Nenhuma outra célula dessas colunas pode ter o número.',
      'O Swordfish é raro na prática: na nossa biblioteca é a menos comum das dez técnicas, e só os jogos de especialista o usam.',
      'O raciocínio é o mesmo do X-Wing: as linhas-base gastam as linhas de cobertura, então nada mais nas linhas de cobertura pode ter o número. Se isso encaixou, o tamanho maior é só mais contabilidade.',
    ],
    facts: { cells: '6 a 9 células em 3 linhas e 3 colunas', effect: 'Remove 1 número do resto de 3 linhas' },
    compare:
      'O Swordfish é a versão de três linhas do X-Wing. A lógica é idêntica, mas as linhas podem ter dois ou três candidatos cada e não precisam formar um retângulo arrumado, então o padrão é muito mais difícil de ver. Aparece bem menos e, quando aparece, pode remover vários candidatos de uma vez.',
    mistakes: [
      'Exigir que cada linha tenha três candidatos. Linhas com dois ou três candidatos servem, desde que a união das colunas seja três.',
      'Contar quatro colunas. Se os candidatos se espalham por quatro colunas, não há Swordfish.',
      'Remover o número das próprias células do padrão. A eliminação é nas outras células das três colunas.',
      'Procurá-lo antes de checar os X-Wings, que são mais fáceis e mais comuns.',
    ],
    tips: [
      'Confira antes se há um X-Wing. Muitas posições que parecem um Swordfish contêm um peixe menor, mais fácil de aplicar.',
      'Para um número, liste as colunas dos candidatos de cada linha e procure três linhas cujas colunas, juntas, cubram só três colunas.',
      'Lembre-se de que as linhas podem ter dois ou três candidatos cada. Um Swordfish não precisa usar as nove células.',
    ],
    faq: [
      {
        question: 'O que é um Swordfish no sudoku?',
        answer:
          'O Swordfish é um padrão de peixe para um número. Quando três linhas têm o número só nas mesmas três colunas, ele pode ser removido do resto dessas colunas. O mesmo padrão funciona com as colunas como base e as linhas como cobertura.',
      },
      {
        question: 'Qual é a diferença entre um Swordfish e um X-Wing?',
        answer:
          'O X-Wing usa duas linhas e duas colunas. O Swordfish usa três linhas e três colunas. A lógica é a mesma, mas o Swordfish é maior, mais raro e mais difícil de ver.',
      },
      {
        question: 'Por que se chama Swordfish?',
        answer:
          'O nome vem da família de padrões de peixe da teoria do sudoku. O padrão de tamanho dois é o X-Wing, o de tamanho três é o Swordfish e o de tamanho quatro é o jellyfish.',
      },
      {
        question: 'O quanto o Swordfish é raro nos nossos jogos?',
        answer:
          'É a mais rara das nossas dez técnicas. A tabela desta página mostra exatamente quantos jogos de cada nível a usam, contados a partir da biblioteca.',
      },
    ],
  },
};
