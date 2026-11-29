/**
 * Long-form guides, one per technique. Every fact here is about how the technique works;
 * every number on the page (how often our puzzles need it, the worked example) is computed
 * at build time from the puzzle library and never written by hand.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Naked Single Sudoku Technique: How to Spot It',
    description: 'What a naked single is in Sudoku, how to find one in seconds, a worked example with cell references, and the mistakes to avoid.',
    h1: 'Naked Single in Sudoku',
    definition:
      'A naked single is an empty Sudoku cell that has exactly one candidate left, because every other digit already appears in its row, column or box. That last digit must go in the cell. It is the most basic Sudoku technique, and it is the one players use most often to fill in a grid.',
    whenToUse: [
      'The grid is nearly full around a cell, with a row, a column and a box that each hold several digits.',
      'You have just placed a digit and want to check which neighbours it affected.',
      'You are using notes and one cell is down to a single pencil mark.',
      'You are stuck on a harder pattern and have not recently re-scanned for the basics.',
    ],
    spot: [
      'Pick an empty cell, preferably one where its row, column and box are already crowded.',
      'List the digits already in that cell’s row, then add the ones in its column and its box.',
      'Cross those digits out of 1 to 9.',
      'If exactly one digit is left, write it in. If two or more remain, move on to another cell.',
      'After writing the digit, look at the 20 cells that share a row, column or box with it. Each of them may now have lost a candidate and become a naked single.',
    ],
    why: [
      'Sudoku asks for each digit exactly once in every row, column and box. A cell sees 20 other cells: eight in its row, eight in its column and four more in its box that are not already in the row or column. Any digit that appears among those 20 is ruled out for the cell.',
      'When eight different digits are ruled out, the ninth is the only legal value. There is nothing to compare or guess between: the cell is forced by what is already on the board.',
      'Naked singles need no preparation: you can apply them with nothing but the board in front of you. In our difficulty ladder they sit at the very bottom, because an easy puzzle never needs anything harder than a naked or hidden single.',
      'Once you can spot naked singles quickly, the next skill is noticing when none are left. That is the moment to turn on notes and look for hidden singles, and after that for eliminations such as pairs.',
    ],
    facts: { cells: '1 cell', effect: 'Places one digit' },
    compare:
      'A naked single looks at one cell and asks which digits it can still hold. A hidden single looks at one unit and asks which cell can still hold a digit. The two views find the same kind of forced move from opposite directions, which is why strong players alternate between them.',
    mistakes: [
      'Missing a digit in the box. People scan the row and column carefully and forget that the box rules out digits too.',
      'Counting a digit that is only a pencil mark. Only placed digits rule other digits out, never notes.',
      'Writing in a digit without re-checking after a long scan. If the board has an earlier mistake, a “naked single” can be wrong.',
      'Stopping after one placement. Each new digit can create the next naked single in a neighbouring cell.',
    ],
    tips: [
      'Start with the cells in the fullest box. The more digits a box already holds, the fewer candidates each of its empty cells can have.',
      'Look digit by digit as well as cell by cell. Asking where a 7 can still go in a box is the hidden-single view, and it finds moves the cell view misses.',
      'After placing a digit, re-check its 20 peers straight away instead of restarting the scan from the top. Naked singles often arrive in chains.',
    ],
    faq: [
      {
        question: 'What is the difference between a naked single and a hidden single?',
        answer:
          'A naked single is a cell with only one candidate left. A hidden single is a digit that has only one possible cell in a row, column or box, even if that cell still has other candidates. Both place a digit, but you find them by looking at different things: a cell for a naked single, a unit for a hidden single.',
      },
      {
        question: 'Do I need pencil marks to find naked singles?',
        answer:
          'No. You can find them by scanning a cell’s row, column and box in your head. Pencil marks make it easier, because a cell with one remaining mark is a naked single at a glance, and the auto-notes option in the game fills them in for you.',
      },
      {
        question: 'Can a whole puzzle be solved with naked singles alone?',
        answer:
          'Some very easy puzzles can. Most puzzles also need hidden singles, and harder ones need elimination techniques such as pairs. Our easy puzzles are built so that singles are always enough.',
      },
      {
        question: 'Why does the solver try naked singles first?',
        answer:
          'They are the simplest move and they never need notes. A solver that always takes the simplest available step rates a puzzle by the hardest technique it truly needs, and that is how we assign difficulty levels.',
      },
    ],
  },
  'hidden-single': {
    title: 'Hidden Single Sudoku Technique Explained',
    description: 'How to find a hidden single in Sudoku: the one cell where a digit can still go in a row, column or box, with a worked example.',
    h1: 'Hidden Single in Sudoku',
    definition:
      'A hidden single is a digit that can go in only one cell of a row, column or box, even though that cell may still have several candidates. Because the digit has to appear somewhere in the unit, it must go in that cell. Hidden singles unlock most easy and many medium Sudoku puzzles.',
    whenToUse: [
      'A box, row or column is missing a digit and several copies of that digit already sit elsewhere on the board.',
      'A naked-single scan has stopped finding moves.',
      'You have notes on and a digit appears in only one cell’s notes inside a unit.',
      'You want a fast scan: pick one digit and check all nine boxes for it.',
    ],
    spot: [
      'Choose a digit, for example 5, and a box that does not contain it yet.',
      'Find every 5 elsewhere on the board that shares a row or column with the box. Cross out those rows and columns inside the box.',
      'Cross out any cell in the box that is already filled.',
      'If exactly one empty cell is left, the 5 goes there. If there are two or more, try another box or digit.',
      'Repeat the same scan for rows and columns, which catches hidden singles that boxes miss.',
    ],
    why: [
      'Every unit must contain each digit exactly once. If a digit has been blocked from every cell of a unit except one, there is only one way left to give the unit its copy of that digit.',
      'The cell can still look crowded with other candidates, which is why the single is “hidden”. Those other candidates are irrelevant: once the digit is forced there, the cell is that digit.',
      'Hidden singles are the main reason easy puzzles feel straightforward. Some easy puzzles in this library cannot be finished with naked singles alone, but naked and hidden singles together finish every one of them.',
      'The technique also scales. In notes-based solving, a hidden single shows up as a digit that appears in exactly one cell’s notes inside a unit, and you can hunt for it systematically with no guesswork.',
    ],
    facts: { cells: '1 cell in a row, column or box', effect: 'Places one digit' },
    compare:
      'A naked single starts from a cell and finds that only one digit fits. A hidden single starts from a unit and finds that only one cell fits a digit. A cell can be a hidden single while holding five candidates, which a naked-single scan would never flag.',
    mistakes: [
      'Only scanning boxes. Rows and columns hide singles that the box view cannot see.',
      'Forgetting that a placed digit blocks its whole row and column in the box, not just its own cell.',
      'Treating the scan as finished after one digit. Different digits hide in different units, so check all nine.',
      'Mixing up pencil marks. A hidden single needs the digit absent from every other cell’s candidates in the unit, not just absent from your notes.',
    ],
    tips: [
      'Scan boxes first. A box that already has three or four copies of a digit around it usually has only one gap left for that digit.',
      'Take one digit at a time and sweep all nine boxes before moving to the next digit. Digits that are already common on the board are the most productive.',
      'If a row or column has only one empty cell left for a digit, that is a hidden single too. Check lines when the box scan runs dry.',
    ],
    faq: [
      {
        question: 'Why is it called a hidden single?',
        answer:
          'The winning cell still has several candidates, so the correct digit is hidden among them. You only see it by checking the unit as a whole and noticing that no other cell can take that digit.',
      },
      {
        question: 'Which is easier to find, a naked single or a hidden single?',
        answer:
          'Most players find naked singles first because they involve one cell. Hidden singles take a little more scanning but are just as reliable. Experienced solvers look for hidden singles in boxes first, since a box with three or four blocked rows and columns often has one gap left.',
      },
      {
        question: 'Do hidden singles appear in hard puzzles?',
        answer:
          'Yes. Every difficulty level uses them, because they are the cheapest way to make progress once the grid has started to fill. In our library, the share that need them is listed in the table on this page, level by level.',
      },
      {
        question: 'Can a hidden single be wrong?',
        answer:
          'Not if the board is correct. The technique only restates a rule of Sudoku. If a hidden single contradicts something else, an earlier digit was entered wrongly, and the contradiction is a sign to look back.',
      },
    ],
  },
  'naked-pair': {
    title: 'Naked Pair Sudoku Technique: Step-by-Step Guide',
    description: 'Learn the naked pair in Sudoku: two cells sharing the same two candidates. See how to spot one, a worked example and common mistakes.',
    h1: 'Naked Pair in Sudoku',
    definition:
      'A naked pair is two cells in the same row, column or box that contain exactly the same two candidates and nothing else. Those two digits must fill those two cells, so they can be removed from every other cell in that unit. Naked pairs are the first elimination technique most players learn.',
    whenToUse: [
      'Singles have stopped working and you have filled in pencil marks for the whole grid.',
      'A row, column or box has several empty cells and most of them hold only two or three candidates.',
      'Two cells in a unit show the same two digits and nothing else.',
      'A unit with only a few empty cells left, where pairs are easiest to see.',
    ],
    spot: [
      'Fill in every candidate for the empty cells, or turn on auto-notes.',
      'Pick one row, column or box and look for cells that hold exactly two candidates.',
      'Find two of those cells in the same unit that hold the same two digits, for example 3 and 8.',
      'Remove those two digits from the notes of every other cell in the unit.',
      'Check whether any cell has been reduced to a single candidate, and look at the neighbouring units for a new pair.',
    ],
    why: [
      'Two cells that can only hold the digits 3 and 8 will use up both of those digits between them. One cell will be a 3 and the other an 8, although you do not yet know which way round.',
      'The unit needs one 3 and one 8, and the pair has already claimed them. No other cell in the unit can be a 3 or an 8, so those candidates can safely be erased.',
      'The naked pair is the first technique that removes candidates instead of placing a digit. That change of mindset matters: from here on, progress usually means making notes smaller until a single appears.',
      'It also introduces the idea behind every subset technique. If n cells in a unit can only hold n digits between them, those digits belong to those cells. The naked triple and the hidden subsets are the same idea at a different size.',
    ],
    facts: { cells: '2 cells in one row, column or box', effect: 'Removes 2 digits from the rest of the unit' },
    compare:
      'A naked pair is visible in the notes: two cells show the same two digits and nothing else. A hidden pair is the mirror image, where two digits appear in only two cells but those cells also carry other candidates. The naked pair removes digits from other cells; the hidden pair removes digits from the pair’s own cells.',
    mistakes: [
      'Calling two cells a pair when they share only one digit. Both cells must hold exactly the same two candidates.',
      'Including a cell with three candidates. A pair cell holds two and no more, otherwise it is part of a different pattern.',
      'Removing the digits from the pair’s own cells. The elimination is for the other cells of the unit only.',
      'Applying the pair across two units that merely look aligned. The cells must share a row, a column or a box.',
    ],
    tips: [
      'Search units with the fewest empty cells first. Pairs are easiest to see when only four or five cells remain.',
      'Look for two-candidate cells before anything else, and compare each one against the other two-candidate cells in its row, column and box.',
      'After every pair, check the cells you edited. A naked pair often leaves a single behind in the same unit.',
    ],
    faq: [
      {
        question: 'What is a naked pair in Sudoku?',
        answer:
          'It is two cells in one row, column or box whose only candidates are the same two digits. Together they must use up both digits, so you can delete those digits from the other cells in the unit.',
      },
      {
        question: 'Can a naked pair sit in a box and a row at the same time?',
        answer:
          'Yes. If both cells lie in the same box and the same row, the pair works in both units, and you can remove the two digits from the rest of the row and the rest of the box.',
      },
      {
        question: 'What is the difference between a naked pair and a pointing pair?',
        answer:
          'A naked pair is two cells with identical candidates in one unit. A pointing pair is a single digit confined to a line inside a box. The names are similar but the logic is different: one is about two digits in two cells, the other about one digit on a line.',
      },
      {
        question: 'Do I need notes to use naked pairs?',
        answer:
          'In practice yes. Pairs are hard to see without candidates written down. Turn on notes or auto-notes before you start searching for them.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Pointing Pair Sudoku Technique Explained',
    description: 'Pointing pairs and triples in Sudoku: when a digit in a box is confined to one line, remove it from the rest of that line. Worked example.',
    h1: 'Pointing Pair in Sudoku',
    definition:
      'A pointing pair is a digit whose only candidates inside a box lie on one row or one column. Since the box must contain that digit on that line, the digit can be removed from the rest of the line outside the box. With three cells in line, the same pattern is called a pointing triple.',
    whenToUse: [
      'Singles have run out and you have notes on the board.',
      'A box has a digit whose candidates all sit in one row or one column of that box.',
      'A row or column crossing a box holds the same digit as a candidate in many cells, and you suspect the box is responsible.',
      'You want an elimination that does not need any pair of identical cells.',
    ],
    spot: [
      'Pick a box and a digit that is not yet placed in it.',
      'Mark every cell in the box where that digit is still a candidate.',
      'Check whether all of those cells are on the same row or the same column.',
      'If they are, look along that line outside the box and remove the digit from all other cells.',
      'Scan the cells you changed for new singles, and repeat with the other digits in the box.',
    ],
    why: [
      'The box has to hold the digit somewhere, and every legal place is on one line. So whichever cell ends up with the digit, it is on that line.',
      'The line also needs exactly one copy of the digit, and the box is going to supply it. Any other cell of the same line outside the box would give the line a second copy, so the digit is impossible there.',
      'Pointing pairs and box-line reduction are called intersection techniques because they work where a box and a line cross. They need no pairs of identical cells, only a digit that is squeezed into an overlap.',
      'Many medium puzzles stall at exactly this point: the notes are full, singles are gone and no pair exists, but one digit sits on a single line inside a box. Spotting that is often the move that unlocks the rest of the puzzle.',
    ],
    facts: { cells: '2–3 cells in one box, on one line', effect: 'Removes 1 digit from the rest of that line' },
    compare:
      'Pointing pairs and box-line reduction are two directions of the same idea. In a pointing pair, the box confines a digit to a line and the elimination happens along the line outside the box. In box-line reduction, the line confines a digit to a box and the elimination happens in the box outside the line.',
    mistakes: [
      'Removing the digit inside the box. The elimination happens on the line outside the box, because the digit still belongs somewhere in the box.',
      'Treating the pattern as valid when the candidates are on two different lines. All the cells in the box must share the line.',
      'Overlooking a third cell. If a third cell in the box also holds the digit, it has to lie on the same line or the pattern does not exist.',
      'Using it with a digit that is already placed in the box. A placed digit leaves no candidates to reason about.',
    ],
    tips: [
      'Work box by box, one digit at a time. For each digit, mark its remaining cells in the box and see whether they line up.',
      'A box with only two or three cells left for a digit is the best place to look.',
      'When a row or column is crowded with one digit’s notes, check which box it crosses. The cause is often a pointing pair in that box.',
    ],
    faq: [
      {
        question: 'Why is it called a pointing pair?',
        answer:
          'The two candidate cells in the box “point” along their shared row or column. The line they point along is where the elimination happens, outside the box.',
      },
      {
        question: 'Is a pointing triple different from a pointing pair?',
        answer:
          'Only in the number of cells. If three cells in the box share a line, the logic is exactly the same. We treat both as one technique and call it a pointing pair.',
      },
      {
        question: 'How do pointing pairs relate to box-line reduction?',
        answer:
          'They are mirror images. A pointing pair starts in a box and eliminates along a line. Box-line reduction starts on a line and eliminates inside a box. Together they are often called intersection removal or locked candidates.',
      },
      {
        question: 'Do I need notes to find a pointing pair?',
        answer:
          'Notes help a lot. Without them you would have to hold every candidate of one digit in your head across the box. With notes, you can see the digit sitting on one line.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Box-Line Reduction Sudoku Technique Explained',
    description: 'Box-line reduction in Sudoku: when a digit in a row or column is confined to one box, remove it from the rest of the box. Worked example.',
    h1: 'Box-Line Reduction in Sudoku',
    definition:
      'Box-line reduction applies when a digit’s only candidates in a row or column all lie inside one box. The line must put its copy of the digit in that box, so the digit can be removed from the other cells of the box. It is the mirror image of a pointing pair.',
    whenToUse: [
      'You have notes on the board and singles and pointing pairs have stopped producing moves.',
      'A box has many candidates for one digit and you suspect a row or column is claiming that digit.',
      'A row or column has only two or three cells left for a digit, all inside one box.',
      'You want to clean up a crowded box without finding a pair of matching cells.',
    ],
    spot: [
      'Pick a row or column and a digit that is not yet placed on it.',
      'Mark the cells of that line where the digit is still a candidate.',
      'Check whether all of those cells lie inside the same box.',
      'If they do, remove the digit from every cell of that box that is not on the line.',
      'Look at the cells you changed for new singles, then repeat with the other digits and lines.',
    ],
    why: [
      'The line needs one copy of the digit, and every cell where it could go lies inside a single box. So the line’s copy of the digit will be inside that box.',
      'A box holds each digit exactly once. If the line’s copy is already in the box, no other cell of the box can also hold the digit. Those candidates in the rest of the box can be crossed out.',
      'Box-line reduction is the technique that most players learn second of the pair, because it looks at the board from the line’s point of view. It is just as common as the pointing pair, and the two together clear many stuck medium puzzles.',
      'A good habit is to treat the two as one search. For each digit, check whether it is confined to a line inside a box or to a box inside a line, and apply whichever you find.',
    ],
    facts: { cells: '2–3 cells in one row or column, inside one box', effect: 'Removes 1 digit from the rest of the box' },
    compare:
      'Both techniques are about a digit confined to an overlap between a box and a line. Box-line reduction starts from the line and clears the box. A pointing pair starts from the box and clears the line. If you know one, you can spot the other by switching which unit you examine first.',
    mistakes: [
      'Clearing the line instead of the box. The elimination is in the box, in the cells that are not on the line.',
      'Missing that all the line’s candidates must be in one box. If they spill into two boxes, nothing follows.',
      'Reading the pattern from the wrong digit. Each digit is checked on its own, one at a time.',
      'Skipping the pattern because the cells are not adjacent. Box-line reduction works whether the cells touch or not.',
    ],
    tips: [
      'Pick a row or column and a digit, and ask how many cells of the line can still hold it. Two or three cells is the sweet spot.',
      'If those cells all sit in one box, the pattern is there. Note which cells of the box are not on the line.',
      'Scan the lines that cross a box with a lot of notes. A crowded box often has a line reducing it.',
    ],
    faq: [
      {
        question: 'What is box-line reduction in Sudoku?',
        answer:
          'It is a technique where a digit’s candidates in a row or column are all in one box. The box is then the only place the line can put the digit, so the digit is removed from the rest of the box.',
      },
      {
        question: 'Is box-line reduction the same as a pointing pair?',
        answer:
          'No, but they are closely related. A pointing pair removes a digit from a line outside a box. Box-line reduction removes a digit from a box outside a line. Some guides call both “locked candidates”.',
      },
      {
        question: 'How do I remember which way round it goes?',
        answer:
          'Ask which unit has the digit confined. If a box confines it to a line, clear the rest of the line. If a line confines it to a box, clear the rest of the box.',
      },
      {
        question: 'Why does this technique appear in medium puzzles?',
        answer:
          'It needs notes and some scanning, but only one digit at a time and no matched pairs. That puts it a step above singles and a step below pairs of cells with identical candidates, which is where we place it in our difficulty ladder.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Hidden Pair Sudoku Technique: How It Works',
    description: 'How to find a hidden pair in Sudoku: two digits that fit in only two cells of a unit. Includes a worked example and common errors.',
    h1: 'Hidden Pair in Sudoku',
    definition:
      'A hidden pair is two digits that can go in only the same two cells of a row, column or box. Those two cells must hold those two digits, so every other candidate in them can be removed. It is called hidden because the pair is buried among other candidates in the two cells.',
    whenToUse: [
      'You have notes on the board and no singles, pointing pairs or naked pairs are left.',
      'Two digits appear in the notes of only two cells in a unit, while those cells also list other digits.',
      'A unit has a handful of empty cells and a couple of digits that seem to keep appearing in the same places.',
      'You suspect a naked pair is there but cannot find identical cells.',
    ],
    spot: [
      'Choose a row, column or box with several empty cells and fill in all candidates.',
      'For each digit missing from the unit, count the cells in the unit that still list it as a candidate.',
      'Look for two digits that each appear in exactly two cells, and those are the same two cells.',
      'In those two cells, delete every candidate except the two digits of the pair.',
      'Check for new singles or pairs in the cells that now have fewer candidates.',
    ],
    why: [
      'The unit needs one copy of each of the two digits, and each digit has only the same two cells to go in. One cell will take one of the digits and the other cell will take the other.',
      'Both cells are therefore spoken for. Whatever else they list can never be placed there, so those extra candidates can be removed.',
      'Hidden pairs mirror naked pairs, and in a unit with few empty cells the two views are complementary. If the unit has six empty cells, a hidden pair among them corresponds to a naked quad among the other four, which is why the hidden form is often easier to see in a busy unit.',
      'Our hard puzzles are the first to need this technique, because it needs full notes and a deliberate count. Practising it on the drill positions is the fastest way to learn what a hidden pair looks like in real notes.',
    ],
    facts: { cells: '2 cells in one row, column or box', effect: 'Removes the other candidates from those 2 cells' },
    compare:
      'A naked pair removes its two digits from the other cells of the unit. A hidden pair does the opposite and removes everything except the pair from its own two cells. A naked pair is easy to see once notes are in; a hidden pair needs you to count how many cells show each digit.',
    mistakes: [
      'Confusing a hidden pair with a naked pair. Check which cells carry extra candidates before deciding where to remove digits.',
      'Accepting two digits that share only one cell. Both digits must be confined to the same two cells.',
      'Removing the pair’s digits from the rest of the unit. The elimination takes place inside the two pair cells.',
      'Counting cells from out-of-date notes. A single stale candidate can break the pattern or invent a fake one.',
    ],
    tips: [
      'Count, do not scan. For each digit missing from a unit, count the cells that still list it, and look for digits that appear in exactly two cells.',
      'Two such digits that share the same two cells make the pair. Write them down before you start deleting.',
      'Turn the problem around if you get stuck: a naked pair in the other cells of the unit often means a hidden pair in the pair’s own cells.',
    ],
    faq: [
      {
        question: 'How is a hidden pair different from a naked pair?',
        answer:
          'In a naked pair the two cells show only two candidates, and you remove those digits elsewhere. In a hidden pair the two cells show extra candidates too, and you remove the extras. Hidden pairs are the reverse view of the same logic.',
      },
      {
        question: 'Is there a hidden single, pair and triple?',
        answer:
          'Yes. Hidden subsets exist for sizes one, two, three and four. A hidden single is the size-one case, and a hidden pair needs two digits confined to two cells. Our guides cover the hidden single and the hidden pair, and the naked single, pair and triple.',
      },
      {
        question: 'Why is a hidden pair harder than a naked pair?',
        answer:
          'The cells of a naked pair look identical at a glance. The cells of a hidden pair carry other digits, so you have to count where each digit can go. That extra counting is why we rate it one step higher.',
      },
      {
        question: 'Can a hidden pair appear in a box, a row and a column?',
        answer:
          'It lives in whichever unit holds both cells. If the two cells share a row and a box, the pattern holds in both units, and either view will find it.',
      },
    ],
  },
  'naked-triple': {
    title: 'Naked Triple Sudoku Technique Explained',
    description: 'What a naked triple is in Sudoku: three cells that share three candidates. Learn how to spot one, with a worked example.',
    h1: 'Naked Triple in Sudoku',
    definition:
      'A naked triple is three cells in the same row, column or box whose candidates between them are only three digits. Those three digits must fill those three cells, so they can be removed from every other cell in the unit. The cells need not each hold all three digits.',
    whenToUse: [
      'You have full notes on the board and pairs have stopped working.',
      'A unit contains several cells with two or three candidates each, drawn from a small set of digits.',
      'Three cells in a unit together mention only three different digits across all their notes.',
      'You need an elimination in a crowded unit with few empty cells.',
    ],
    spot: [
      'Pick a unit that has at least five empty cells and fill in all candidates.',
      'List the cells that have two or three candidates.',
      'Look for three such cells whose combined candidates make only three different digits, for example 1/4, 4/7 and 1/4/7.',
      'Remove those three digits from every other cell of the unit.',
      'Check the changed cells for singles or other patterns.',
    ],
    why: [
      'Three cells that between them can hold only three digits will use all three. There is no spare digit for them to take, so each digit lands in one of the three cells.',
      'The unit needs one copy of each of those digits, and the triple has claimed all three. Other cells of the unit cannot hold any of them.',
      'The naked triple is the point where pencil-mark patterns stop being obvious. You can no longer look for two identical cells; you have to compare several cells and see that their notes come from a small shared pool.',
      'It is also the least common of the subset techniques in our library. Most puzzles that need elimination use pairs and intersections, and the triple appears only when a puzzle is built to need it.',
    ],
    facts: { cells: '3 cells in one row, column or box', effect: 'Removes 3 digits from the rest of the unit' },
    compare:
      'A naked triple is the three-cell version of a naked pair. It is harder because the cells do not have to match: 1/4, 4/7 and 1/4/7 form a triple even though no two cells are identical. That looser shape is what makes triples easy to miss.',
    mistakes: [
      'Requiring every cell to hold all three digits. A valid triple only needs the combined candidates to be three digits.',
      'Accepting four digits across the three cells. The union must be exactly three digits.',
      'Forgetting cells of the unit that are outside the triple. The elimination applies to all of them.',
      'Searching in a unit that is almost empty. Triples are practical when several cells already have few candidates.',
    ],
    tips: [
      'Look for cells with two or three candidates and group those that draw from the same three digits.',
      'Write the three digits on paper if you need to. A triple is easy to lose track of in your head.',
      'Check units with five or more empty cells. A unit with four empty cells would hide a pair or a single instead.',
    ],
    faq: [
      {
        question: 'Does every cell in a naked triple need three candidates?',
        answer:
          'No. A cell may have two or three candidates as long as all three cells together use only three different digits. For example, cells holding 2/5, 5/9 and 2/9 form a valid triple.',
      },
      {
        question: 'How common are naked triples?',
        answer:
          'In our library they are rare compared with pairs and singles. The exact share of puzzles that use one is shown in the table on this page.',
      },
      {
        question: 'What is the difference between a naked triple and a hidden triple?',
        answer:
          'A naked triple is visible in the candidates of three cells. A hidden triple is three digits confined to three cells that also hold other candidates. We cover the naked version; the hidden pair is the two-cell hidden version.',
      },
      {
        question: 'Can I find a naked triple without notes?',
        answer:
          'Realistically no. The pattern needs the candidates of several cells at once, so write them down or use auto-notes.',
      },
    ],
  },
  'x-wing': {
    title: 'X-Wing Sudoku Technique: Rules and Example',
    description: 'How the X-wing works in Sudoku: a rectangle of one digit across two rows and two columns. Worked example, comparison with swordfish and FAQ.',
    h1: 'X-Wing in Sudoku',
    definition:
      'An X-wing is a pattern on one digit across four cells that form a rectangle. If the digit has only two possible cells in each of two rows, and they share the same two columns, the digit must occupy opposite corners. The digit can then be removed from the rest of both columns.',
    whenToUse: [
      'You have notes on and the easier techniques have stopped finding moves.',
      'One digit appears in only two cells in each of two rows, or in two columns.',
      'The two cells in one row line up in the same columns as the two cells in another row.',
      'You are stuck on a hard puzzle and want an elimination that does not rely on pairs of cells.',
    ],
    spot: [
      'Choose a digit and look at its candidates row by row.',
      'Find a row where the digit has exactly two candidate cells. Note their columns.',
      'Find a second row where the digit has exactly two candidates in those same two columns.',
      'The four cells form a rectangle. Remove the digit from every other cell of those two columns.',
      'Repeat with columns as the base lines, which removes the digit from the rest of the two rows.',
    ],
    why: [
      'Each of the two base rows needs one copy of the digit, placed in one of its two cells. There are only two ways to do this without putting two copies in the same column: the digit sits on one diagonal of the rectangle or on the other.',
      'Either way, both columns receive their copy of the digit from the rectangle. No other cell in those columns can hold it, so those candidates are removed.',
      'The X-wing is the first technique that works across the whole grid instead of inside one unit. The two rows may be far apart and the cells need not touch, which is why it is hard to spot by looking at the board and easy to find by listing candidates.',
      'It is also the entry point to the fish family. Once an X-wing makes sense, the swordfish is the same idea with three lines, and the jellyfish with four.',
    ],
    facts: { cells: '4 cells in 2 rows and 2 columns', effect: 'Removes 1 digit from the rest of 2 lines' },
    compare:
      'An X-wing is a swordfish of size two. A swordfish uses three rows and three columns instead of two, and its rows may hold two or three candidates each. It removes more candidates when it applies, but it is much harder to see and appears far less often.',
    mistakes: [
      'Using rows that have three candidates. Each base row must have exactly two candidates for the digit.',
      'Using columns that do not match. Both rows need their two candidates in the same two columns.',
      'Removing the digit from the rectangle’s own cells. The elimination is in the other cells of the two columns.',
      'Forgetting the transposed version. The same pattern works with columns as the base lines and rows as the cover lines.',
    ],
    tips: [
      'Pick the digit with the fewest candidates left on the board. Fish patterns are easiest to see for digits that are almost fully placed.',
      'List, for that digit, the rows where it has exactly two candidates. If two of those rows use the same two columns, you have an X-wing.',
      'Do the same with columns. The pattern is symmetric, so it is worth checking both directions.',
    ],
    faq: [
      {
        question: 'What is an X-wing in Sudoku?',
        answer:
          'An X-wing is a rectangle of four cells where one digit can only go in two cells in each of two rows, and those cells share the same two columns. The digit must sit in opposite corners, so it is removed from the rest of both columns.',
      },
      {
        question: 'Why is it called an X-wing?',
        answer:
          'If you join the two possible diagonals of the rectangle, they form an X. The digit sits on exactly one of the two diagonals.',
      },
      {
        question: 'Does an X-wing work with columns instead of rows?',
        answer:
          'Yes. If the digit has two candidates in each of two columns and they share two rows, the digit is removed from the rest of those two rows.',
      },
      {
        question: 'What is the difference between an X-wing and a swordfish?',
        answer:
          'An X-wing uses two rows and two columns. A swordfish uses three rows and three columns. They share the same logic, but a swordfish is rarer and harder to spot.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-Wing Sudoku Technique: How to Find One',
    description: 'How the XY-wing works in Sudoku: a pivot cell and two pincers that force a shared digit out of view. Worked example with cell references.',
    h1: 'XY-Wing in Sudoku',
    definition:
      'An XY-wing uses three cells that each hold exactly two candidates: a pivot with the digits X and Y, and two pincers that see the pivot and hold X with Z and Y with Z. One pincer must be Z, so Z can be removed from every cell that sees both pincers.',
    whenToUse: [
      'You have full notes and many cells with exactly two candidates.',
      'Singles, pairs and fish patterns have stopped working.',
      'A bivalue cell sees two other bivalue cells that each share one digit with it.',
      'You want an elimination that works across different units instead of inside one row, column or box.',
    ],
    spot: [
      'List the cells that have exactly two candidates, called bivalue cells.',
      'Choose one as the pivot, with candidates X and Y.',
      'Find one cell that sees the pivot and holds X and Z, and another that sees the pivot and holds Y and Z, with the same Z.',
      'Find cells that see both pincers and have Z as a candidate.',
      'Remove Z from those cells. If none exist, try another pivot.',
    ],
    why: [
      'The pivot is either X or Y. If it is X, the pincer holding X and Z cannot be X, so it becomes Z. If it is Y, the other pincer cannot be Y, so it becomes Z.',
      'One of the pincers is Z in both cases. A cell that sees both pincers would see that Z whichever way the pivot goes, so it cannot be Z.',
      'The XY-wing is a chain of reasoning with three links: the pivot is one digit or the other, and either choice forces the same digit into one of the pincers. It is the simplest pattern where you have to think in terms of what must be true on every branch.',
      'In our library, the XY-wing is the technique that most separates expert puzzles from hard ones. Learning to find bivalue cells quickly pays off well beyond this single pattern.',
    ],
    facts: { cells: '3 cells: a pivot and 2 pincers', effect: 'Removes 1 digit from cells seeing both pincers' },
    compare:
      'An X-wing is built from one digit repeated across a rectangle. An XY-wing is built from three different digits across three cells, and the cells do not have to form a rectangle or share a unit. It needs only bivalue cells, which makes it easier to find with full notes than a fish pattern.',
    mistakes: [
      'Choosing pincers that do not see the pivot. Each pincer must share a row, column or box with the pivot.',
      'Using pincers with different Z digits. Both pincers must share the same third digit.',
      'Removing Z from cells that see only one pincer. A cell must see both pincers to lose Z.',
      'Using a cell with three candidates as the pivot or a pincer. All three cells must be bivalue.',
    ],
    tips: [
      'Mark every cell with exactly two candidates. If you use auto-notes, these are the cells showing two small digits.',
      'For each such cell, look at the two-candidate cells it sees. A good pivot sees two partners that each share one digit with it and carry the same third digit.',
      'Check the cells that see both pincers. Only those lose the shared digit.',
    ],
    faq: [
      {
        question: 'What is an XY-wing in Sudoku?',
        answer:
          'It is a three-cell pattern with a bivalue pivot and two bivalue pincers. The pivot holds X and Y, one pincer holds X and Z, and the other holds Y and Z. One of the pincers must be Z, so Z is removed from cells that see both.',
      },
      {
        question: 'What is an XYZ-wing?',
        answer:
          'An XYZ-wing is a variation where the pivot holds three candidates, X, Y and Z, and the pincers hold X with Z and Y with Z. Z is removed from cells that see the pivot and both pincers. Our hints and puzzle ratings use the XY-wing only, and every puzzle here can be solved without an XYZ-wing.',
      },
      {
        question: 'Does the XY-wing have to form a rectangle?',
        answer:
          'No. The three cells only need to see each other in the pivot-to-pincer pattern. They can be in different rows, columns and boxes.',
      },
      {
        question: 'Why is the XY-wing an expert technique?',
        answer:
          'It requires you to track three different digits across three cells in different units. It does not follow a single row or column, so it is harder to notice. Our expert puzzles are the ones that need it.',
      },
    ],
  },
  swordfish: {
    title: 'Swordfish Sudoku Technique: Rules and Example',
    description: 'The swordfish in Sudoku explained: one digit across three rows and three columns. Worked example, comparison with X-wing and FAQ.',
    h1: 'Swordfish in Sudoku',
    definition:
      'A swordfish is a pattern on one digit across three rows and three columns. If the digit has only two or three possible cells in each of three rows, and all those cells fall in the same three columns, the digit can be removed from the rest of those columns. It extends the X-wing from two lines to three.',
    whenToUse: [
      'You have notes on the board and an X-wing search has found nothing.',
      'One digit has two or three candidate cells in each of three rows.',
      'The candidate cells of those three rows together fall in only three columns.',
      'You are working on an expert puzzle and every simpler technique has stopped.',
    ],
    spot: [
      'Choose a digit and list the columns of its candidates in each row.',
      'Select rows where the digit has two or three candidates.',
      'Find three such rows whose candidates, taken together, fall in only three columns.',
      'Remove the digit from every other cell of those three columns.',
      'Repeat with columns as the base lines, which removes the digit from the rest of the three rows.',
    ],
    why: [
      'Each of the three rows needs a copy of the digit, and the only places left are in three columns. Three rows must use all three columns exactly once, without sharing a column, because a column can hold only one copy of the digit.',
      'So the three columns receive their copies of the digit from these three rows. No other cell in those columns can hold the digit.',
      'The swordfish is rare in practice: in our library it is the least common of the ten techniques, and only expert puzzles use it.',
      'The reasoning is the same as the X-wing: the base lines use up the cover lines, so nothing else in the cover lines can hold the digit. If that clicks, the larger size is only more bookkeeping.',
    ],
    facts: { cells: '6–9 cells in 3 rows and 3 columns', effect: 'Removes 1 digit from the rest of 3 lines' },
    compare:
      'A swordfish is the three-line version of an X-wing. The logic is identical, but the rows may hold two or three candidates each and do not need to be a neat rectangle, so the pattern is much harder to see. It appears far less often, and when it does it can remove several candidates at once.',
    mistakes: [
      'Requiring each row to have three candidates. Rows with two or three candidates both work, as long as the union of columns is three.',
      'Counting four columns. If the candidates spread over four columns, there is no swordfish.',
      'Removing the digit from the pattern cells themselves. The elimination is in the other cells of the three columns.',
      'Looking for it before checking for X-wings, which are easier and more common.',
    ],
    tips: [
      'Check for an X-wing first. Many positions that look like a swordfish contain a smaller fish that is easier to apply.',
      'For one digit, list each row’s candidate columns and look for three rows whose columns together cover only three columns.',
      'Remember that the rows can hold two or three candidates each. A swordfish does not have to use all nine cells.',
    ],
    faq: [
      {
        question: 'What is a swordfish in Sudoku?',
        answer:
          'A swordfish is a fish pattern on one digit. When three rows hold the digit only in the same three columns, the digit can be removed from the rest of those columns. The same pattern works with columns as the base and rows as the cover.',
      },
      {
        question: 'How is a swordfish different from an X-wing?',
        answer:
          'An X-wing uses two rows and two columns. A swordfish uses three rows and three columns. The logic is the same, but the swordfish is bigger, rarer and harder to see.',
      },
      {
        question: 'Why is it called a swordfish?',
        answer:
          'The name comes from the family of fish patterns in Sudoku theory. The pattern of size two is the X-wing, size three is the swordfish and size four is the jellyfish.',
      },
      {
        question: 'How rare is the swordfish in our puzzles?',
        answer:
          'It is the rarest of our ten techniques. The table on this page shows exactly how many puzzles at each level use it, counted from the puzzle library.',
      },
    ],
  },
};
