export const techniques = {
  'naked-single': {
    name: 'Único nu',
    summary: 'Uma célula em que só um número ainda cabe.',
    title: 'Único Nu (Candidato Único) – Técnica de Sudoku | Sudoku Haven',
    description: 'Aprenda o único nu, a primeira técnica de sudoku: como achar uma célula com um só número possível, com diagrama e dicas.',
    intro: [
      'Um único nu, também chamado de candidato único, é uma célula vazia que tem só um candidato sobrando. Todos os outros números já aparecem na linha, na coluna ou no bloco da célula, então o que resta tem de ir ali.',
      'É a técnica mais básica do sudoku e a que você vai usar mais do que qualquer outra.',
    ],
    steps: [
      'Escolha uma célula vazia e liste os números que já estão na linha, na coluna e no bloco dela.',
      'Risque esses números de 1 a 9.',
      'Se sobrar exatamente um número, escreva-o na célula.',
      'Se preferir, preencha as anotações primeiro: uma célula com uma única anotação é um único nu.',
    ],
    example: {
      label: 'Grade de sudoku em que a célula central enxerga todos os números, menos o 7',
      caption: 'A célula destacada enxerga 1, 2 e 8 na linha, 3 e 4 na coluna e 5, 6 e 9 no bloco. Só sobra o 7.',
    },
    tips: [
      'Comece pelas células em que a linha, a coluna e o bloco estão quase completos.',
      'Depois de cada número colocado, olhe as células da mesma linha, coluna e bloco: alguma delas pode ter acabado de virar um único nu.',
    ],
  },
  'hidden-single': {
    name: 'Único oculto',
    summary: 'Um número que só tem uma célula possível em uma linha, coluna ou bloco.',
    title: 'Único Oculto – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda o único oculto: como achar a única célula onde um número pode ir em uma linha, coluna ou bloco, com diagrama e dicas.',
    intro: [
      'Um único oculto é um número que cabe em apenas uma célula de uma linha, coluna ou bloco, mesmo que essa célula ainda tenha vários candidatos. O número está escondido entre as outras anotações.',
      'Os únicos ocultos são a segunda técnica básica e destravam a maioria dos sudokus fáceis.',
    ],
    steps: [
      'Escolha um número e olhe um bloco, linha ou coluna que ainda não o contenha.',
      'Risque todas as células que já enxergam esse número na linha ou na coluna.',
      'Se sobrar só uma célula vazia, o número vai nela.',
      'Repita com os outros números e regiões.',
    ],
    example: {
      label: 'Grade de sudoku em que só a célula inferior direita do bloco superior esquerdo pode receber o 5',
      caption: 'Quatro números 5 bloqueiam todas as células do bloco superior esquerdo, exceto a destacada, então o 5 tem de ir ali.',
    },
    tips: [
      'Olhe primeiro os blocos. Três ou quatro cópias de um número costumam deixar uma única brecha em um bloco.',
      'Use as anotações. Um número que aparece nas anotações de uma só célula dentro de uma região é um único oculto.',
    ],
  },
  'naked-pair': {
    name: 'Par nu',
    summary: 'Duas células de uma região com os mesmos dois candidatos.',
    title: 'Par Nu – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda o par nu: como duas células com os mesmos dois candidatos permitem remover esses números do resto da região.',
    intro: [
      'Um par nu são duas células da mesma linha, coluna ou bloco que têm exatamente os mesmos dois candidatos. Esses dois números têm de preencher essas duas células, então não podem ir a mais nenhum lugar da região.',
      'Por isso você pode apagar os dois números das anotações de todas as outras células dessa região.',
    ],
    steps: [
      'Preencha as anotações de uma linha, coluna ou bloco.',
      'Procure duas células que tenham os mesmos dois números e nada mais.',
      'Remova esses dois números de todas as outras células da região.',
      'Veja se alguma célula ficou com um único candidato.',
    ],
    example: {
      label: 'Linha de cima com duas células com os candidatos 2 e 7 e uma terceira célula com 2, 5 e 7',
      caption: 'Duas células dividem os candidatos 2 e 7. A terceira perde os dois e fica só com o 5.',
    },
    tips: [
      'Os pares são mais fáceis de ver em regiões com poucas células vazias.',
      'A mesma ideia vale para o trio nu, que tem um guia próprio.',
    ],
  },
  'pointing-pair': {
    name: 'Par apontador',
    summary: 'Um número restrito a uma linha ou coluna dentro de um bloco.',
    title: 'Par Apontador – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda pares e trios apontadores: quando um número de um bloco fica limitado a uma linha, você o remove do resto dessa linha.',
    intro: [
      'Um par apontador aparece quando todos os candidatos de um número dentro de um bloco estão na mesma linha ou na mesma coluna. O número tem de cair nessa linha dentro do bloco, então não pode aparecer na mesma linha fora do bloco.',
      'O mesmo padrão com três células se chama trio apontador e funciona do mesmo jeito.',
    ],
    steps: [
      'Escolha um bloco e um número que ainda não esteja colocado nele.',
      'Veja se todos os candidatos dele no bloco estão na mesma linha ou coluna.',
      'Se estiverem, remova esse número das outras células dessa linha ou coluna, fora do bloco.',
      'Procure únicos que tenham surgido.',
    ],
    example: {
      label: 'Bloco superior esquerdo em que o 6 só pode ir na linha de cima, com o 6 riscado no resto dessa linha',
      caption: 'No bloco, o 6 só cabe na primeira linha. Por isso o 6 é removido do resto dessa linha.',
    },
    tips: [
      'Olhe os blocos em que duas linhas estão bloqueadas pelo mesmo número.',
      'A redução bloco-linha é o espelho desta técnica.',
    ],
  },
  'box-line-reduction': {
    name: 'Redução bloco-linha',
    summary: 'Um número de uma linha ou coluna restrito a um só bloco.',
    title: 'Redução Bloco-Linha – Técnica de Sudoku | Sudoku Haven',
    description: 'Aprenda a redução bloco-linha: quando um número de uma linha ou coluna fica limitado a um bloco, remova-o do resto desse bloco.',
    intro: [
      'A redução bloco-linha, também conhecida como reivindicação (claiming), funciona no sentido oposto ao do par apontador. Se todos os candidatos de um número em uma linha ou coluna estão dentro de um bloco, o número tem de estar nesse bloco, então pode ser removido das outras células do bloco.',
    ],
    steps: [
      'Escolha uma linha ou coluna e um número que ainda não esteja colocado nela.',
      'Veja se todas as células candidatas dele estão em um único bloco.',
      'Se estiverem, apague esse número das células do bloco que ficam fora da linha.',
      'Procure únicos que surgiram em consequência.',
    ],
    example: {
      label: 'Linha de cima em que o 4 só pode ir no primeiro bloco, com o 4 riscado nas outras células desse bloco',
      caption: 'Na linha de cima, o 4 só cabe no primeiro bloco. As outras células desse bloco não podem ser 4.',
    },
    tips: [
      'Linhas e colunas quase completas são os melhores lugares para procurar.',
      'Juntos, o par apontador e a redução bloco-linha são chamados de técnicas de interseção.',
    ],
  },
  'hidden-pair': {
    name: 'Par oculto',
    summary: 'Dois números que só cabem nas mesmas duas células de uma região.',
    title: 'Par Oculto – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda o par oculto: dois números que aparecem em apenas duas células de uma região permitem limpar os outros candidatos delas.',
    intro: [
      'Um par oculto são dois números que, dentro de uma região, só podem ir nas mesmas duas células. Essas células precisam conter esses dois números, então todos os outros candidatos delas podem ser removidos.',
      'É o espelho do par nu: em vez de duas células com dois candidatos, o par fica escondido entre candidatos extras.',
    ],
    steps: [
      'Preencha as anotações e escolha uma linha, coluna ou bloco.',
      'Ache dois números que aparecem exatamente nas mesmas duas células.',
      'Apague todos os outros candidatos dessas duas células.',
      'Confira o resultado em busca de únicos e pares.',
    ],
    example: {
      label: 'Linha de cima em que os números 3 e 8 aparecem só em duas células, que têm os outros candidatos riscados',
      caption: 'Os números 3 e 8 só ocorrem em duas células da linha, então essas células ficam apenas com 3 e 8.',
    },
    tips: [
      'Conte quantas vezes cada número aparece em uma região. Um número que aparece duas vezes é candidato a par.',
      'Um par oculto costuma ser mais fácil de achar do que um trio nu.',
    ],
  },
  'naked-triple': {
    name: 'Trio nu',
    summary: 'Três células de uma região cujos candidatos vêm de apenas três números.',
    title: 'Trio Nu – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda o trio nu: três células que dividem três candidatos permitem remover esses números do resto da região.',
    intro: [
      'Um trio nu são três células de uma região cujos candidatos, somados, são apenas três números. Não é preciso que cada célula tenha os três. Por exemplo, as células podem ter 1/5, 5/9 e 1/9.',
      'Como as três células consomem os três números, esses números podem ser removidos de todas as outras células da região.',
    ],
    steps: [
      'Ache três células de uma região que tenham, cada uma, dois ou três candidatos.',
      'Confira se a união dos candidatos delas dá exatamente três números.',
      'Remova esses três números de todas as outras células da região.',
      'Procure únicos que tenham se formado.',
    ],
    example: {
      label: 'Linha de cima com três células com combinações de 1, 5 e 9 e duas outras células perdendo esses números',
      caption: 'Três células usam só os números 1, 5 e 9. Esses números são removidos das outras células da linha.',
    },
    tips: [
      'Conjuntos como 12, 23 e 13 formam um trio, assim como 123, 123 e 123.',
      'Procure sempre um par antes. Os trios são mais raros.',
    ],
  },
  'x-wing': {
    name: 'X-Wing',
    summary: 'Um retângulo de um número em duas linhas e duas colunas.',
    title: 'X-Wing – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda o X-Wing: como um número restrito às mesmas duas colunas em duas linhas permite removê-lo do resto dessas colunas.',
    intro: [
      'O X-Wing (“asa em X”, nome que os jogadores brasileiros mantêm em inglês) envolve um número e quatro células que formam um retângulo. Se em duas linhas o número só pode ir nas mesmas duas colunas, ele tem de ocupar dois cantos opostos do retângulo. De qualquer jeito, cada uma dessas colunas recebe o número em uma das duas linhas.',
      'Assim, o número pode ser removido de todas as outras células dessas duas colunas. A mesma lógica funciona trocando linhas e colunas.',
    ],
    steps: [
      'Escolha um número e procure duas linhas em que ele tenha exatamente duas células candidatas.',
      'Confira se as duas linhas usam as mesmas duas colunas.',
      'Remova o número de todas as outras células dessas duas colunas.',
      'Tente o mesmo com as colunas como linhas-base.',
    ],
    example: {
      label: 'Grade com um retângulo de quatro células com o candidato 6 e três outras células com o 6 riscado',
      caption: 'O 6 ocupa as mesmas duas colunas em duas linhas, formando um X-Wing. Todos os outros 6 dessas colunas são removidos.',
    },
    tips: [
      'Marque um número nas anotações da grade inteira antes de procurar.',
      'O X-Wing é um Swordfish de tamanho dois. O Swordfish estende a ideia para três linhas.',
    ],
  },
  'xy-wing': {
    name: 'XY-Wing',
    summary: 'Uma célula pivô e duas células pinça que forçam a saída de um número em comum.',
    title: 'XY-Wing – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda o XY-Wing: um padrão de três células com dois candidatos cada, que elimina um número das células que enxergam as duas pinças.',
    intro: [
      'O XY-Wing (“asa XY”, também mantido em inglês no Brasil) usa três células que têm exatamente dois candidatos cada. O pivô tem X e Y. Uma pinça, que enxerga o pivô, tem X e Z. A outra pinça, que também enxerga o pivô, tem Y e Z.',
      'Qualquer que seja o número do pivô, uma das pinças vira Z. Portanto, qualquer célula que enxergue as duas pinças não pode ser Z.',
    ],
    steps: [
      'Ache uma célula com exatamente dois candidatos, X e Y. Ela é o pivô.',
      'Ache uma pinça que enxergue o pivô e tenha X e um novo número Z.',
      'Ache uma segunda pinça que enxergue o pivô e tenha Y e Z.',
      'Remova Z de toda célula que enxergue as duas pinças.',
    ],
    example: {
      label: 'Três células destacadas com dois candidatos cada e uma quarta célula com o número 3 riscado',
      caption: 'O pivô tem 1 e 2, e as pinças têm 1 e 3 e 2 e 3. Uma célula que enxerga as duas pinças não pode ser 3.',
    },
    tips: [
      'Procure primeiro as células com dois candidatos. Só elas podem ser pivô ou pinça.',
      'Confira com atenção se as duas pinças enxergam o pivô. Enxergar é toda a lógica do padrão.',
    ],
  },
  swordfish: {
    name: 'Swordfish',
    summary: 'Um X-Wing estendido a três linhas e três colunas.',
    title: 'Swordfish – Técnica de Sudoku Explicada | Sudoku Haven',
    description: 'Aprenda o Swordfish: um padrão de três linhas para um número que o remove do resto de três colunas.',
    intro: [
      'O Swordfish (“peixe-espada”, mas quase todo mundo usa o nome em inglês) estende o X-Wing para três linhas. Para um número, pegue três linhas em que ele tenha dois ou três candidatos, todos dentro das mesmas três colunas. O número ocupa uma célula em cada linha, então vai usar as três colunas.',
      'Qualquer outro candidato desse número nessas colunas pode ser removido. O padrão também funciona trocando linhas e colunas.',
    ],
    steps: [
      'Escolha um número e ache três linhas em que ele tenha duas ou três células candidatas.',
      'Confira se todas essas células estão dentro das mesmas três colunas.',
      'Remova o número de todas as outras células dessas três colunas.',
      'Repita com as colunas como linhas-base.',
    ],
    example: {
      label: 'Grade com seis candidatos 4 em três linhas e três colunas e três outros 4 riscados',
      caption: 'Três linhas têm o 4 só nas mesmas três colunas. Os outros 4 dessas colunas podem ser removidos.',
    },
    tips: [
      'Nem toda linha precisa ter as três colunas. Uma linha pode usar só duas delas.',
      'Se não achar um Swordfish, procure um X-Wing primeiro. Ele é muito mais comum.',
    ],
  },
};
