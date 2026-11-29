# Translating the site

How to add or revise a language. English (`src/i18n/en/`) is the source of truth for structure and meaning;
`de/`, `fr/` and `ja/` are finished examples of the structure.

## Files for a language

A language lives in `src/i18n/<prefix>/` where the prefix is the lowercase code (`es`, `pt-br`, `zh-hant`).

| File | Area |
| --- | --- |
| `ui.ts` | Interface: navigation, footer, banner, language groups, shared labels |
| `game.ts` | The game itself: board, buttons, hints, statistics, win screen, share text |
| `pages.ts` | Game pages (home, levels, daily, archive), solver, printable, about, privacy, 404 |
| `howto.ts` | The rules page |
| `techniques.ts` | The ten strategy guides |
| `features.ts` | Hint explanations, lessons and drills, review, play-any-puzzle, widget, kids, printable packs, settings |
| `slugs.ts` | URL slugs for pages and techniques |
| `guides.ts`, `guides-techniques.ts` | Long-form guides (strategy hub, technique guides, rules, solver, glossary, difficulty explainer, About additions). Required for `live` languages, optional while a language is under `review`. Same keys and list lengths as English; every number is a `{placeholder}`; each `definition` is 40-60 words (CJK: see `check-content.ts`) |
| `GLOSSARY.md` | Terms and the game's name in this language (write this first) |
| `REVIEW.md` | What a native reviewer should look at first |
| `index.ts` | `export const <name>: Messages = { ui, game, pages, howTo, techniques, features, slugs }` |

Page titles and descriptions sit next to the copy of the page they belong to (`title` and `description` keys).
Every key in English must exist in the language. `npx tsx scripts/check-content.ts <code>` checks keys, list lengths,
placeholders, plural forms, untranslated English, text length, slugs, glossary and review files.

## Rules

1. **Natural copy, never word for word.** Write the way puzzle sites in that language actually speak to players. Keep the meaning
   and the facts; change sentences freely. Use the register puzzle and game sites use there.
2. **Glossary first.** Before translating, write `GLOSSARY.md` with a line `Game name: <the name players search for>`, then a table
   covering: the game, row, column, box, candidate, notes (pencil marks), hint, undo, redo, pause, daily puzzle, streak, solver,
   and **every one of the ten solving techniques** (naked single, hidden single, naked pair, pointing pair, box-line reduction,
   hidden pair, naked triple, X-wing, XY-wing, swordfish). Use the established local terms that puzzle communities in that language
   already use. Where there is no local term, keep the English technique name and explain it once in that technique's guide.
   Use the glossary consistently in every file.
3. **Game name.** Japanese always says ナンプレ. Every other language uses the name players there search for (recorded in the glossary)
   and the home page must use it.
4. **Titles and descriptions are written for local search**, using the phrases people type, not translated from English.
   Limits: Latin, Cyrillic, Greek, Arabic and Hebrew scripts: title at most 66 characters, description 70-165.
   Japanese, Korean and Chinese: title at most 42, description 40-125.
5. **Length of game pages** (home, four levels, daily, archive): the text below the board (headings, paragraphs and FAQ together) must be
   200-400 words, or for Japanese 500-1000 characters, Korean 420-900, Traditional/Simplified Chinese 320-800, Thai 900-1900 (spaces not counted).
   At least three FAQ entries each.
6. **Placeholders.** Keep every `{name}` exactly (same names; they are filled at runtime). Words may move around the sentence.
7. **Plurals.** Anything that depends on a count uses ICU-style plural syntax and must provide every plural form the language needs:
   `{count, plural, one {# day} other {# days}}` (`#` is the number). Polish needs `one`, `few`, `many`, `other`; Russian/Ukrainian the same;
   Arabic `zero`, `one`, `two`, `few`, `many`, `other`; Spanish, Portuguese, Italian, Dutch, German, French and the Nordic languages `one`, `other`;
   Japanese, Korean, Chinese, Thai and Vietnamese only `other`. You may turn any plain `{count}` string into a plural block if the grammar needs it
   (same variable names). Never build plurals by hand.
8. **Digits stay Western (1-9)** in every language, including on the board and in the text. Dates, numbers, lists and durations are produced by
   the code through `Intl`, so do not write them by hand.
9. **Sentences that receive generated pieces.** Region names (`features.hint.region.*`), cell names (`features.hint.cellShort`), lists and technique
   names are substituted into sentences. Write frames that stay grammatical for every possible piece, which matters most for languages with cases or
   particles (Polish, Korean ...): put the piece after a colon, use nominative-style constructions, or avoid attaching particles/endings to it.
   Technique names are substituted into `{technique}` placeholders, so avoid articles or declension that would break.
10. **UI strings sit on buttons**, so keep them short; text can be 40% longer than English without breaking, but shorter is better.
11. **Slugs** (`slugs.ts`): lowercase ASCII letters, digits and hyphens only; translate them the way the language names these things
    (strip diacritics; for Korean and Chinese use a readable romanization). Unique within the file; at most 5 page slugs and 3 technique slugs
    may stay identical to English. Example: `/es/dificil`.
12. **Everything is translated**: alt text, aria labels, share text, error messages, the privacy policy, FAQs. No English may remain on a
    non-English page. The brand name "Sudoku Haven" stays.
13. **Review checklist.** `REVIEW.md` lists everything you were unsure about (term choices, register, search phrases, slug choices, anything
    you guessed), most important first, so a native reviewer knows where to look.

## Status

A new language starts as `review` in `src/i18n/registry.ts`: built and reachable, but `noindex`, out of the sitemaps, other pages' hreflang sets and the
language switcher. Only a person switches it to `live`, after a native speaker has checked it.
