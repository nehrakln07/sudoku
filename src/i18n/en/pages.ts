export const pages = {
  home: {
    title: 'Sudoku Online – Play Free Sudoku Puzzles | Sudoku Toki',
    description:
      'Play sudoku online for free with a fresh puzzle every time. Notes, hints, a daily puzzle and four levels. No sign-up, and it works offline.',
    h1: 'Play Free Sudoku Online',
    lead: 'Play sudoku online for free: a medium puzzle is ready, so pick a cell, enter a digit and see how far logic takes you.',
    sections: [
      {
        heading: 'A calm place to play Sudoku',
        paragraphs: [
          'Sudoku Toki gives you a clean board, a fast start and nothing in the way. The puzzle above is a medium one, a good middle ground if you know the rules but still want to think. When you finish, press New puzzle for another. Thousands are waiting at every level.',
          'Every puzzle has exactly one solution and can be solved by logic alone, so you never need to guess. If you get stuck, the Hint button fills one correct cell and names the technique that finds it. That makes it a small lesson instead of a spoiler.',
        ],
      },
      {
        heading: 'Made for phones and keyboards',
        paragraphs: [
          'Tap a cell and use the number pad, which shows how many of each digit are still missing. On a computer, use the arrow keys to move, the number keys to enter digits and N to switch pencil marks on. Your game saves automatically, so you can close the tab and carry on later, even offline.',
        ],
      },
      {
        heading: 'Find your level',
        paragraphs: [
          'New to the game? Start with Easy and read the how to play guide. Looking for a challenge? Hard and Expert puzzles need patterns such as X-wing and XY-wing, all explained in the strategy guides. Prefer a shared challenge? Today’s daily puzzle is the same for everyone.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Sudoku Toki really free?',
        answer: 'Yes. There are no accounts, no paywalls and no limit on how many puzzles you can play.',
      },
      {
        question: 'Can I play without an internet connection?',
        answer:
          'Yes. Once the site has loaded you can install it like an app and keep playing puzzles you have already downloaded.',
      },
      {
        question: 'Are the puzzles always solvable by logic?',
        answer:
          'Yes. Each puzzle has one solution and is rated by the techniques it needs, not by how many clues it shows.',
      },
      {
        question: 'Where is my progress saved?',
        answer: 'Only in your browser, on your device. Nothing is sent to a server.',
      },
    ],
  },
  levels: {
    easy: {
      title: 'Easy Sudoku – Free Beginner Puzzles | Sudoku Toki',
      description:
        'Play easy Sudoku online for free. Beginner-friendly puzzles that only need basic singles, with notes, hints and automatic saving.',
      h1: 'Easy Sudoku',
      lead: 'Easy sudoku puzzles that only need the two basic techniques, naked and hidden singles. A great place to start.',
      sections: [
        {
          heading: 'What makes a puzzle easy?',
          paragraphs: [
            'An easy puzzle can be finished using naked singles and hidden singles alone. A naked single is a cell where only one digit still fits. A hidden single is a digit that has only one possible home in a row, column or box. If you can spot those two patterns, you can solve every puzzle on this page.',
            'We rate puzzles by the techniques they require, not by how many numbers are printed on the board. Easy puzzles also start with plenty of givens, so there is always a next move waiting for you.',
          ],
        },
        {
          heading: 'Tips for beginners',
          paragraphs: [
            'Scan one digit at a time. Look at where a 5 already sits and cross out the rest of its row, column and box. The gaps that remain often point to a single cell. If you want to see the logic spelled out, press Hint and read the technique name it shows.',
          ],
        },
      ],
      faq: [
        {
          question: 'Do easy puzzles ever need guessing?',
          answer: 'Never. Every easy puzzle can be completed with naked and hidden singles.',
        },
        {
          question: 'Should I use notes on easy puzzles?',
          answer: 'You do not have to, but notes make hidden singles easier to see. Turn them on with the Notes button or the N key.',
        },
        {
          question: 'How long does an easy puzzle take?',
          answer: 'Most players finish in five to fifteen minutes. The timer and your best time are saved on your device.',
        },
      ],
    },
    medium: {
      title: 'Medium Sudoku – Free Online Puzzles | Sudoku Toki',
      description:
        'Play medium Sudoku online for free. Puzzles that need naked pairs, pointing pairs and box-line reduction, with notes, hints and saved progress.',
      h1: 'Medium Sudoku',
      lead: 'Medium sudoku puzzles are a step up from the basics. Singles are no longer enough, so pencil marks start to pay off.',
      sections: [
        {
          heading: 'What to expect',
          paragraphs: [
            'Medium puzzles reach a point where singles run out. To keep going you need one of three techniques: naked pairs, pointing pairs or box-line reduction. Each one removes candidates from your notes until a single appears again.',
            'This is the level where pencil marks stop being optional. Fill in the candidates for a region, look for two cells that share the same two digits, and the board starts to open up.',
          ],
        },
        {
          heading: 'A good way to improve',
          paragraphs: [
            'If a medium puzzle stalls, check every box for a digit that is confined to one row or column. That is a pointing pair, and it clears that digit from the rest of the line. The strategy guides show each pattern with a diagram.',
            'Do not rush to place a digit just because it looks likely. At this level a quick guess is usually the start of a mistake, while a slow, careful elimination is almost always right.',
          ],
        },
      ],
      faq: [
        {
          question: 'Which techniques do medium puzzles use?',
          answer: 'Naked pairs, pointing pairs and box-line reduction, on top of the basic singles.',
        },
        {
          question: 'Why did my puzzle feel harder than the last medium one?',
          answer: 'Difficulty depends on which technique is required and how deep the chain goes, so there is some natural variation.',
        },
        {
          question: 'Can I get a hint without spoiling the puzzle?',
          answer: 'The Hint button fills one cell and names the technique, so you learn the pattern for next time.',
        },
      ],
    },
    hard: {
      title: 'Hard Sudoku – Challenging Free Puzzles | Sudoku Toki',
      description:
        'Play hard Sudoku online for free. Puzzles that require hidden pairs, naked triples and X-wing. Notes, undo, hints and automatic saving included.',
      h1: 'Hard Sudoku',
      lead: 'Hard sudoku puzzles for players who already know the basics. Expect hidden pairs, triples and X-wings.',
      sections: [
        {
          heading: 'The techniques you will need',
          paragraphs: [
            'Hard puzzles require at least one of three advanced patterns: hidden pairs, naked triples or the X-wing. They are not about guessing. They are about reading the candidates more carefully than the board first invites you to.',
            'An X-wing is the one that surprises most people. When a digit can go in only two columns in each of two rows, the digit must fill a rectangle of cells, and every other cell in those columns can drop it.',
          ],
        },
        {
          heading: 'Staying organised',
          paragraphs: [
            'Work with full notes and update them after every placement. Undo is there if a pattern turns out to be a misreading. When you are truly stuck, a hint costs you nothing but pride and shows which technique applies.',
            'Hard puzzles often reward patience over speed. Put the board down for a minute, come back, and look at a different digit than the one you were fixed on. Fresh eyes spot an X-wing far faster than tired ones.',
          ],
        },
      ],
      faq: [
        {
          question: 'Is a hard puzzle fair?',
          answer: 'Yes. Each one has a single solution that logic can reach. You never have to guess.',
        },
        {
          question: 'What is the difference between hard and expert?',
          answer: 'Hard stops at X-wing. Expert needs swordfish, XY-wing or something even deeper.',
        },
        {
          question: 'Where can I learn X-wing?',
          answer: 'The strategy section has a guide with a diagram for every technique used on this site, including X-wing.',
        },
      ],
    },
    expert: {
      title: 'Expert Sudoku – The Hardest Free Puzzles | Sudoku Toki',
      description:
        'Play expert Sudoku online for free. The toughest puzzles, built around swordfish, XY-wing and deeper logic. Hints, notes and saved progress.',
      h1: 'Expert Sudoku',
      lead: 'Expert sudoku puzzles are the toughest on the site: swordfish, XY-wing and logic that goes further still.',
      sections: [
        {
          heading: 'Built for patient solvers',
          paragraphs: [
            'Expert puzzles can demand swordfish, XY-wing or chains of reasoning beyond the techniques listed in our guides. Many have only a handful of clues beyond the minimum, and a single wrong note can mislead you for a long time.',
            'Plan to spend half an hour or more. That is normal, and the timer pauses whenever you need a break.',
          ],
        },
        {
          heading: 'When you reach a wall',
          paragraphs: [
            'Re-check your notes against the board before looking for anything exotic, because most stalls come from a missed elimination. If you are still stuck, press Hint. For the hardest positions it may say Advanced logic, which means no named technique from our list finds the next cell.',
            'Finishing an expert puzzle without a single hint is a real achievement, so do not be discouraged if you need one or two. Every hint shows a pattern you can look for next time.',
          ],
        },
      ],
      faq: [
        {
          question: 'Are expert puzzles guaranteed to have one solution?',
          answer: 'Yes. Every puzzle is verified to have exactly one solution before it is published.',
        },
        {
          question: 'What does Advanced logic mean in a hint?',
          answer: 'None of the ten techniques in our guides finds the next move, so the hint simply reveals a correct cell.',
        },
        {
          question: 'Can I pause an expert game?',
          answer: 'Yes. Pausing stops the clock and hides the board, and your game is saved if you leave.',
        },
      ],
    },
  },
  daily: {
    title: 'Daily Sudoku – Today’s Puzzle | Sudoku Toki',
    description:
      'Today’s free daily Sudoku, the same puzzle for every player. Keep your streak going and browse the archive of past daily puzzles.',
    h1: 'Daily Sudoku',
    lead: 'Today’s daily sudoku is one puzzle a day, the same for everyone. Win on the day to extend your streak.',
    sections: [
      {
        heading: 'How the daily puzzle works',
        paragraphs: [
          'A new puzzle appears at midnight UTC. Everyone in the world gets the same one, and the difficulty follows the weekday: gentle on Monday and Tuesday, harder towards the weekend, with Saturday reserved for an expert puzzle.',
          'Win it before the UTC day ends and your daily streak grows by one. Miss a day and the streak starts again, but your longest streak is always remembered in your statistics.',
        ],
      },
      {
        heading: 'Catch up on missed days',
        paragraphs: [
          'Every puzzle from the last ninety days is kept in the archive below the board. Archive puzzles never change, so you can compare times with friends and see who solved the same grid fastest. They do not count toward the streak.',
          'Your result can be copied with the Share button once you win, so you can send friends your time without any account. Nothing about your game is uploaded anywhere.',
        ],
      },
    ],
    faq: [
      {
        question: 'When does the daily puzzle change?',
        answer: 'At 00:00 UTC every day, the same moment for all players.',
      },
      {
        question: 'Does the archive affect my streak?',
        answer: 'No. Only the puzzle for the current UTC day extends your streak.',
      },
      {
        question: 'Why is my streak gone?',
        answer: 'Streaks reset when a whole day passes without a win. Your longest streak is still stored on your device.',
      },
    ],
  },
  archive: {
    title: 'Daily Sudoku for {date} | Sudoku Toki',
    description: 'Play the {difficulty} daily Sudoku from {date}. Free, with notes, hints and saved progress, and the same grid every player got that day.',
    h1: 'Daily Sudoku, {date}',
    lead: 'The {difficulty} puzzle from {weekday}. Archive puzzles never change.',
    previous: '← Previous day',
    next: 'Next day →',
    backToToday: 'Back to today’s puzzle',
    nearbyHeading: 'Nearby days',
    levelTechniques: {
      easy: 'it can be solved with naked and hidden singles alone',
      medium: 'it needs naked pairs, pointing pairs or box-line reduction',
      hard: 'it needs hidden pairs, naked triples or an X-wing',
      expert: 'it needs a swordfish, an XY-wing or logic that goes deeper',
    },
    levelTips: {
      easy: 'Scan one digit at a time and cross out its row, column and box. The cells that remain are your next moves.',
      medium: 'Fill in pencil marks for a whole box, then look for two cells holding the same two candidates.',
      hard: 'Keep full notes and update them after every placement. Patterns like X-wing only show up in clean candidates.',
      expert: 'Check your notes against the board before hunting for anything exotic, since most stalls come from a missed elimination.',
    },
    sections: [
      {
        heading: 'About this puzzle',
        paragraphs: [
          'This is the {difficulty} daily puzzle for {weekday}, {date}. Every player saw the same grid that day, and it never changes, so the archive is a fair place to compare your time with friends.',
          'It starts with {clues} given digits and has exactly one solution. Difficulty comes from the techniques a puzzle needs, not from its clue count: {technique}.',
        ],
      },
      {
        heading: 'How the daily archive works',
        paragraphs: [
          'The last {days} daily puzzles are kept here. Finishing one is saved in your statistics for its difficulty, but it does not extend your daily streak. Only the puzzle for the current UTC day does that.',
          'Use the previous and next links to move through the days, or go back to today’s puzzle to keep your streak alive.',
        ],
      },
      {
        heading: 'A tip for this level',
        paragraphs: ['{tip} If you are stuck, the Hint button fills one correct cell and names the technique behind it.'],
      },
    ],
    faq: [
      {
        question: 'Is this the same puzzle everyone got on {date}?',
        answer: 'Yes. Daily puzzles are chosen from the date alone, so every player received exactly this grid.',
      },
      {
        question: 'Does finishing it count toward my streak?',
        answer: 'No. Only the puzzle for the current UTC day extends your streak, but your time still counts in your statistics.',
      },
      {
        question: 'How hard is this one?',
        answer: 'It is rated {difficulty}, which means {technique}.',
      },
    ],
  },
  solver: {
    title: 'Sudoku Solver – Step-by-Step Solutions | Sudoku Toki',
    description:
      'Enter any Sudoku puzzle and get the solution with step-by-step explanations of every technique used. Free, instant and private.',
    h1: 'Sudoku Solver',
    lead: 'Type in any puzzle and see how it is solved, one technique at a time.',
    intro: [
      'Fill in the digits you know, then press Solve. The solver first proves that your puzzle has exactly one solution, and then walks through it the way a person would, naming each technique it uses.',
      'If the puzzle needs logic beyond our ten techniques, the remaining cells are completed by a search and clearly labelled as such.',
    ],
    labels: {
      gridLabel: 'Puzzle entry grid',
      cellLabel: 'Row {row}, column {col}',
      solve: 'Solve',
      clear: 'Clear',
      example: 'Load example',
      importLabel: 'Paste a puzzle as 81 characters',
      importButton: 'Import',
      importError: 'Please paste exactly 81 characters using 1–9 for digits and 0 or a dot for blanks.',
      invalid: 'Some digits break the rules: the same digit appears twice in a row, column or box.',
      noSolution: 'This puzzle has no solution. Check the digits you entered.',
      multiple: 'This puzzle has more than one solution. One of them is shown below.',
      solved: 'Solved. Here is the solution and the steps.',
      solutionHeading: 'Solution',
      stepsHeading: 'Steps',
      searchStep: '{count, plural, one {The remaining cell was} other {The remaining # cells were}} filled by search because no listed technique applies.',
      stepPlace: '{technique}: row {row}, column {col} is {digit}.',
      stepEliminate: '{technique}: remove {digits} from {cells}.',
      stepCount: '{count, plural, one {# step} other {# steps}}',
      showAll: 'Show all steps',
      showFewer: 'Show fewer steps',
      given: 'Given',
      found: 'Solved',
      cellsList: 'r{row}c{col}',
    },
  },
  printable: {
    title: 'Printable Sudoku – Free Puzzles to Print | Sudoku Toki',
    description:
      'Print free Sudoku puzzles at any difficulty. Choose a level and how many puzzles per page, with solutions on a separate page.',
    h1: 'Printable Sudoku',
    lead: 'Printable sudoku sheets in four levels: pick a level, choose how many puzzles you want and print a clean page.',
    intro: [
      'Each sheet is laid out for standard A4 and US Letter paper with large, high-contrast grids. Turn on the solutions option to print an answer page after the puzzles.',
    ],
    labels: {
      difficulty: 'Difficulty',
      count: 'Number of puzzles',
      solutions: 'Include solutions page',
      generate: 'Create sheet',
      print: 'Print',
      loading: 'Loading puzzles…',
      error: 'Could not load puzzles. Check your connection and try again.',
      puzzleTitle: 'Puzzle {number}',
      solutionsTitle: 'Solutions',
      sheetHeading: '{site} · {difficulty}',
      gridLabel: 'Sudoku puzzle {number}',
    },
  },
  about: {
    title: 'About Sudoku Toki | Sudoku Toki',
    description: 'Why Sudoku Toki exists, how its puzzles are made and rated, and what it does and does not do with your data.',
    h1: 'About Sudoku Toki',
    sections: [
      {
        heading: 'What this site is',
        paragraphs: [
          'Sudoku Toki is a fast, free Sudoku site. It has no accounts, no pop-ups and no waiting for a puzzle to load. Everything runs in your browser, and the pages are plain static files.',
        ],
      },
      {
        heading: 'How the puzzles are made',
        paragraphs: [
          'Every puzzle was generated in advance by a program that removes digits from a complete grid one at a time and keeps a removal only when the puzzle still has exactly one solution. Each puzzle is then rated by a second program that solves it the way a person would and records the hardest technique it needed.',
          'That is why a puzzle’s difficulty tells you what you will have to know, not just how many numbers you start with. The library holds two thousand puzzles for each of the four levels.',
        ],
      },
      {
        heading: 'Languages and accessibility',
        paragraphs: [
          'The site is offered in a growing list of languages, each written for native readers rather than translated word for word. The board can be played entirely from the keyboard, and every cell announces its row, column and value to screen readers.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy | Sudoku Toki',
    description: 'How Sudoku Toki handles data: what stays on your device, how Google AdSense ads and cookies work, and your choices.',
    h1: 'Privacy Policy',
    updated: 'Last updated: 1 December 2026',
    sections: [
      {
        heading: 'The short version',
        paragraphs: [
          'Sudoku Toki has no accounts and never asks for personal information, and your games stay in your browser. To keep the site free we show ads from Google AdSense and use Google Tag Manager for anonymous usage measurement. These Google services may use cookies and similar technologies, as explained below.',
        ],
      },
      {
        heading: 'What is stored on your device',
        paragraphs: [
          'To save your game and statistics, the site uses your browser’s local storage. This includes your current puzzle, notes, timer, best times, win counts, daily streak and your theme choice. This data never leaves your device, and you can erase it at any time by clearing the site data in your browser.',
          'If your browser blocks local storage, the game still works, but progress is lost when you close the page.',
        ],
      },
      {
        heading: 'Offline use',
        paragraphs: [
          'The site can be installed as an app. For that, your browser keeps a copy of the pages and the puzzle files you have opened in its cache so they work without a connection.',
        ],
      },
      {
        heading: 'Hosting',
        paragraphs: [
          'The site is hosted on Vercel. Like any web host, Vercel processes technical request data such as IP addresses to deliver and protect the site. This is governed by Vercel’s own privacy policy, and we do not use that information.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Page not found | Sudoku Toki',
    description: 'The page you were looking for does not exist.',
    h1: 'Page not found',
    text: 'We could not find that page. It may have moved, or the address may have a typo.',
    link: 'Play Sudoku instead',
  },
  strategyIndex: {
    title: 'Sudoku Strategy Guides – All Techniques | Sudoku Toki',
    description:
      'Learn every Sudoku technique from naked singles to swordfish. Step-by-step guides with diagrams, ordered from easy to expert.',
    h1: 'Sudoku Strategy Guides',
    lead: 'Ten techniques, from the first one every player learns to the patterns experts rely on. Each guide has a diagram and a worked example.',
    levelHeadings: {
      easy: 'Easy techniques',
      medium: 'Medium techniques',
      hard: 'Hard techniques',
      expert: 'Expert techniques',
    },
  },
};
