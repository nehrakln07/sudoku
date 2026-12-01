/**
 * Long-form guide copy: the strategy hub, the ten technique guides, the rules and solver
 * pages, the glossary, the difficulty explainer and the extra About and page text.
 *
 * Numbers are never written here. Anything that is counted (how many puzzles need a technique,
 * how many givens a level has, the worked example boards) is computed from the puzzle library
 * by scripts/technique-stats.ts and filled into the {placeholders} at build time.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Last updated {date}',
    nav: { glossary: 'Glossary', levels: 'Difficulty levels' },
    whenToUse: 'When to use it',
    howToSpot: 'How to spot it',
    whyItWorks: 'Why it works',
    tips: 'Tips for finding it faster',
    mistakes: 'Common mistakes',
    faq: 'Frequently asked questions',
    keepLearning: 'Keep learning',
    compareHeading: '{technique} compared with {other}',
    dataHeading: 'How often our puzzles need it',
    exampleHeading: 'Worked example on a real board',
    practiceLink: 'Practice {technique} drills',
    lessonLink: 'Take the {technique} lesson',
    hubLink: 'All sudoku strategies',
    solverLink: 'Open the step-by-step solver',
    glossaryLink: 'Sudoku glossary',
    levelsLink: 'How difficulty levels work',
    relatedHeading: 'Two related techniques',
    stepName: 'Step {n}',
    table: {
      feature: 'Feature',
      cells: 'Cells involved',
      level: 'Difficulty level',
      share: 'Our puzzles that use it',
      effect: 'What it does',
    },
    example: {
      intro:
        'This is a real position from puzzle {puzzle} of our library. {filled} of the 81 cells are filled in and {empty} are still empty.',
      diagramLabel: 'Sudoku board from puzzle {puzzle} showing the pattern for this technique',
      caption: 'Highlighted cells form the pattern. Crossed-out candidates are the ones the technique removes.',
      cellsLead: 'Candidates in the cells that matter:',
      cellCandidates: '{cell}: {digits}',
      resultPlace: 'Result: {cell} is {digit}.',
      resultEliminate: 'Result: these candidates are removed: {list}.',
      eliminated: '{cell} (loses {digits})',
    },
    data: {
      summary: 'Of the {total} puzzles in our library, {used} ({percent}) use {technique} at least once on the way to the solution.',
      hardest: 'In {count} of them it is the hardest technique the puzzle needs.',
      levelColumn: 'Level',
      puzzlesColumn: 'Puzzles',
      useColumn: 'Use it',
      shareColumn: 'Share',
      hardestColumn: 'Need it as the hardest',
      note: 'A technique is counted when our solver, which always takes the simplest available step first, applies it at least once. A pattern that is on the board but not needed is not counted. These numbers are recalculated from the puzzle files whenever the site is built.',
    },
    techniqueFooter: {
      practiceIntro: 'Try it yourself on real positions:',
      relatedIntro: 'Techniques that work well alongside it:',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Sudoku Strategy: 10 Techniques and Tricks Explained',
    description:
      'Sudoku strategies from naked singles to swordfish, ranked by difficulty. Each technique has a worked example, a comparison and real data.',
    h1: 'Sudoku Strategy Guide',
    definition:
      'Sudoku strategy is the set of logical techniques that let you fill every cell without guessing. Start with singles, which place a digit directly, then move on to elimination tricks such as pairs and pointing pairs, and finally to patterns like the X-wing, XY-wing and swordfish. This guide ranks all ten techniques by difficulty.',
    whenHeading: 'Which technique to reach for',
    when: [
      'A cell or a unit is almost full: look for naked singles and hidden singles.',
      'You are stuck and have filled in notes: look for naked pairs, pointing pairs and box-line reduction.',
      'Notes are in and the board is crowded with two-candidate cells: look for hidden pairs, naked triples and the XY-wing.',
      'One digit repeats in the same rows or columns: look for an X-wing, then a swordfish.',
    ],
    orderHeading: 'The order to work in',
    order: [
      'Scan for naked and hidden singles until none are left.',
      'Turn on notes, or fill in every candidate by hand.',
      'Look for pointing pairs and box-line reduction, which need only one digit at a time.',
      'Look for naked pairs, then hidden pairs and naked triples.',
      'Only then search for X-wings, XY-wings and swordfish.',
      'After every elimination, go back to step 1: a single may have appeared.',
    ],
    tableHeading: 'All ten techniques side by side',
    tableName: 'Technique',
    tableLevel: 'Level',
    tableCells: 'Cells involved',
    tableShare: 'Our puzzles that use it',
    levelIntro: 'Techniques at this level:',
    mistakesHeading: 'Common strategy mistakes',
    mistakes: [
      'Guessing instead of eliminating. Every puzzle here can be solved by logic alone, so a guess is never required.',
      'Jumping to advanced patterns before the easy scan is complete. A forgotten single costs more time than any wing.',
      'Letting notes go out of date. A stale candidate makes patterns appear that are not there and hides ones that are.',
      'Reading a technique’s name as its rule. Check that the digits and cells really match before you remove anything.',
    ],
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        question: 'What is the best strategy for solving Sudoku?',
        answer:
          'Scan for singles first, add notes when they run out, and then look for eliminations: pointing pairs and box-line reduction, then pairs and triples, then wings and fish. Always re-scan for singles after every elimination.',
      },
      {
        question: 'Are there any Sudoku tricks that always work?',
        answer:
          'No single trick solves every puzzle, but the order matters. A fast scan of one digit at a time finds hidden singles, and the techniques on this page cover everything our puzzles need, so none requires guessing.',
      },
      {
        question: 'Which technique should I learn after singles?',
        answer:
          'Learn the pointing pair next. It needs only one digit at a time, it unlocks many medium puzzles, and it prepares you for box-line reduction and the naked pair.',
      },
      {
        question: 'Do I need all ten techniques to solve a puzzle?',
        answer:
          'Not for easy and medium puzzles. Easy ones need only the two singles, and medium ones add pairs and line tricks. Hard and expert puzzles need the rest, and the data table on this page shows how many puzzles use each one.',
      },
    ],
    practiceLink: 'Practice technique drills',
    learnLink: 'Follow the guided lessons',
  },

  rules: {
    title: 'Sudoku Rules: How to Play Sudoku for Beginners',
    description:
      'The rules of Sudoku in one minute: how to play, how to find your first move, and a real worked example with cell references.',
    h1: 'How to Play Sudoku: The Rules',
    definition:
      'Sudoku is played on a 9×9 grid divided into nine 3×3 boxes. The rules are simple: fill every empty cell with a digit from 1 to 9 so that each row, each column and each box contains every digit exactly once. No arithmetic is needed, and every puzzle here has one solution.',
    glanceHeading: 'The rules at a glance',
    glance: [
      'Every row contains the digits 1 to 9 exactly once.',
      'Every column contains the digits 1 to 9 exactly once.',
      'Every 3×3 box contains the digits 1 to 9 exactly once.',
    ],
    stepsHeading: 'How to find your first move',
    exampleHeading: 'Your first move, on a real board',
    levelsHeading: 'What each difficulty level asks of you',
    levelsIntro: 'The rules never change between levels. What changes is the technique you need, and how much the puzzle gives you to start with.',
    levelsTable: { level: 'Level', techniques: 'Hardest technique needed', givens: 'Digits given at the start' },
    givensRange: '{min} to {max}',
    mistakesHeading: 'Common beginner mistakes',
    mistakes: [
      'Guessing. If you are unsure, look for a cell or unit where only one thing is possible, or use the hint button.',
      'Repeating a digit in a box. Players check rows and columns and forget the box.',
      'Treating Sudoku as arithmetic. The digits are just symbols, and sums never matter.',
      'Entering digits without notes on a harder puzzle. Pencil marks are what make later techniques visible.',
    ],
    faqExtra: [
      {
        question: 'Does every Sudoku puzzle have only one solution?',
        answer:
          'A well-formed puzzle does. Every puzzle on this site has exactly one solution, which we prove when the puzzle is generated and check again every time the site is built.',
      },
      {
        question: 'Do I ever have to guess in Sudoku?',
        answer:
          'Not here. Every puzzle on this site can be completed with the ten techniques in our strategy guides, so trial and error is never needed.',
      },
    ],
    practiceLink: 'Play an easy puzzle',
    strategyLink: 'Learn the techniques behind the hints',
  },

  solver: {
    title: 'Sudoku Solver With Step-by-Step Explanations',
    description:
      'Enter any Sudoku and see it solved one technique at a time, with every step explained. Free, instant, and nothing leaves your device.',
    h1: 'Sudoku Solver With Step-by-Step Explanations',
    definition:
      'A sudoku solver finds the answer to a puzzle you type in. This one also explains every step: it solves the way a person would, naming the technique behind each move, such as a naked single or an X-wing, and showing exactly which cells are involved. It runs in your browser, so your puzzle stays private.',
    whenHeading: 'When to use the solver',
    when: [
      'You are stuck on a puzzle from a book or newspaper and want to understand the next move, not just the answer.',
      'You want to check that a puzzle you typed in has exactly one solution.',
      'You are learning techniques and want to see them applied to a real grid.',
      'You want to find out how hard a puzzle really is.',
    ],
    spotHeading: 'How to use it',
    spot: [
      'Type the digits you know into the grid, or paste all 81 characters with 0 or a dot for empty cells.',
      'Press Solve. The solver first checks that the puzzle has exactly one solution.',
      'Read the steps in order. Each one names the technique and the cells it uses.',
      'If you only need one move, stop after the first step and play it yourself.',
      'If the solver says the puzzle needs more than our ten techniques, the remaining cells are completed by a search and labelled as such.',
    ],
    exampleHeading: 'What a step looks like',
    compareHeading: 'Step-by-step solver compared with an answer-only solver',
    compareTable: {
      feature: 'Question',
      ours: 'This solver',
      plain: 'Answer-only solver',
      rows: [
        { label: 'Shows the answer', ours: 'Yes', plain: 'Yes' },
        { label: 'Explains each step', ours: 'Yes, in plain language', plain: 'No' },
        { label: 'Names the technique used', ours: 'Yes', plain: 'No' },
        { label: 'Checks that the puzzle has one solution', ours: 'Yes, before solving', plain: 'Sometimes' },
        { label: 'Tells you when logic runs out', ours: 'Yes, search steps are labelled', plain: 'No' },
      ],
    },
    dataHeading: 'The techniques the solver can name',
    dataIntro:
      'All {total} puzzles in our library are solved by the step-by-step solver using only the techniques below, with no guessing. The table shows how many of them use each technique at least once.',
    dataTable: { technique: 'Technique', puzzles: 'Puzzles using it', share: 'Share of library' },
    mistakesHeading: 'Common mistakes when entering a puzzle',
    mistakes: [
      'Mistyping one given. A single wrong digit usually makes the puzzle unsolvable, and the solver will say so.',
      'Leaving out a digit when copying from a newspaper. A puzzle with too few givens can have many solutions.',
      'Expecting a unique answer from a puzzle with several solutions. The solver reports it instead of picking one.',
      'Entering candidates as givens. Only fixed digits go in the grid, not pencil marks.',
    ],
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        question: 'How does a step-by-step Sudoku solver work?',
        answer:
          'It looks for the simplest logical move available, applies it, and repeats. Each move is named and explained, so you see the same reasoning a person would use rather than a brute-force search.',
      },
      {
        question: 'Is my puzzle sent to a server?',
        answer:
          'No. The solver runs in your browser and nothing you type is uploaded. The site has no backend at all.',
      },
      {
        question: 'What happens if the puzzle has no solution or more than one?',
        answer:
          'The solver checks this first. If there is no solution, or more than one, it tells you instead of guessing, because a puzzle with several solutions is not a well-formed Sudoku.',
      },
      {
        question: 'Can I use the solver for a puzzle from a photo?',
        answer:
          'Yes. The Play any puzzle page can read a photo of a printed grid in your browser, let you correct any digit it is unsure about, and then play or hint the puzzle.',
      },
    ],
    importLink: 'Play any puzzle from a photo or link',
    strategyLink: 'Learn the techniques it names',
  },

  glossary: {
    title: 'Sudoku Glossary: Terms Every Solver Should Know',
    description:
      'Clear definitions of Sudoku terms: candidate, unit, naked single, X-wing, bivalue cell and more, each with a link you can share.',
    h1: 'Sudoku Glossary',
    definition:
      'This glossary defines the words used in Sudoku guides, from the board itself (cell, row, box) to the solving techniques (naked single, X-wing, swordfish). Each entry is a short paragraph with its own link, so you can share the exact definition you need. Terms that have a full guide link to it.',
    jumpLabel: 'Jump to a term',
    readGuide: 'Read the guide',
    termSetName: 'Sudoku glossary',
    terms: [
      { id: 'cell', term: 'Cell', definition: 'One of the 81 squares of a Sudoku grid. A cell either holds a digit from 1 to 9 or is empty. Cells are named by row and column, so R4C7 is the cell in row 4, column 7.' },
      { id: 'row', term: 'Row', definition: 'A horizontal line of nine cells. Each row must contain every digit from 1 to 9 exactly once. Rows are numbered 1 to 9 from top to bottom.' },
      { id: 'column', term: 'Column', definition: 'A vertical line of nine cells. Each column must contain every digit from 1 to 9 exactly once. Columns are numbered 1 to 9 from left to right.' },
      { id: 'box', term: 'Box', definition: 'One of the nine 3×3 squares that make up the grid, also called a block or region. Each box must contain every digit from 1 to 9 exactly once. Boxes are numbered 1 to 9 from left to right and top to bottom.' },
      { id: 'unit', term: 'Unit', definition: 'A row, a column or a box. Every unit has nine cells and must hold each digit once, which is why most techniques are described as working inside a unit. A grid has 27 units.' },
      { id: 'peers', term: 'Peers', definition: 'The cells that share a row, column or box with a given cell. Every cell has 20 peers. A digit placed in a cell is ruled out for all of its peers.' },
      { id: 'given', term: 'Given', definition: 'A digit printed on the board when the puzzle starts, also called a clue. Givens cannot be changed. Easier puzzles tend to start with more givens, but the difficulty comes from the techniques needed.' },
      { id: 'candidate', term: 'Candidate', definition: 'A digit that could still legally go in an empty cell, given the digits already placed in its row, column and box. Techniques work by removing candidates until only one is left.' },
      { id: 'notes', term: 'Notes', definition: 'Small digits written in a cell to record its remaining candidates, also called pencil marks. Notes make elimination techniques such as pairs and fish visible. Auto-notes fills them in for you.' },
      { id: 'placement', term: 'Placement', definition: 'Writing a final digit into a cell. Singles lead to placements, while most other techniques lead to eliminations that set up a later placement.' },
      { id: 'elimination', term: 'Elimination', definition: 'Removing a candidate from a cell because the digit cannot go there. Most advanced techniques do not place digits directly. They eliminate candidates until a single appears.' },
      { id: 'naked-single', term: 'Naked single', definition: 'An empty cell with only one candidate left. The digit must go there. It is the most basic technique, and it is found by looking at a single cell and its peers.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Hidden single', definition: 'A digit that has only one possible cell in a row, column or box. The cell may still list other candidates, but the digit has nowhere else to go in that unit.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Naked pair', definition: 'Two cells in one unit that hold exactly the same two candidates. Those digits belong in those two cells, so they are removed from the other cells in the unit.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Naked triple', definition: 'Three cells in one unit whose candidates together are only three digits. The three digits belong in those cells, so they are removed from the rest of the unit.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Hidden pair', definition: 'Two digits that can go in only the same two cells of a unit. Those cells can hold nothing else, so their other candidates are removed.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Pointing pair', definition: 'A digit whose candidates in a box all lie on one row or column. The digit is removed from the rest of that line outside the box. With three cells it is a pointing triple.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Box-line reduction', definition: 'A digit whose candidates in a row or column all lie in one box. The digit is removed from the rest of that box. It is the mirror image of a pointing pair.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Locked candidates', definition: 'The common name for pointing pairs and box-line reduction together. A candidate is locked when a box and a line overlap so that the digit has to be in the overlap.' },
      { id: 'x-wing', term: 'X-wing', definition: 'A rectangle of one digit across two rows and two columns. If the digit has only two cells in each of two rows, and they share two columns, the digit is removed from the rest of those columns.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Swordfish', definition: 'A fish pattern on one digit across three rows and three columns. If three rows hold the digit only in the same three columns, it is removed from the rest of those columns.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Fish', definition: 'The family of patterns that includes the X-wing (size two), swordfish (size three) and jellyfish (size four). A fish uses one digit, a set of base lines and the same number of cover lines.' },
      { id: 'xy-wing', term: 'XY-wing', definition: 'Three two-candidate cells: a pivot holding X and Y, and two pincers holding X with Z and Y with Z. Z is removed from every cell that sees both pincers.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-wing', definition: 'A variation of the XY-wing in which the pivot holds three candidates, X, Y and Z. Z is removed from cells that see the pivot and both pincers. The solver on this site does not need it.' },
      { id: 'bivalue-cell', term: 'Bivalue cell', definition: 'An empty cell with exactly two candidates. Bivalue cells are the building blocks of the XY-wing and are good places to start a search for wings.' },
      { id: 'pivot', term: 'Pivot', definition: 'The central cell of an XY-wing, which holds the two digits X and Y. The two pincers each share one of those digits with the pivot.' },
      { id: 'pincer', term: 'Pincer', definition: 'One of the two outer cells of an XY-wing. Each pincer sees the pivot and holds one of the pivot’s digits plus the shared digit Z.' },
      { id: 'base-line', term: 'Base line', definition: 'In a fish pattern, one of the rows (or columns) that holds the digit in a limited set of positions. The base lines decide which cover lines the digit is confined to.' },
      { id: 'cover-line', term: 'Cover line', definition: 'In a fish pattern, one of the columns (or rows) that the base lines’ candidates fall in. The digit is removed from the cover lines outside the base lines.' },
      { id: 'house', term: 'House', definition: 'Another word for a unit: a row, a column or a box. Some Sudoku writers use house, others use unit or region.' },
      { id: 'unique-solution', term: 'Unique solution', definition: 'A well-formed Sudoku has exactly one valid completion. Every puzzle on this site has been proven to have one, and the solution is checked again at every build.' },
      { id: 'guessing', term: 'Guessing', definition: 'Trying a digit without a logical reason and seeing what happens, also called trial and error or bifurcation. Our puzzles are built so that guessing is never needed.' },
      { id: 'backtracking', term: 'Backtracking', definition: 'A computer method that tries digits in order and undoes them when they fail. It always finds the answer but does not explain it in human terms. We use it only to prove a puzzle has one solution.' },
      { id: 'human-solver', term: 'Human-style solver', definition: 'A solver that applies the techniques a person would use, always taking the simplest available step first. We use it to rate puzzles and to power hints and the step-by-step solver.' },
      { id: 'difficulty-rating', term: 'Difficulty rating', definition: 'The hardest technique a puzzle requires. On this site, easy needs singles, medium adds pairs and line tricks, hard adds hidden pairs, triples and X-wing, and expert adds XY-wing and swordfish.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Clue count', definition: 'The number of givens a puzzle starts with. It is a weak guide to difficulty, because a puzzle with few givens can still be solved with simple techniques.' },
      { id: 'daily-puzzle', term: 'Daily puzzle', definition: 'One puzzle each day, the same for every player. The difficulty follows the day of the week, and winning on the day extends your streak.', link: '/daily/' },
      { id: 'streak', term: 'Streak', definition: 'The number of consecutive days on which you have completed the daily puzzle. It is stored only on your device.' },
      { id: 'auto-notes', term: 'Auto-notes', definition: 'A game option that fills in every candidate and keeps them up to date as you play. It saves the bookkeeping so you can concentrate on spotting patterns.' },
    ],
  },

  levels: {
    title: 'Sudoku Difficulty Levels Explained: How We Rate Puzzles',
    description:
      'How Sudoku Toki rates puzzles: easy, medium, hard and expert are defined by the techniques they need, not by how many numbers are given.',
    h1: 'Sudoku Difficulty Levels Explained',
    definition:
      'Sudoku difficulty levels describe how hard a puzzle is to solve by logic. On this site a puzzle’s level is the hardest technique it requires: easy needs only singles, medium adds pairs and line tricks, hard adds hidden pairs, triples and the X-wing, and expert adds the XY-wing and swordfish. Level is never set by clue count.',
    howHeading: 'How a puzzle gets its rating',
    how: [
      'A program builds a complete grid and removes digits one at a time, keeping a removal only if the puzzle still has exactly one solution.',
      'A second program then solves the puzzle the way a person would, always taking the simplest available technique. It records every technique it uses.',
      'The hardest technique on that list decides the level. A puzzle that needs only singles is easy. One that needs an X-wing is hard. One that needs a swordfish or an XY-wing is expert.',
      'Puzzles that the solver cannot finish with our ten techniques are rejected, so no puzzle ever needs guessing.',
    ],
    tableHeading: 'The four levels at a glance',
    table: {
      level: 'Level',
      techniques: 'Techniques required',
      givens: 'Digits given at the start',
      puzzles: 'Puzzles in the library',
    },
    perLevel: {
      easy: 'Naked singles and hidden singles',
      medium: 'Adds naked pairs, pointing pairs and box-line reduction',
      hard: 'Adds hidden pairs, naked triples and the X-wing',
      expert: 'Adds the XY-wing and swordfish',
    },
    givensRange: '{min} to {max}',
    whoHeading: 'Which level suits you',
    who: [
      'Easy: you are new to Sudoku, or you want a relaxing puzzle that needs no pencil marks.',
      'Medium: you know the rules and the two singles, and want to start using notes and eliminations.',
      'Hard: you are comfortable with pairs and want to meet hidden pairs, triples and X-wings.',
      'Expert: you enjoy long chains of logic and are happy to search for wings and fish.',
    ],
    notHeading: 'What does not set the level',
    not: [
      'The number of givens alone. Our easier puzzles do start with more digits on average, but a level comes from the techniques a puzzle needs, not from how full the grid looks.',
      'How long it takes to solve. Time depends on you as much as on the puzzle.',
      'Symmetry or appearance. A tidy-looking grid is not an easier one.',
    ],
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        question: 'How does Sudoku Toki decide if a puzzle is easy or hard?',
        answer:
          'A solver that behaves like a person solves each puzzle and records the hardest technique it needs. That technique decides the level, so a puzzle’s rating tells you what you will need to know, not how many numbers are printed.',
      },
      {
        question: 'Does a hard puzzle ever need guessing?',
        answer:
          'No. Puzzles the solver cannot finish with our ten named techniques are rejected during generation, and the check is repeated every time the site is built.',
      },
      {
        question: 'Why do you not rate by the number of clues?',
        answer:
          'Clue count is a weak predictor in general: puzzles with the same number of givens can differ widely in the techniques they need. Rating by technique is a more honest guide to what solving feels like.',
      },
      {
        question: 'Can I see which techniques a puzzle needs?',
        answer:
          'Yes. Each game page has a collapsed “Techniques this puzzle needs” list. It is collapsed by default because it is a spoiler.',
      },
    ],
    strategyLink: 'Learn the techniques behind each level',
  },

  about: {
    whoHeading: 'Who makes this site',
    who: [
      'Sudoku Toki is an independent project. It is not run by a publisher or an advertising network, and the guides, the puzzle generator and the site itself are built together in one project.',
      'The site has no accounts, and your games stay in your browser. It is free to use and paid for by Google AdSense ads, which never appear inside the game board or in the Kids section.',
    ],
    guaranteeHeading: 'The no-guessing guarantee',
    guarantee: [
      'Every puzzle can be finished using only the ten named techniques in our strategy guides, so none needs trial and error. A solver that applies those techniques is run on the whole library every time the site is built, and the build stops if even one puzzle fails.',
      'At the last count, that check covered {total} puzzles, and all {solved} were finished by logic alone.',
    ],
    contactHeading: 'Contact',
    contact: 'Questions, corrections and ideas are welcome. Please use our {link} page to reach us.',
    contactLinkText: 'contact',
    contactLabel: 'Contact',
  },

  extras: {
    kids: [
      {
        heading: 'Why Sudoku works for children',
        paragraphs: [
          'Sudoku for kids is a gentle introduction to logical thinking. The 4×4 board has only four digits and four small boxes, so a child can see the whole puzzle at once. The 6×6 board adds a little more to hold in mind and is a good next step.',
          'No reading or arithmetic is needed. Children just place each number so it never repeats in a row, column or box. When a number does not fit, the game explains why in plain words instead of marking it wrong.',
        ],
      },
      {
        heading: 'Tips for parents and teachers',
        paragraphs: [
          'Let your child start with the 4×4 board and find one cell where only a single number fits. Ask them to explain how they know, because saying the reason out loud is where the learning happens. There is no timer, so there is no pressure to be quick.',
          'When the 4×4 boards feel easy, move to 6×6. If your child enjoys it, the full 9×9 game starts with the easy level and the how to play guide.',
        ],
      },
    ],
    printable: [
      {
        heading: 'How the printable puzzles work',
        paragraphs: [
          'Printable sudoku sheets are made to be clear on paper: large digits, thick box lines and plenty of space for pencil marks. You can choose how many puzzles go on each page, from one big puzzle to six small ones, and print the solutions separately.',
          'Each level has a weekly pack of twelve puzzles that changes every week, and the page here makes a custom sheet of random puzzles whenever you like. Every puzzle has exactly one solution and needs no guessing, the same as the puzzles you play on screen.',
        ],
      },
      {
        heading: 'Printing tips',
        paragraphs: [
          'Use the browser’s print dialog and choose “Fit to page” or 100% scale. Turn off headers and footers for a clean sheet. Black and white printing works well, because the layout does not rely on colour.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: 'Is “sodoku” or “soduku” the same game?',
      answer:
        'Yes. Many people type “sodoku” or “soduku” when they mean Sudoku, and they find the same puzzle. It is the 9×9 number puzzle where every row, column and box holds the digits 1 to 9 once.',
    },
  },
};
