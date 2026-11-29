# Revisión del español (es) – qué mirar primero

Written by an AI translator; a native speaker should check these points, most important first.

1. **Technique names** (see GLOSSARY.md): "Candidato único", "Único oculto", "Pareja desnuda", "Pareja apuntadora", "Reducción caja-línea",
   "Pareja oculta", "Trío desnudo", "X-Wing", "XY-Wing", "Pez espada". Confirm these are the terms Spanish and Latin American solvers use
   (alternatives: "Número único", "Par desnudo", "Región" for box). X-Wing and XY-Wing are kept in English; "Pez espada" is used for Swordfish.
2. **Frames around technique names**: sentences such as "Aprende la técnica {technique}" and "La técnica {technique} lo habría desbloqueado"
   put a capitalised name mid-sentence. Check they read naturally for all ten names (gender differs: candidato, pareja, trío, reducción).
3. **Region frames** (`features.hint.region.*`): written with the article included ("la fila 3", "las columnas 2 y 5", "la caja 4"), so
   generated sentences like "En la fila 3, el 5 solo tiene un sitio posible: f3c7" work; check "Mira la caja 4." and the long explanations in `features.explain`.
4. **Cell abbreviation**: "f{row}c{col}" (fila/columna) replaces "r{row}c{col}". Confirm players recognise "f3c7".
5. **Search phrases** in titles and descriptions: "sudoku online gratis", "sudoku fácil/medio/difícil/experto", "sudoku diario",
   "resolver sudoku", "sudoku para imprimir", "cómo jugar al sudoku", "sudoku para niños". Check whether "sudoku medio" or "sudoku normal/intermedio" is
   more searched for the middle level.
6. **Level names**: Fácil, Medio, Difícil, Experto. Sentences use "nivel {difficulty}" so the capitalised word works anywhere.
7. **Register**: informal "tú" throughout, neutral between Spain and Latin America ("pista", "dispositivo", "móvil" in the home copy).
   "ordenador"/"computadora" is deliberately avoided (the home copy says "si juegas con teclado").
8. **Slugs**: facil, medio, dificil, experto, diario, como-jugar, estrategia, resolver, imprimir, acerca-de, privacidad, aprender, practicar,
   jugar, ninos, widget, incrustar; techniques: candidato-unico, unico-oculto, pareja-desnuda, pareja-apuntadora, reduccion-caja-linea,
   pareja-oculta, trio-desnudo, x-wing, xy-wing, pez-espada. "jugar" is used for the play-any-puzzle page.
9. **"Pista" vs "dígito inicial"**: "pista" is reserved for hints; the given digits of a puzzle are "dígitos iniciales". Check this does not confuse.
10. **Plurals and pad text**: "Poner {digit}, queda 1 / quedan N" uses a plural block; check wording on the number pad.
11. **Date phrases**: "Sudoku diario del {date}" and "del {weekday}" assume Intl produces "29 de noviembre de 2026" and "lunes".
12. **About page** now lists Spanish among the languages ("inglés, japonés, alemán, francés y español"); update if other languages are added.
13. **Kids page**: "cuadro" is used for the small squares (casilla elsewhere) to sound friendlier for children.

## Added with the live switch

Spanish went live without a native review. The new long-form guides (`guides.ts`, `guides-techniques.ts`) were written by an AI translator. Most important first:

1. **"Región" for unit and "Unidad" for house** (glossary ids `unit` and `house`). `techniques.ts` already used "región" for "fila, columna o caja", so the glossary does the same; "unidad" is offered as the second word. Check that "región" is not confused with "caja" (some Spanish sites call the 3×3 box "región"; the glossary calls it "caja" and "bloque").
2. **Glossary terms I chose myself**: "Casillas vinculadas" (peers; alternatives "casillas relacionadas" or "casillas que ve"), "Casilla bivalente" (bivalue cell; also "casilla de dos candidatos"), "Candidatos bloqueados" (locked candidates), "Peces (fish)", "Línea base" and "Línea de cobertura" (base/cover line), "Retroceso (backtracking)", "Resolutor de estilo humano", "Valoración de dificultad", "Número de dígitos iniciales" (clue count), "Colocación"/"Eliminación". Confirm they match what Spanish-speaking solvers actually say.
3. **Names for the fish family**: the jellyfish is called "medusa (jellyfish)" in the X-Wing and swordfish guides and in the glossary; the X-Wing definition glosses the name as "ala en X". Check "medusa", "ala en X" and "pez espada" against what players use.
4. **"Resolutor"** (not "solucionador") for the solver, matching `GLOSSARY.md`; the page titles still use the search phrase "resolver sudoku". Check that "resolutor" does not sound odd in Latin America.
5. **Technique names mid-sentence**: in running text the guides write them in lowercase ("un candidato único", "la pareja apuntadora") and only the generated pieces ("{technique}", "{other}") are capitalised. Frames such as "{technique} frente a {other}" and "usan «{technique}» al menos una vez" were chosen so any of the ten names fits; read the generated data sentences once on the built pages.
6. **Gender of generic references to a technique**: headings such as "Cuándo usarla", "Cómo reconocerla", "Con qué frecuencia la necesitan nuestros sudokus" and "Técnicas que combinan bien con ella" use feminine pronouns because "técnica" is feminine, even for "Candidato único" or "Único oculto". Confirm this reads naturally on every guide.
7. **"Dígito inicial"** for given (and "dato o pista inicial" once in the glossary). "Pista" is otherwise reserved for hints, as in `GLOSSARY.md`.
8. **Cell notation**: the glossary definition of "Casilla" uses "f4c7" (the `cellShort` notation), as the hints do. Confirm that players recognise it.
9. **Common misspelling** in `guides.home.faqExtra`: "sudoko". Check it is the misspelling Spanish speakers actually type (alternatives: "sudocu", "sodoku").
10. **Register**: informal "tú" imperatives as in the rest of the site. The "Contact" sentence ends in "abrir una incidencia" (GitHub issue); check "incidencia" against "abrir un issue".
11. **Rules page**: `guides.rules.title` ("Reglas del sudoku: cómo jugar para principiantes") and the older `howTo.title` ("Cómo jugar al sudoku – Reglas y ejemplos") both target the same page; see `KEYWORDS.md`. Check whether "reglas del sudoku" or "cómo jugar al sudoku" is the stronger primary term.
12. **Levels table text**: "de {min} a {max}" is the whole cell for the given digits; make sure it reads well with the numbers substituted.
13. **Shortened titles and descriptions** for the live limits (title at most 60, description 70-155): the home, expert, printable, kids, play, pointing-pair, lesson and practice texts were trimmed, and `archive.description` is short enough for the longest full date. Check none of them lost meaning, and that "Sudoku online gratis – Juega sin registro" is the title you want.
14. **Numbers and claims**: no figure is written by hand; every count, percentage and example board is a placeholder filled at build time. The XYZ-wing answer says, as in English, that the site's hints and ratings use the XY-wing only.
