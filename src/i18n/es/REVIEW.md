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
