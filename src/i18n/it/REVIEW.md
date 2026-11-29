# Italian review checklist (it)

For a native reviewer, most important first.

1. **Technique names.** Chosen: Singolo nudo, Singolo nascosto, Coppia nuda, Coppia nascosta, Tripletta nuda, Coppia puntante,
   Riduzione riquadro-linea, X-wing, XY-wing, Swordfish. "Candidato unico" is a very common alternative for "Singolo nudo"
   (mentioned once in its guide). Is "Riduzione riquadro-linea" what Italian players say, or "Interazione riquadro-linea"?
   X-wing, XY-wing and Swordfish stay in English; the guides mention "ala a X" and "pesce spada" once. Please confirm.
2. **Game name and search phrases.** "Sudoku" (home title: "Sudoku online gratis"). Titles and descriptions were written around
   "sudoku online gratis", "sudoku facile/medio/difficile/esperto", "come si gioca a Sudoku", "Sudoku da stampare",
   "risolutore di Sudoku", "Sudoku del giorno". Check that "medio" (rather than "intermedio") is the usual level word.
3. **"Hint" = Suggerimento** on buttons (a bit long). The kids page uses the shorter, friendlier "Aiuto". Also check "Note" for
   the pencil-mark toggle and "Cancella" for erase.
4. **Frames for generated pieces.** Region names are "riga 3", "colonna 4", "riquadro 5" and are used after "In ..." and
   after a colon ("Osserva: riga 3."). Cells appear as "R3C4" after "la cella ..." and technique names after "la tecnica ...".
   Plural region lists ("righe 1 e 4") should read naturally; "in riquadro 5" without an article is slightly telegraphic.
5. **Difficulty words are capitalised** everywhere (they come from one shared string): "di livello Facile", "Sudoku Facile da stampare".
   The capital mid-sentence may look odd to a native eye.
6. **Streak** = "serie (giornaliera)". Check whether "serie di vittorie consecutive" is clearer.
7. **Slugs.** facile, medio, difficile, esperto, del-giorno, come-si-gioca, strategie, risolutore, stampa, chi-siamo, impara, esercizi,
   gioca, bambini, incorpora. "privacy" and "widget" stay as in English; techniques use Italian names, with x-wing, xy-wing and swordfish
   unchanged.
8. **Register.** Informal "tu" throughout, including the privacy policy (still polite and clear). Legal wording of the privacy
   page ("Informativa sulla privacy") was not checked by a lawyer.
9. **About page** lists Italian among the available languages (the English text lists four); the list should be updated if the
   set of live languages changes.
10. **Kids page** speaks to the child ("Tocca", "Bravo!"), using masculine "Bravo!" as a default. Consider a neutral alternative.

## Added with the live switch

Italian went live without a native review of the long-form guides (`guides.ts`, `guides-techniques.ts`) or of the keyword edits.
Most important first:

1. **Technique names in the ten guides.** The guides reuse the existing names and nothing new. Please confirm "Singolo nudo/nascosto",
   "Coppia nuda/nascosta/puntante", "Tripletta nuda" and "Riduzione riquadro-linea". The extra aliases ("candidato unico", "claiming",
   "ala a X", "pesce spada") each appear once, in the definition or in one FAQ answer.
2. **Glossary terms chosen without an established Italian source.** "Cella bivalore" (bivalue cell; "cella a due candidati" is the
   plainer alternative), "Perno" and "Pinza" (pivot, pincer), "Linea di base" and "Linea di copertura" (base/cover line),
   "Regione" for house, "Candidati bloccati" for locked candidates, "Celle collegate" for peers, "Risolutore in stile umano",
   "Tirare a indovinare" for guessing, "Inserimento" for placement, "Fish" kept in English. All of these are my guesses; a native
   solver should check them against what Italian puzzle sites actually say.
3. **Search phrases.** Home title/h1 now use "Sudoku online gratis" and "Giocare a Sudoku online gratis"; levels use "Sudoku facile/medio/difficile/esperto";
   the rules guide uses "Regole del Sudoku"; the learn page "Imparare il Sudoku". Check that these are the phrases players really type,
   and whether "Sudoku esperto" should rather be "Sudoku difficilissimo".
4. **Misspelling in the home FAQ.** `guides.home.faqExtra` uses "sodoku" as the example typo. Another common one is "sudocu"; pick whichever is more frequent.
5. **Daily archive title.** The title is now "Sudoku del {date}" (the long date made "Sudoku del giorno del {date}" too long). It reads
   slightly short; a native reviewer may prefer "Sudoku di {date}".
6. **Frames around generated pieces.** Technique names appear after "la tecnica ..." (for example "Esercizi sulla tecnica {technique}")
   or at the start of a heading ("{technique} a confronto con {other}"), and cells after "la cella ...". Gender-neutral wording
   ("Quando usare questa tecnica", "Consigli per trovarla") was chosen to survive masculine and feminine names; "trovarla" is feminine
   and refers to "tecnica", so please check it reads right on the masculine names (Singolo, X-wing).
7. **Wording from the guides.** "Tirare a indovinare" is used for guessing everywhere; "schema" for puzzle and for pattern (as in the existing
   copy), which can be ambiguous in a few sentences (for example "schema" as pattern in the technique guides versus "schema" as puzzle in the
   data tables). "Quota" is used for share. "A confronto con" in headings. The register is informal "tu" as elsewhere.
8. **Shortened titles.** Titles over 60 characters were shortened by value only: Facile ("Sudoku facile – Gratis, per principianti"),
   solver ("Risolutore Sudoku – Passo dopo passo"), the hidden single/pointing pair/hidden pair/naked triple technique pages
   ("La tecnica del Sudoku" without "spiegata"), the play page and the widget page. Several descriptions were trimmed to 155 characters.
9. **About page language list.** It still names the five original languages; update it to match the live set.
