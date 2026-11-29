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

## Added with the live switch

Polish went live without a native review of the long-form guides (`guides.ts`, `guides-techniques.ts`) and the keyword edits. Most important first:

1. **Terms I chose myself in the glossary** (no established Polish term found): "Pola powiązane" (peers), "Skrzydło" (pincer, in line with the existing "pole skrzydłowe"),
   "Pole środkowe (pivot)", "Pole dwuwartościowe" (bivalue cell), "Linia bazowa" / "Linia pokrywająca" (base / cover line), "Kandydaci zablokowani" (locked candidates),
   "Solver działający jak człowiek" (human-style solver), "Wpisanie cyfry" (placement), "Jedno rozwiązanie" (unique solution), "House (obszar)". Please confirm or replace them.
2. **Keyword choices.** Home "Sudoku online za darmo – graj bez rejestracji", levels "Sudoku łatwe / średnie / trudne / ekspert", "Sudoku dnia", "Rozwiązywanie sudoku" (page) and
   "Solver sudoku z wyjaśnieniem każdego kroku" (guide), "Strategie sudoku", "Zasady sudoku", "Sudoku do druku", "Sudoku dla dzieci", "Nauka sudoku", "Słownik sudoku",
   "Poziomy trudności sudoku". See `KEYWORDS.md`. Check whether "sudoku ekspert" or "sudoku diabelskie" is the better expert-level phrase.
3. **Substituted pieces.** `labels.compareHeading` ("Porównanie: {technique} i {other}"), `practiceLink` ("Ćwiczenia: {technique}"), `lessonLink` ("Lekcja: {technique}"),
   `data.summary` (technique inside quotes) and the `example.*` strings use only colons or nominative constructions. `data.hardest` and `example.intro` were rephrased
   ("Liczba łamigłówek, w których to najtrudniejsza wymagana technika: {count}", "Wypełnione pola: {filled} z 81. Puste pola: {empty}.") to avoid number agreement. Read them with real values.
4. **Technique names inside running text** are declined like Polish nouns ("nagą parę", "wskazującej pary", "ukrytą jedynkę"), and the English names follow the existing copy
   ("X-Winga", "XY-Winga", "Swordfisha", "X-Wingiem"). Check that "X-Wingów" / "Swordfishów" (plural, hub order list) look acceptable.
5. **Cell notation.** The glossary and rules say "w4k7 to pole w wierszu 4 i kolumnie 7", matching `features.hint.cellShort` (`w{row}k{col}`).
6. **"Miecznik".** Mentioned once in the swordfish FAQ ("Dlaczego nazywa się Swordfish?") and in the existing title/intro; decide whether to promote it.
7. **Range strings** `givensRange` became "od {min} do {max}" (English: "{min} to {max}"), a small rephrase that needs no plural.
8. **Misspelling in the home FAQ.** "sudoko" is the one misspelling used; confirm it is the most typical Polish typo (alternatives: "sodoku", "sudoku" typed with spaces).
9. **Register and gender.** Guides use "Ty" forms with capitalised "Twój/Cię" like the rest of the site and avoid past-tense 2nd-person verbs; a few impersonal phrases
   ("Plansza stanęła", "Łamigłówka z książki albo gazety stanęła w miejscu") may sound slightly stiff.
10. **Shortened titles.** To meet the 60-character limit some existing titles lost words: practice pages are now "Ćwiczenia sudoku: {technique}", printable "Sudoku do druku – darmowe łamigłówki",
    strategy index "Strategie sudoku – wszystkie techniki", solver page "Rozwiązywanie sudoku – krok po kroku", play "Dowolne sudoku – import, wklejanie, zdjęcie",
    widget "Widget sudoku – osadź sudoku dnia na stronie", swordfish "Swordfish (miecznik) – technika sudoku".
11. **Archive description.** Shortened to "Sudoku dnia, {date}. Poziom: {difficulty}. Za darmo, z notatkami i podpowiedziami, na tej samej planszy co u wszystkich graczy." so that it stays within 155
    characters even with a long date. The `{date}` piece is used in the nominative after the comma.
