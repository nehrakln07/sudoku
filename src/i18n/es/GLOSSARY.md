# Glosario español (es)

Game name: Sudoku

Register: informal "tú" (imperatives: "Elige", "Mira", "Pulsa"). Neutral Spanish for Spain and Latin America:
"ordenador" is avoided in favour of "dispositivo" where possible, "pista" (not "consejo") for hints, vosotros/vosotras never used.
Digits are always written 1-9. Region/unit words are all feminine (fila, columna, caja), which keeps every generated
sentence free of "el/al/del" contractions (the code substitutes "la fila 3", "las columnas 2 y 5", "la caja 4").

## Terms

| English | Spanish | Notes |
| --- | --- | --- |
| Sudoku (game) | Sudoku | What players search for: "sudoku online gratis", "sudoku gratis", "jugar al sudoku" |
| row | fila | |
| column | columna | |
| box (3×3) | caja | Also "región" or "bloque" in some sites; "caja" matches "reducción caja-línea" |
| unit (row, column or box) | fila, columna o caja | No single word; written out |
| cell | casilla | |
| given (clue digit) | dígito inicial / dado | "pista" is reserved for hints |
| candidate | candidato | |
| notes (pencil marks) | notas (marcas de lápiz) | Button: "Notas" |
| auto-notes | notas automáticas | |
| hint | pista | Button: "Pista" |
| undo / redo | Deshacer / Rehacer | |
| erase | Borrar | |
| pause / resume | Pausa / Reanudar | |
| mistake | error | |
| daily puzzle | sudoku diario | Nav: "Diario" |
| streak | racha | "racha diaria" |
| solver | resolutor ("Resolver" in nav) | Nav/slug "Resolver"; search phrase "resolver sudoku" |
| printable | para imprimir | Nav: "Imprimir" |
| difficulty levels | Fácil, Medio, Difícil, Experto | Always "nivel {difficulty}" in sentences |
| strategy guides | guías de estrategia | |
| naked single | Candidato único | Common Spanish term |
| hidden single | Único oculto | Also called "Número único" |
| naked pair | Pareja desnuda | Also "par desnudo" |
| pointing pair | Pareja apuntadora | Triple: "trío apuntador" |
| box-line reduction | Reducción caja-línea | Also "reclamación" (claiming) |
| hidden pair | Pareja oculta | |
| naked triple | Trío desnudo | |
| X-wing | X-Wing | English term is the established one; explained once in its guide ("ala en X") |
| XY-wing | XY-Wing | Same; "pivote" and "pinzas" for pivot and pincers |
| swordfish | Pez espada | Spanish communities say both "Swordfish" and "Pez espada"; the guide mentions the English name |

## Conventions

- Technique names are capitalised at the first word only ("Pareja desnuda") and are never preceded by an article in generated frames:
  write "la técnica {technique}" or use a colon ("{technique}: ...").
- Dates, lists and numbers are produced by the code through Intl.
- Slugs are ASCII without ñ or accents (ninos, reduccion-caja-linea, trio-desnudo).
