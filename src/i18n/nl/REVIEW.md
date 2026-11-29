# Review checklist: Dutch (nl)

Most important first. A native speaker (Netherlands and Flanders) should look at these before the language goes live.

1. **Technique names.** Chosen: Naakte single, Verborgen single, Naakt paar, Wijzend paar, Blok-lijnreductie, Verborgen paar,
   Naakt drietal; X-wing, XY-wing and Swordfish stay English. Dutch puzzle communities mix English terms and translations
   ("enige kandidaat", "verborgen enkel" also circulate). Please confirm "single" and "wijzend paar" feel natural, and that
   "Blok-lijnreductie" is understood (the guide also mentions "claiming").
2. **Game name and search phrases.** "Sudoku" everywhere. Titles and descriptions are built around "sudoku online spelen",
   "gratis sudoku", "makkelijke/gemiddelde/moeilijke/expert sudoku", "hoe speel je sudoku", "sudoku printen",
   "sudoku oplossen", "dagelijkse sudoku". Check these against what Dutch and Flemish players really type.
3. **Register.** Informal "je/jij" throughout, no "u". Check the privacy policy and about page still sound appropriate.
4. **Difficulty labels.** Makkelijk, Gemiddeld, Moeilijk, Expert. The archive and print-pack sentences put the label after the word
   "niveau" because it arrives capitalised; check that they read naturally.
5. **Terms for the board.** "vakje" (cell), "blok" (3x3 box), "rij", "kolom", "kandidaat", "notities" (pencil marks), "reeks"
   (streak, "dagreeks"). "Hint" is kept as the usual loanword. "Uitlichten" for focus mode is a guess.
6. **Cell short form.** Cells appear as "r1k2" (rij 1, kolom 2) instead of the English "r1c2".
7. **Slugs.** makkelijk, gemiddeld, moeilijk, expert, dagelijks, hoe-speel-je, strategie, oplosser, printen, over, privacy, leren,
   oefenen, spelen, kinderen, widget, insluiten; technique slugs follow the Dutch names (x-wing, xy-wing and swordfish unchanged).
8. **Short UI strings.** "Ongedaan maken" (undo) and "Printpakketten" are the longest buttons; check they fit on small phones.
9. **Articles.** Technique names are used without "de/het" in generated sentences ("de techniek {technique}", "Leer: {technique}")
   because the names have different genders (de single, het paar, het drietal).
10. **Playful kids copy.** "Mooi zo!", "Net niet", "Gelukt!" are written for young children; check the tone.

## Added with the live switch

The long-form guides (`guides.ts`, `guides-techniques.ts`) were written when the language went live, without a native review. Most important first:

1. **Technique names in running text.** The ten names from the glossary are used throughout (Naakte single, Verborgen single, Naakt paar, Wijzend paar, Blok-lijnreductie, Verborgen paar, Naakt drietal, X-wing, XY-wing, Swordfish). They are capitalised even mid-sentence ("de techniek Swordfish") because the same string is also substituted into `{technique}` placeholders. Check whether lowercase ("een swordfish", "een naakt paar") reads better in the long guides, and whether "single", "wijzend paar" and "naakt drietal" are what Dutch and Flemish players really say.
2. **Terms chosen without an established Dutch usage.** "Dekkingslijn" (cover line), "Basislijn" (base line), "Draaipunt" (pivot) and "Tang" (pincer), "Vergrendelde kandidaten" (locked candidates), "Vakje met twee kandidaten" (bivalue cell, "bivalue" is mentioned once), "Buren" (peers), "Eenheid" (unit/house), "Huis (house)", "Fish-patroon", "Menselijke oplosser" (human-style solver), "Moeilijkheidsbeoordeling", "Backtracking-methode", "Plaatsen" and "Schrappen" as glossary headwords for placement and elimination. Please confirm or replace.
3. **Placeholder sentences.** Technique names, cell names (r4k7) and lists are substituted into frames such as "Van de {total} puzzels ... gebruiken er {used} ({percent}) de techniek {technique} minstens één keer" and "{technique} vergeleken met {other}". They avoid articles and endings, but read a few generated pages to check the flow, in particular technique names after "de techniek".
4. **Grammatical gender in headings.** The section labels (for example "Zo herken je de techniek", "Als zwaarste nodig") use "de techniek" because the ten names have different genders. Technique bodies use "hem" for a single/X-wing/XY-wing/Swordfish and "het" for a pair/triple; check for slips.
5. **Search phrases.** Home "sudoku online / gratis sudoku", levels "sudoku makkelijk / gemiddeld / moeilijk / expert", "dagelijkse sudoku", "sudoku oplossen", "sudoku strategieën", "sudoku regels" and "hoe speel je sudoku", "sudoku printen", "sudoku voor kinderen", "sudoku leren", "sudoku woordenlijst", "sudoku moeilijkheidsniveaus" (see KEYWORDS.md). Check against what players actually type; "makkelijk/moeilijk" lead and title forms now put the word after "sudoku" while h1s keep "Makkelijke Sudoku".
6. **Misspelling FAQ.** "sudoko" is the one misspelling used in `guides.home.faqExtra`. Another common one is "soduku"; swap if it is more typical in your region.
7. **Titles shortened for the 60 character limit.** The home, easy, solver, printable and play titles were rewritten; the archive title no longer says "van" ("Dagelijkse Sudoku {date}") so a long date with weekday still fits. The three lesson descriptions were shortened too. Please check they still read naturally.
8. **Short glossary entries.** Definitions are plain and short; check the jargon is explained at the right level, for example "kruispunttechnieken", "vereniging" (union) in the triple and Swordfish mistakes, and the "naakt viertal" remark in the hidden pair guide.
9. **About.** "Contact opnemen / Neem contact op" and the link text "een issue opent" (GitHub wording) inside "als je op onze projectpagina {link}". Check the sentence joins correctly.
