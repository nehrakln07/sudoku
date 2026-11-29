# Review checklist for the Polish translation (most important first)

1. **Technique names.** Check that these are the terms Polish players actually use: Pojedynczy kandydat (Naked Single),
   Ukryta jedynka (Hidden Single), Naga para, Wskazująca para, Redukcja blok-linia, Ukryta para, Naga trójka. Alternatives some sites use:
   "Nagi singiel" / "Ukryty singiel", "Para wskazująca", "Redukcja pudełko-linia". X-Wing, XY-Wing and Swordfish are kept in English
   (Swordfish is also called "miecznik", mentioned once in its guide and title). Decide whether "miecznik" should be promoted.
2. **Grammar of substituted pieces.** Region names (`wiersz 3`, `kolumny 2 i 7`, `blok 5`), cell codes (`w3k4`, wiersz/kolumna) and technique
   names are always nominative and placed after colons or inside quotation marks („{technique}”). Please read every `features.explain.*` and
   `features.hint.*` sentence with real values (lists such as "wiersze 2 i 7") to confirm none sound broken.
3. **Cell code `w{row}k{col}`.** English uses `r3c4`; Polish `w3k4` (wiersz, kolumna) is a guess. Confirm it is understandable.
4. **Plural blocks.** All counts use one / few / many / other (days, steps, cells, candidates, hints, mistakes, clues, puzzles).
   `many` and `other` differ for nouns like "kandydata/kandydatów" and "pola/pól"; please spot-check 1, 2, 5, 12, 22, 25.
5. **Pad labels.** `game.padDigit` and `padDigitNotes` now use a plural for the remaining count ("zostały 3 sztuki", "zostało 5 sztuk");
   check that "sztuka" reads naturally for digits.
6. **Search phrases.** Home title "Sudoku online za darmo", level titles "Sudoku łatwe / średnie / trudne / ekspert", "Sudoku dnia",
   "Rozwiązywanie sudoku", "Sudoku do druku", "Jak grać w sudoku". Check whether people also search "sudoku trudne" vs "sudoku trudny", and whether
   "ekspert" or "diabelskie" is a common level name.
7. **Difficulty names** are neuter to agree with "sudoku" (Łatwe, Średnie, Trudne, Ekspert). They are substituted after colons ("Poziom: Łatwe").
8. **Slugs.** `/pl/latwe`, `srednie`, `trudne`, `ekspert`, `dzienne`, `jak-grac`, `strategie`, `rozwiazywanie`, `do-druku`, `o-nas`, `prywatnosc`,
   `nauka`, `cwiczenia`, `graj`, `dla-dzieci`, `osadz`; `widget` is unchanged. Technique slugs follow the Polish names (x-wing, xy-wing, swordfish unchanged).
9. **Register.** Imperatives ("Wybierz", "Zagraj") and no 2nd-person past-tense verbs, to avoid gender. A few phrases are impersonal
   ("uzupełniono", "Ominął Cię dzień?"); check they do not sound stiff.
10. **Nav labels.** "Zasady" (how to play), "Strategie", "Solver" (kept as an English loan, the page title is "Rozwiązywanie sudoku"), "Do druku", "Dzienne".
11. **Legal text.** The privacy page is a faithful translation of the English policy; a native reader should check the wording.
