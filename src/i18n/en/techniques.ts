export const techniques = {
  'naked-single': {
    name: 'Naked single',
    summary: 'A cell where only one digit still fits.',
    title: 'Naked Single – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the naked single, the first Sudoku technique: how to spot a cell with only one possible digit, with a diagram and tips.',
    intro: [
      'A naked single is an empty cell that has only one candidate left. Every other digit is already used in the cell’s row, column or box, so the remaining digit has to go there.',
      'It is the most basic technique in Sudoku and the one you will use more than any other.',
    ],
    steps: [
      'Pick an empty cell and list the digits already in its row, column and box.',
      'Cross those digits out of 1 to 9.',
      'If exactly one digit survives, write it in.',
      'Fill in notes first if you want the computer-style view: a cell with a single note is a naked single.',
    ],
    example: {
      label: 'Sudoku grid where the centre cell sees every digit except 7',
      caption: 'The highlighted cell sees 1, 2, 8 in its row, 3 and 4 in its column and 5, 6, 9 in its box. Only 7 is left.',
    },
    tips: [
      'Start with cells that sit where a row, column and box are all nearly full.',
      'After every placement, check the peers of that cell: each one may have just become a naked single.',
    ],
  },
  'hidden-single': {
    name: 'Hidden single',
    summary: 'A digit that has only one possible cell in a row, column or box.',
    title: 'Hidden Single – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the hidden single: how to find the one cell where a digit can go in a row, column or box, with a diagram and tips.',
    intro: [
      'A hidden single is a digit that fits in only one cell of a row, column or box, even though that cell may still have several candidates. The digit is hidden among the other notes.',
      'Hidden singles are the second basic technique, and they unlock most easy puzzles.',
    ],
    steps: [
      'Choose a digit and look at a box, row or column that does not contain it yet.',
      'Cross out every cell that already sees that digit in its row or column.',
      'If only one empty cell is left, the digit goes there.',
      'Repeat for the other digits and units.',
    ],
    example: {
      label: 'Sudoku grid where only the bottom-right cell of the top-left box can hold a 5',
      caption: 'Four 5s block every cell of the top-left box except the highlighted one, so the 5 must go there.',
    },
    tips: [
      'Scan boxes first. Three or four copies of a digit often leave a single gap in a box.',
      'Use notes. A digit that appears in only one cell’s notes within a unit is a hidden single.',
    ],
  },
  'naked-pair': {
    name: 'Naked pair',
    summary: 'Two cells in a unit that share the same two candidates.',
    title: 'Naked Pair – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the naked pair: how two cells with the same two candidates let you remove those digits elsewhere in the unit.',
    intro: [
      'A naked pair is two cells in the same row, column or box that both contain exactly the same two candidates. Those two digits must fill those two cells, so they cannot go anywhere else in the unit.',
      'You can therefore delete both digits from the notes of every other cell in that unit.',
    ],
    steps: [
      'Fill in notes for a row, column or box.',
      'Look for two cells that both hold the same two digits and nothing else.',
      'Remove those two digits from all other cells in the unit.',
      'Check whether any cell now has a single candidate left.',
    ],
    example: {
      label: 'Top row with two cells holding the candidates 2 and 7 and a third cell holding 2, 5 and 7',
      caption: 'Two cells share the candidates 2 and 7. The third cell loses both, which leaves it with a 5.',
    },
    tips: [
      'Pairs are easiest to see in units with few empty cells.',
      'The same idea works for a naked triple, which is covered in a separate guide.',
    ],
  },
  'pointing-pair': {
    name: 'Pointing pair',
    summary: 'A digit confined to one row or column inside a box.',
    title: 'Pointing Pair – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn pointing pairs and triples: when a digit in a box is limited to one line, you can remove it from the rest of that line.',
    intro: [
      'A pointing pair appears when a digit’s candidates inside a box all lie on one row or one column. The digit has to land on that line inside the box, so it cannot appear in the same line outside the box.',
      'The same pattern with three cells is called a pointing triple, and it works the same way.',
    ],
    steps: [
      'Pick a box and a digit that is not placed in it yet.',
      'Check whether all of its candidates in the box share a row or a column.',
      'If so, remove that digit from the other cells of that row or column outside the box.',
      'Look for newly exposed singles.',
    ],
    example: {
      label: 'Top-left box where the digit 6 can only go in the top row, with 6 crossed out elsewhere in that row',
      caption: 'In the box, a 6 fits only in the first row. The 6 is therefore removed from the rest of that row.',
    },
    tips: [
      'Look at boxes where two rows are blocked by the same digit.',
      'Box-line reduction is the mirror image of this technique.',
    ],
  },
  'box-line-reduction': {
    name: 'Box-line reduction',
    summary: 'A digit in a row or column confined to one box.',
    title: 'Box-Line Reduction – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn box-line reduction: when a digit in a row or column is limited to one box, remove it from the rest of that box.',
    intro: [
      'Box-line reduction, also called claiming, works in the opposite direction to a pointing pair. If every candidate for a digit in a row or column lies inside one box, that digit must be in that box, so it can be removed from the box’s other cells.',
    ],
    steps: [
      'Choose a row or column and a digit that is not placed in it yet.',
      'Check whether all its candidate cells lie in a single box.',
      'If so, delete that digit from the box’s cells that are outside the line.',
      'Look for singles that appear as a result.',
    ],
    example: {
      label: 'Top row where the digit 4 can only go in the first box, with 4 crossed out in other cells of that box',
      caption: 'In the top row a 4 fits only in the first box. Other cells of that box cannot be a 4.',
    },
    tips: [
      'Rows and columns that are nearly full are the best places to look.',
      'Together, pointing pairs and box-line reduction are called intersection techniques.',
    ],
  },
  'hidden-pair': {
    name: 'Hidden pair',
    summary: 'Two digits that fit only in the same two cells of a unit.',
    title: 'Hidden Pair – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the hidden pair: two digits that appear in only two cells of a unit let you clear all other candidates from those cells.',
    intro: [
      'A hidden pair is two digits that, within one unit, can only go in the same two cells. Those cells must hold those two digits, so every other candidate in them can be removed.',
      'It is the mirror image of a naked pair: instead of two cells with two candidates, the pair hides among extra candidates.',
    ],
    steps: [
      'Fill in notes and pick a row, column or box.',
      'Find two digits that each appear in exactly the same two cells.',
      'Delete all other candidates from those two cells.',
      'Check the result for singles and pairs.',
    ],
    example: {
      label: 'Top row where the digits 3 and 8 appear only in two cells, whose other candidates are crossed out',
      caption: 'The digits 3 and 8 occur only in two cells of the row, so those cells keep only 3 and 8.',
    },
    tips: [
      'Count how often each digit appears in a unit. A digit that appears twice is a pair candidate.',
      'A hidden pair is often easier to find than a naked triple.',
    ],
  },
  'naked-triple': {
    name: 'Naked triple',
    summary: 'Three cells in a unit whose candidates come from just three digits.',
    title: 'Naked Triple – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the naked triple: three cells that share three candidates between them let you remove those digits from the rest of the unit.',
    intro: [
      'A naked triple is three cells in one unit whose candidates, taken together, are only three digits. Each cell does not have to hold all three. For example, the cells might hold 1/5, 5/9 and 1/9.',
      'Since three cells use up the three digits, those digits can be removed from every other cell in the unit.',
    ],
    steps: [
      'Find three cells in a unit that each have two or three candidates.',
      'Check that the union of their candidates is exactly three digits.',
      'Remove those three digits from every other cell in the unit.',
      'Look for newly formed singles.',
    ],
    example: {
      label: 'Top row with three cells holding combinations of 1, 5 and 9 and two other cells losing those digits',
      caption: 'Three cells use only the digits 1, 5 and 9. Those digits are removed from the other cells in the row.',
    },
    tips: [
      'Sets such as 12, 23 and 13 form a triple just as 123, 123 and 123 do.',
      'Always look for a pair first. Triples are rarer.',
    ],
  },
  'x-wing': {
    name: 'X-wing',
    summary: 'A rectangle of one digit across two rows and two columns.',
    title: 'X-Wing – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the X-wing: how a digit confined to the same two columns in two rows lets you remove it from the rest of those columns.',
    intro: [
      'An X-wing involves one digit and four cells forming a rectangle. If in two rows the digit can go in only the same two columns, it must fill two opposite corners of the rectangle. Either way, each of those columns gets the digit in one of the two rows.',
      'So the digit can be removed from every other cell in those two columns. The same logic works with rows and columns swapped.',
    ],
    steps: [
      'Pick a digit and look for two rows where it has exactly two candidate cells.',
      'Check that both rows use the same two columns.',
      'Remove the digit from all other cells in those two columns.',
      'Try the same with columns as the base lines.',
    ],
    example: {
      label: 'Grid with a rectangle of four cells holding candidate 6 and three other cells with 6 crossed out',
      caption: 'The 6 occupies the same two columns in two rows, forming an X-wing. All other 6s in those columns are removed.',
    },
    tips: [
      'Mark one digit in notes across the whole grid before searching.',
      'An X-wing is a swordfish of size two. Swordfish extends the idea to three rows.',
    ],
  },
  'xy-wing': {
    name: 'XY-wing',
    summary: 'A pivot cell and two pincer cells that force a shared digit out of view.',
    title: 'XY-Wing – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the XY-wing: a three-cell pattern with two candidates each that lets you eliminate a digit from cells that see both pincers.',
    intro: [
      'An XY-wing uses three cells that each have exactly two candidates. The pivot holds X and Y. One pincer, which sees the pivot, holds X and Z. The other pincer, which also sees the pivot, holds Y and Z.',
      'Whichever digit the pivot takes, one of the pincers becomes Z. So any cell that sees both pincers cannot be Z.',
    ],
    steps: [
      'Find a cell with exactly two candidates, X and Y. This is the pivot.',
      'Find a pincer that sees the pivot and holds X and a new digit Z.',
      'Find a second pincer that sees the pivot and holds Y and Z.',
      'Remove Z from every cell that sees both pincers.',
    ],
    example: {
      label: 'Three highlighted cells with two candidates each and a fourth cell that has the digit 3 crossed out',
      caption: 'The pivot holds 1 and 2, and the pincers hold 1 and 3 and 2 and 3. A cell seeing both pincers cannot be 3.',
    },
    tips: [
      'Look for cells with two candidates first. They are the only possible pivots and pincers.',
      'Check carefully that both pincers see the pivot. Seeing is the whole logic of the pattern.',
    ],
  },
  swordfish: {
    name: 'Swordfish',
    summary: 'An X-wing extended to three rows and three columns.',
    title: 'Swordfish – Sudoku Technique Explained | Sudoku Haven',
    description: 'Learn the swordfish: a three-row pattern for one digit that removes that digit from the rest of three columns.',
    intro: [
      'A swordfish extends the X-wing to three lines. For one digit, take three rows where the digit has two or three candidates, all within the same three columns. The digit must occupy one cell in each row, so it will use up all three columns.',
      'Any other candidate for that digit in those columns can be removed. The pattern also works with rows and columns swapped.',
    ],
    steps: [
      'Pick a digit and find three rows in which it has two or three candidate cells.',
      'Check that all those cells lie within the same three columns.',
      'Remove the digit from every other cell in those three columns.',
      'Repeat with columns as the base lines.',
    ],
    example: {
      label: 'Grid with six candidate 4s across three rows and three columns and three other 4s crossed out',
      caption: 'Three rows hold the 4 only in the same three columns. Other 4s in those columns can be removed.',
    },
    tips: [
      'Not every row needs all three columns. A row may use only two of them.',
      'If you cannot find a swordfish, look for an X-wing first. It is far more common.',
    ],
  },
};
