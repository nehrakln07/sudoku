export const howTo = {
  title: 'How to Play Sudoku – Rules and Examples | Sudoku Haven',
  description:
    'Learn how to play Sudoku in minutes. The rules, illustrated examples and a simple method for finding your first moves, with tips for beginners.',
  h1: 'How to Play Sudoku',
  lead: 'Sudoku has one rule and no arithmetic. Here is everything you need to start solving.',
  howToName: 'How to solve a Sudoku puzzle',
  steps: [
    {
      name: 'Look at the grid',
      text: 'A Sudoku grid has 81 cells arranged in nine rows, nine columns and nine 3×3 boxes. Some cells already hold digits. These are the givens and they never change.',
    },
    {
      name: 'Remember the one rule',
      text: 'Every row, every column and every box must contain each digit from 1 to 9 exactly once.',
    },
    {
      name: 'Find a cell with only one option',
      text: 'Pick an empty cell and look at the digits already in its row, column and box. If only one digit is missing from all three, that digit belongs in the cell.',
    },
    {
      name: 'Find a digit with only one place',
      text: 'Pick a digit and a row, column or box. If every other empty cell is blocked by a copy of that digit, it must go in the one cell that is left.',
    },
    {
      name: 'Use pencil marks when the easy moves run out',
      text: 'Write the possible digits in each empty cell as notes. Patterns in the notes let you cross out candidates until a single appears.',
    },
    {
      name: 'Check and finish',
      text: 'Keep going until every cell is filled. If you ever feel the need to guess, a candidate was most likely missed earlier, so re-check your notes.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'The goal',
      paragraphs: [
        'Fill the whole grid so that each row, column and 3×3 box contains the digits 1 to 9 once. The digits are only labels, so no maths is involved. It is a pure logic puzzle, and every puzzle on this site has exactly one answer.',
      ],
    },
  ],
  rulesHeading: 'The three rules, illustrated',
  rules: [
    {
      heading: 'Rows',
      text: 'Each of the nine rows holds 1 to 9 once. The highlighted row already contains 5, 3 and 7, so none of them can appear in its empty cells again.',
      label: 'Sudoku grid with the top row highlighted',
    },
    {
      heading: 'Columns',
      text: 'The same goes for each column. The highlighted column contains 5, 6, 8, 4 and 7, which rules those digits out for its other cells.',
      label: 'Sudoku grid with the left column highlighted',
    },
    {
      heading: 'Boxes',
      text: 'Each 3×3 box must also contain every digit once. The highlighted box already has 5, 3, 6, 9 and 8.',
      label: 'Sudoku grid with the top-left box highlighted',
    },
  ],
  sectionsAfter: [
    {
      heading: 'Your first move',
      paragraphs: [
        'Look at the centre cell in the diagram below. Its row, its column and its box together already contain 1, 2, 3, 4, 6, 7, 8 and 9. Only 5 is missing, so 5 goes there. This is a naked single, the first technique every player learns.',
      ],
    },
  ],
  firstMove: {
    label: 'Sudoku grid with the centre cell highlighted and its row, column and box shaded',
    caption: 'Only a 5 fits in the highlighted cell.',
  },
  tipsSection: {
    heading: 'Tips for beginners',
    paragraphs: [
      'Start with the digit that appears most often on the board, since it blocks the most cells. Work through the digits one by one and fill in what the blocks reveal.',
      'Do not guess. Every puzzle can be solved by logic, and the Hint button names the technique that finds the next cell whenever you want to learn one. When you are ready for more, the strategy guides cover ten techniques from easy to expert.',
    ],
  },
  faq: [
    {
      question: 'Do I need to be good at maths to play Sudoku?',
      answer: 'No. The digits could be letters or colours. Sudoku is about logic and elimination, not arithmetic.',
    },
    {
      question: 'Is it okay to guess?',
      answer: 'It is never necessary. A well-made puzzle has one solution that can be reached by reasoning alone, and a guess usually leads to a contradiction later on.',
    },
    {
      question: 'What are pencil marks?',
      answer: 'Small notes in a cell listing the digits that could still go there. Turn them on with the Notes button or the N key.',
    },
    {
      question: 'Which difficulty should I choose first?',
      answer: 'Start with Easy. When singles feel natural, move on to Medium, where you will meet pairs and line tricks.',
    },
  ],
};
