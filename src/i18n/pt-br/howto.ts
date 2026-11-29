export const howTo = {
  title: 'Como Jogar Sudoku – Regras e Exemplos | Sudoku Haven',
  description:
    'Aprenda como jogar sudoku em poucos minutos. As regras, exemplos ilustrados e um método simples para achar as primeiras jogadas, com dicas para iniciantes.',
  h1: 'Como Jogar Sudoku',
  lead: 'O sudoku tem uma única regra e nenhuma conta. Aqui está tudo de que você precisa para começar a resolver.',
  howToName: 'Como resolver um sudoku',
  steps: [
    {
      name: 'Observe a grade',
      text: 'A grade do sudoku tem 81 células, organizadas em nove linhas, nove colunas e nove blocos de 3×3. Algumas células já trazem números. Esses são os números dados e eles nunca mudam.',
    },
    {
      name: 'Lembre-se da única regra',
      text: 'Cada linha, cada coluna e cada bloco deve conter os números de 1 a 9, uma única vez cada.',
    },
    {
      name: 'Procure uma célula com uma só opção',
      text: 'Escolha uma célula vazia e veja os números que já estão na linha, na coluna e no bloco dela. Se falta apenas um número nos três ao mesmo tempo, ele é o número da célula.',
    },
    {
      name: 'Procure um número com um só lugar',
      text: 'Escolha um número e uma linha, coluna ou bloco. Se todas as outras células vazias estão bloqueadas por uma cópia desse número, ele só pode ir na única célula que sobrou.',
    },
    {
      name: 'Use anotações quando as jogadas fáceis acabarem',
      text: 'Escreva como anotação os números possíveis em cada célula vazia. Os padrões nas anotações permitem riscar candidatos até que sobre um só.',
    },
    {
      name: 'Confira e termine',
      text: 'Continue até preencher todas as células. Se sentir vontade de chutar, provavelmente um candidato foi esquecido antes, então confira as suas anotações.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'O objetivo',
      paragraphs: [
        'Preencha a grade inteira de modo que cada linha, coluna e bloco de 3×3 tenha os números de 1 a 9 uma só vez. Os números são apenas símbolos, então não há matemática envolvida. É um quebra-cabeça de lógica pura, e todo sudoku deste site tem exatamente uma resposta.',
      ],
    },
  ],
  rulesHeading: 'As três regras, com ilustrações',
  rules: [
    {
      heading: 'Linhas',
      text: 'Cada uma das nove linhas tem de 1 a 9 uma só vez. A linha destacada já contém 5, 3 e 7, então nenhum deles pode aparecer de novo nas células vazias dela.',
      label: 'Grade de sudoku com a linha de cima destacada',
    },
    {
      heading: 'Colunas',
      text: 'O mesmo vale para cada coluna. A coluna destacada contém 5, 6, 8, 4 e 7, o que descarta esses números para as outras células dela.',
      label: 'Grade de sudoku com a coluna da esquerda destacada',
    },
    {
      heading: 'Blocos',
      text: 'Cada bloco de 3×3 também precisa ter todos os números uma só vez. O bloco destacado já tem 5, 3, 6, 9 e 8.',
      label: 'Grade de sudoku com o bloco do canto superior esquerdo destacado',
    },
  ],
  sectionsAfter: [
    {
      heading: 'Sua primeira jogada',
      paragraphs: [
        'Olhe a célula central no diagrama abaixo. A linha, a coluna e o bloco dela juntos já contêm 1, 2, 3, 4, 6, 7, 8 e 9. Só falta o 5, então o 5 vai ali. Isso é um único nu, a primeira técnica que todo jogador aprende.',
      ],
    },
  ],
  firstMove: {
    label: 'Grade de sudoku com a célula central destacada e a linha, a coluna e o bloco dela sombreados',
    caption: 'Só o 5 cabe na célula destacada.',
  },
  tipsSection: {
    heading: 'Dicas para iniciantes',
    paragraphs: [
      'Comece pelo número que mais aparece no tabuleiro, já que ele bloqueia mais células. Percorra os números um a um e preencha o que os bloqueios revelam.',
      'Não chute. Todo sudoku pode ser resolvido com lógica, e o botão Dica diz o nome da técnica que acha a próxima célula sempre que você quiser aprender uma. Quando estiver pronto para mais, os guias de estratégia cobrem dez técnicas, do fácil ao especialista.',
    ],
  },
  faq: [
    {
      question: 'Preciso ser bom de matemática para jogar sudoku?',
      answer: 'Não. Os números poderiam ser letras ou cores. O sudoku é uma questão de lógica e eliminação, não de aritmética.',
    },
    {
      question: 'Posso chutar?',
      answer: 'Nunca é necessário. Um sudoku bem feito tem uma solução que se alcança só com raciocínio, e um chute costuma levar a uma contradição mais adiante.',
    },
    {
      question: 'O que são anotações?',
      answer: 'Pequenas notas em uma célula, listando os números que ainda poderiam ir ali. Ative-as pelo botão Anotações ou pela tecla N.',
    },
    {
      question: 'Qual dificuldade devo escolher primeiro?',
      answer: 'Comece pelo Fácil. Quando os únicos ficarem naturais, passe para o Médio, onde você vai encontrar pares e truques de linha.',
    },
  ],
};
