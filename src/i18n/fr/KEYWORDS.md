# French keyword map

One primary French search term per page, used in the title, the h1, the opening sentence (lead or definition) and the meta description.
No two pages share a primary term. Titles are at most 60 characters and descriptions at most 155. Plain spaces were
replaced by non-breaking spaces before `:`, `?`, `!` and inside `« »`, as in the rest of the French files.

| Page | Primary term | Where it appears (title / h1 / opening sentence / description) | Rationale |
| --- | --- | --- | --- |
| Home `/fr/` | sudoku en ligne (also: sudoku gratuit, jouer au sudoku) | Title "Sudoku en ligne gratuit – Jouer au Sudoku"; h1 "Jouer au Sudoku gratuit en ligne"; lead "Jouez au sudoku en ligne gratuitement : ..."; description "Jouez au sudoku gratuit en ligne ..." | The three head terms players type for a playable board. "en ligne" is the title term, "gratuit" and "jouer au" sit in the h1 and lead. |
| `/easy/` | sudoku facile | Title "Sudoku facile – Grilles pour débutants"; h1 "Sudoku facile"; lead "Sudoku facile pour débutants : ..." | The level name is the query ("sudoku facile"); "débutants" adds the intent without a second primary term. |
| `/medium/` | sudoku moyen | Title "Sudoku moyen – Grilles gratuites en ligne"; h1 "Sudoku moyen"; lead "Sudoku moyen : un cran au-dessus des bases ..." | Same pattern, one term per level. |
| `/hard/` | sudoku difficile | Title "Sudoku difficile – Grilles exigeantes"; h1 "Sudoku difficile"; lead "Sudoku difficile pour les joueurs ..." | "sudoku difficile" is the dominant query for the level. |
| `/expert/` | sudoku expert | Title "Sudoku expert – Les grilles les plus dures"; h1 "Sudoku expert"; lead "Sudoku expert : les grilles les plus coriaces ..." | Distinct from "difficile": players who want the hardest tier type "sudoku expert". |
| `/daily/` | sudoku du jour | Title "Sudoku du jour – La grille d’aujourd’hui"; h1 "Sudoku du jour"; lead "Le sudoku du jour : une seule grille par jour ..." | Fixed phrase used by French newspapers and apps for the daily puzzle. |
| `/daily/<date>/` (archive) | sudoku du jour + date | Title "Sudoku du jour – {date}"; description "Sudoku du jour de niveau {difficulty}, {date} : ..." (template 102 characters without placeholders, about 137 once `{date}` and `{difficulty}` are filled) | Long-tail date queries; the template stays well under the 155-character cap. |
| `/solver/` | solveur de sudoku (secondary: résoudre un sudoku) | pages.solver title "Solveur de Sudoku – Solution pas à pas"; guides.solver title "Solveur de Sudoku avec explications pas à pas"; lead "Pour résoudre un sudoku pas à pas, ..."; definition "Un solveur de sudoku trouve la réponse ..." | "solveur de sudoku" is the head term; the step-by-step explanation is the differentiator and is stressed in title, h1 and description. |
| `/strategy/` hub | stratégie sudoku (also: stratégies, astuces) | guides.hub title "Stratégie Sudoku : 10 techniques et astuces expliquées"; h1 "Guide des stratégies de Sudoku"; definition "La stratégie au Sudoku, c’est ..." | Covers "stratégie sudoku", "stratégies sudoku" and "astuces sudoku" in one page. The older strategyIndex copy keeps "Stratégies de Sudoku – Techniques expliquées". |
| `/strategy/naked-single/` | singleton nu sudoku | Title "Singleton nu au Sudoku : comment le repérer"; h1 "Le singleton nu au Sudoku" | Technique name plus "sudoku", one page each. |
| `/strategy/hidden-single/` | singleton caché sudoku | Title "Singleton caché au Sudoku : technique expliquée" | idem |
| `/strategy/naked-pair/` | paire nue sudoku | Title "Paire nue au Sudoku : guide pas à pas" | idem |
| `/strategy/pointing-pair/` | paire pointante sudoku | Title "Paire pointante au Sudoku : technique expliquée" | idem |
| `/strategy/box-line-reduction/` | réduction ligne-boîte sudoku | Title "Réduction ligne-boîte au Sudoku : technique expliquée" | idem |
| `/strategy/hidden-pair/` | paire cachée sudoku | Title "Paire cachée au Sudoku : comment ça marche" | idem |
| `/strategy/naked-triple/` | triplet nu sudoku | Title "Triplet nu au Sudoku : technique expliquée" | idem |
| `/strategy/x-wing/` | x-wing sudoku | Title "X-Wing au Sudoku : règle et exemple détaillé" | French players use the English name unchanged. |
| `/strategy/xy-wing/` | xy-wing sudoku | Title "XY-Wing au Sudoku : comment le trouver" | idem |
| `/strategy/swordfish/` | espadon sudoku | Title "Espadon au Sudoku : règle et exemple détaillé" | "Espadon" is the French fish-pattern name already used in the game; the English "swordfish" is not repeated in the title. |
| `/how-to-play/` (rules) | règles du sudoku (secondary: comment jouer au sudoku) | howTo title "Règles du Sudoku – Comment jouer, exemples"; guides.rules title "Règles du Sudoku : comment jouer, pour débutants"; h1 "Règles du Sudoku : comment jouer" | The two phrasings people type for the rules; "règles" leads. |
| `/printable/` | sudoku à imprimer | Title "Sudoku à imprimer – Grilles gratuites"; h1 "Sudoku à imprimer"; lead "Sudoku à imprimer en quatre niveaux : ..." | Exact query for the generic printable page. |
| `/printable/<level>/` | sudoku \<niveau\> à imprimer (for example "sudoku difficile à imprimer") | Title "Sudoku {difficulty} à imprimer – {count} grilles"; h1 "Sudoku {difficulty} à imprimer"; lead "{count} grilles de Sudoku {difficulty} à imprimer ..." | Level inside the phrase keeps each pack distinct from `/printable/` and from the other packs. The level name is capitalized because it comes from `game.difficulties`. |
| `/kids/` | sudoku enfant | Title "Sudoku enfant – Grilles faciles 4×4 et 6×6"; h1 "Sudoku pour enfants"; lead "Sudoku enfant sur de petites grilles ..."; description "Sudoku enfant gratuit : ..." | "sudoku enfant" is the commonest form; "pour enfants" in the h1 reads naturally and catches the variant. |
| `/learn/` | apprendre le sudoku | Title "Apprendre le Sudoku – Leçons pas à pas"; h1 "Apprendre le Sudoku, une technique à la fois"; lead "Apprenez le sudoku technique par technique : ..." | Learner intent. Lesson pages use "Leçon n : technique – Sudoku", practice pages "Exercices : technique – Sudoku". |
| `/glossary/` | glossaire sudoku | Title "Glossaire du Sudoku : les termes à connaître" | Definition-style queries. |
| `/difficulty-levels/` | niveaux de difficulté sudoku | Title "Niveaux de difficulté du Sudoku expliqués" | Explains how the four levels are rated. |

## "Common misspelling" mention

`guides.home.faqExtra` (the extra home FAQ entry) says it once, naturally, in the question and its answer: "Sudoko ou sudoku : est-ce le même jeu ?" and "Beaucoup de joueurs écrivent « sudoko » en cherchant un sudoku ...".
"sudoko" is the typical French slip (final "u" written as "o"). The English entry names two variants ("sodoku", "soduku"); the French one names a single, more common French error so the sentence stays natural.
