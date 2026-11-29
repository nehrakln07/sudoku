export const techniques = {
  'naked-single': {
    name: 'Candidato único',
    summary: 'Una casilla donde solo cabe ya un dígito.',
    title: 'Candidato único – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende el candidato único, la primera técnica de sudoku: cómo reconocer una casilla con un solo dígito posible, con diagrama y consejos.',
    intro: [
      'Un candidato único (en inglés, naked single) es una casilla vacía a la que solo le queda un candidato. Todos los demás dígitos ya están en su fila, columna o caja, así que el que queda tiene que ir ahí.',
      'Es la técnica más básica del sudoku y la que más vas a usar.',
    ],
    steps: [
      'Elige una casilla vacía y haz la lista de los dígitos que ya hay en su fila, columna y caja.',
      'Tacha esos dígitos del 1 al 9.',
      'Si sobrevive exactamente un dígito, escríbelo.',
      'Si quieres la vista de notas, anótalas primero: una casilla con una sola nota es un candidato único.',
    ],
    example: {
      label: 'Cuadrícula de sudoku donde la casilla central ve todos los dígitos menos el 7',
      caption: 'La casilla resaltada ve 1, 2 y 8 en su fila, 3 y 4 en su columna, y 5, 6 y 9 en su caja. Solo queda el 7.',
    },
    tips: [
      'Empieza por las casillas donde fila, columna y caja están casi llenas.',
      'Después de cada dígito colocado, revisa las casillas que lo ven: cualquiera puede haberse convertido en un candidato único.',
    ],
  },
  'hidden-single': {
    name: 'Único oculto',
    summary: 'Un dígito que solo tiene una casilla posible en una fila, columna o caja.',
    title: 'Único oculto – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende el único oculto: cómo encontrar la única casilla donde cabe un dígito en una fila, columna o caja, con diagrama y consejos.',
    intro: [
      'Un único oculto (hidden single, o también número único) es un dígito que cabe en una sola casilla de una fila, columna o caja, aunque esa casilla todavía tenga varios candidatos. El dígito está escondido entre las demás notas.',
      'Los únicos ocultos son la segunda técnica básica y desbloquean la mayoría de los sudokus fáciles.',
    ],
    steps: [
      'Elige un dígito y mira una caja, fila o columna que aún no lo contenga.',
      'Tacha todas las casillas que ya ven ese dígito en su fila o columna.',
      'Si solo queda una casilla vacía, el dígito va ahí.',
      'Repite con los demás dígitos y regiones.',
    ],
    example: {
      label: 'Cuadrícula de sudoku donde solo la casilla inferior derecha de la caja superior izquierda admite un 5',
      caption: 'Cuatro cincos bloquean todas las casillas de la caja superior izquierda menos la resaltada, así que el 5 tiene que ir ahí.',
    },
    tips: [
      'Empieza por las cajas. Tres o cuatro copias de un dígito suelen dejar un único hueco en una caja.',
      'Usa las notas. Un dígito que aparece en las notas de una sola casilla dentro de una región es un único oculto.',
    ],
  },
  'naked-pair': {
    name: 'Pareja desnuda',
    summary: 'Dos casillas de una región que comparten los mismos dos candidatos.',
    title: 'Pareja desnuda – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende la pareja desnuda: cómo dos casillas con los mismos dos candidatos te permiten eliminar esos dígitos en el resto de la región.',
    intro: [
      'Una pareja desnuda (naked pair) son dos casillas de la misma fila, columna o caja que contienen exactamente los mismos dos candidatos. Esos dos dígitos tienen que ocupar esas dos casillas, así que no pueden ir en ningún otro sitio de la región.',
      'Por tanto, puedes borrar ambos dígitos de las notas de todas las demás casillas de esa región.',
    ],
    steps: [
      'Anota los candidatos de una fila, columna o caja.',
      'Busca dos casillas que tengan los mismos dos dígitos y nada más.',
      'Elimina esos dos dígitos de todas las demás casillas de la región.',
      'Comprueba si alguna casilla se ha quedado con un único candidato.',
    ],
    example: {
      label: 'Fila superior con dos casillas con los candidatos 2 y 7 y una tercera casilla con 2, 5 y 7',
      caption: 'Dos casillas comparten los candidatos 2 y 7. La tercera pierde los dos y se queda con un 5.',
    },
    tips: [
      'Las parejas se ven mejor en regiones con pocas casillas vacías.',
      'La misma idea funciona con un trío desnudo, que tiene su propia guía.',
    ],
  },
  'pointing-pair': {
    name: 'Pareja apuntadora',
    summary: 'Un dígito limitado a una fila o columna dentro de una caja.',
    title: 'Pareja apuntadora – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende las parejas y tríos apuntadores: cuando un dígito de una caja se limita a una línea, puedes eliminarlo del resto de esa línea.',
    intro: [
      'Una pareja apuntadora (pointing pair) aparece cuando todos los candidatos de un dígito dentro de una caja están en una misma fila o columna. El dígito tiene que caer en esa línea dentro de la caja, así que no puede estar en la misma línea fuera de la caja.',
      'El mismo patrón con tres casillas se llama trío apuntador y funciona igual.',
    ],
    steps: [
      'Elige una caja y un dígito que todavía no esté colocado en ella.',
      'Comprueba si todos sus candidatos en la caja comparten fila o columna.',
      'Si es así, elimina ese dígito de las demás casillas de esa fila o columna fuera de la caja.',
      'Busca los únicos que hayan quedado al descubierto.',
    ],
    example: {
      label: 'Caja superior izquierda donde el dígito 6 solo puede ir en la fila superior, con el 6 tachado en el resto de esa fila',
      caption: 'En la caja, un 6 solo cabe en la primera fila. Por tanto, el 6 se elimina del resto de esa fila.',
    },
    tips: [
      'Fíjate en las cajas donde dos filas están bloqueadas por el mismo dígito.',
      'La reducción caja-línea es la imagen especular de esta técnica.',
    ],
  },
  'box-line-reduction': {
    name: 'Reducción caja-línea',
    summary: 'Un dígito de una fila o columna limitado a una sola caja.',
    title: 'Reducción caja-línea – Técnica de sudoku | Sudoku Haven',
    description: 'Aprende la reducción caja-línea: cuando un dígito de una fila o columna se limita a una caja, elimínalo del resto de esa caja.',
    intro: [
      'La reducción caja-línea (box-line reduction), también llamada reclamación, funciona en sentido contrario a una pareja apuntadora. Si todos los candidatos de un dígito en una fila o columna están dentro de una caja, ese dígito tiene que estar en esa caja, así que se puede eliminar de las demás casillas de la caja.',
    ],
    steps: [
      'Elige una fila o columna y un dígito que todavía no esté colocado en ella.',
      'Comprueba si todas sus casillas candidatas están en una sola caja.',
      'Si es así, borra ese dígito de las casillas de la caja que quedan fuera de la línea.',
      'Busca los únicos que aparezcan como resultado.',
    ],
    example: {
      label: 'Fila superior donde el dígito 4 solo puede ir en la primera caja, con el 4 tachado en otras casillas de esa caja',
      caption: 'En la fila superior un 4 solo cabe en la primera caja. Las demás casillas de esa caja no pueden ser un 4.',
    },
    tips: [
      'Las filas y columnas casi llenas son los mejores sitios donde buscar.',
      'Juntas, las parejas apuntadoras y la reducción caja-línea se llaman técnicas de intersección.',
    ],
  },
  'hidden-pair': {
    name: 'Pareja oculta',
    summary: 'Dos dígitos que solo caben en las mismas dos casillas de una región.',
    title: 'Pareja oculta – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende la pareja oculta: dos dígitos que aparecen en solo dos casillas de una región te permiten limpiar los demás candidatos de esas casillas.',
    intro: [
      'Una pareja oculta (hidden pair) son dos dígitos que, dentro de una región, solo pueden ir en las mismas dos casillas. Esas casillas tienen que contener esos dos dígitos, así que se puede eliminar cualquier otro candidato que tengan.',
      'Es la imagen especular de la pareja desnuda: en lugar de dos casillas con dos candidatos, la pareja se esconde entre candidatos sobrantes.',
    ],
    steps: [
      'Anota los candidatos y elige una fila, columna o caja.',
      'Encuentra dos dígitos que aparezcan exactamente en las mismas dos casillas.',
      'Borra todos los demás candidatos de esas dos casillas.',
      'Revisa el resultado en busca de únicos y parejas.',
    ],
    example: {
      label: 'Fila superior donde los dígitos 3 y 8 solo aparecen en dos casillas, cuyos otros candidatos están tachados',
      caption: 'Los dígitos 3 y 8 solo aparecen en dos casillas de la fila, así que esas casillas conservan únicamente el 3 y el 8.',
    },
    tips: [
      'Cuenta cuántas veces aparece cada dígito en una región. Un dígito que aparece dos veces es candidato a formar pareja.',
      'Una pareja oculta suele ser más fácil de encontrar que un trío desnudo.',
    ],
  },
  'naked-triple': {
    name: 'Trío desnudo',
    summary: 'Tres casillas de una región cuyos candidatos salen de solo tres dígitos.',
    title: 'Trío desnudo – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende el trío desnudo: tres casillas que comparten tres candidatos te permiten eliminar esos dígitos del resto de la región.',
    intro: [
      'Un trío desnudo (naked triple) son tres casillas de una región cuyos candidatos, tomados en conjunto, son solo tres dígitos. No hace falta que cada casilla tenga los tres. Por ejemplo, las casillas podrían tener 1/5, 5/9 y 1/9.',
      'Como tres casillas agotan los tres dígitos, esos dígitos se pueden eliminar de todas las demás casillas de la región.',
    ],
    steps: [
      'Encuentra tres casillas de una región que tengan cada una dos o tres candidatos.',
      'Comprueba que la unión de sus candidatos son exactamente tres dígitos.',
      'Elimina esos tres dígitos de todas las demás casillas de la región.',
      'Busca los únicos recién formados.',
    ],
    example: {
      label: 'Fila superior con tres casillas con combinaciones de 1, 5 y 9 y otras dos casillas que pierden esos dígitos',
      caption: 'Tres casillas usan solo los dígitos 1, 5 y 9. Esos dígitos se eliminan de las demás casillas de la fila.',
    },
    tips: [
      'Conjuntos como 12, 23 y 13 forman un trío igual que 123, 123 y 123.',
      'Busca siempre primero una pareja. Los tríos son más raros.',
    ],
  },
  'x-wing': {
    name: 'X-Wing',
    summary: 'Un rectángulo de un mismo dígito en dos filas y dos columnas.',
    title: 'X-Wing – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende el X-Wing: cómo un dígito limitado a las mismas dos columnas en dos filas te permite eliminarlo del resto de esas columnas.',
    intro: [
      'El X-Wing (literalmente, ala en X; en la comunidad hispanohablante se usa el nombre inglés) trabaja con un dígito y cuatro casillas que forman un rectángulo. Si en dos filas el dígito solo puede ir en las mismas dos columnas, tiene que ocupar dos esquinas opuestas del rectángulo. De cualquier modo, cada una de esas columnas recibe el dígito en una de las dos filas.',
      'Por tanto, el dígito se puede eliminar de todas las demás casillas de esas dos columnas. La misma lógica funciona intercambiando filas y columnas.',
    ],
    steps: [
      'Elige un dígito y busca dos filas donde tenga exactamente dos casillas candidatas.',
      'Comprueba que ambas filas usan las mismas dos columnas.',
      'Elimina el dígito de todas las demás casillas de esas dos columnas.',
      'Prueba lo mismo con las columnas como líneas base.',
    ],
    example: {
      label: 'Cuadrícula con un rectángulo de cuatro casillas con el candidato 6 y otras tres casillas con el 6 tachado',
      caption: 'El 6 ocupa las mismas dos columnas en dos filas y forma un X-Wing. Los demás 6 de esas columnas se eliminan.',
    },
    tips: [
      'Anota un solo dígito en toda la cuadrícula antes de buscar.',
      'Un X-Wing es un pez espada de tamaño dos. El pez espada extiende la idea a tres filas.',
    ],
  },
  'xy-wing': {
    name: 'XY-Wing',
    summary: 'Un pivote y dos pinzas que obligan a un dígito común a salir de escena.',
    title: 'XY-Wing – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende el XY-Wing: un patrón de tres casillas con dos candidatos cada una que permite eliminar un dígito de las casillas que ven ambas pinzas.',
    intro: [
      'Un XY-Wing (también conocido por su nombre inglés, que es el usado en español) emplea tres casillas con exactamente dos candidatos cada una. El pivote contiene X e Y. Una pinza, que ve al pivote, contiene X y Z. La otra pinza, que también ve al pivote, contiene Y y Z.',
      'Sea cual sea el dígito que tome el pivote, una de las pinzas pasa a ser Z. Por tanto, cualquier casilla que vea a las dos pinzas no puede ser Z.',
    ],
    steps: [
      'Encuentra una casilla con exactamente dos candidatos, X e Y. Es el pivote.',
      'Encuentra una pinza que vea al pivote y tenga X y un dígito nuevo Z.',
      'Encuentra una segunda pinza que vea al pivote y tenga Y y Z.',
      'Elimina Z de toda casilla que vea a las dos pinzas.',
    ],
    example: {
      label: 'Tres casillas resaltadas con dos candidatos cada una y una cuarta casilla con el dígito 3 tachado',
      caption: 'El pivote tiene 1 y 2, y las pinzas tienen 1 y 3, y 2 y 3. Una casilla que vea a las dos pinzas no puede ser 3.',
    },
    tips: [
      'Busca primero las casillas con dos candidatos. Son los únicos pivotes y pinzas posibles.',
      'Comprueba con cuidado que las dos pinzas ven al pivote. Ver es toda la lógica del patrón.',
    ],
  },
  swordfish: {
    name: 'Pez espada',
    summary: 'Un X-Wing ampliado a tres filas y tres columnas.',
    title: 'Pez espada – Técnica de sudoku explicada | Sudoku Haven',
    description: 'Aprende el pez espada (swordfish): un patrón de tres filas para un dígito que lo elimina del resto de tres columnas.',
    intro: [
      'El pez espada (swordfish en inglés, un nombre que también se usa mucho) amplía el X-Wing a tres líneas. Para un dígito, toma tres filas donde tenga dos o tres candidatos, todos dentro de las mismas tres columnas. El dígito tiene que ocupar una casilla en cada fila, así que agotará las tres columnas.',
      'Cualquier otro candidato de ese dígito en esas columnas se puede eliminar. El patrón también funciona intercambiando filas y columnas.',
    ],
    steps: [
      'Elige un dígito y encuentra tres filas en las que tenga dos o tres casillas candidatas.',
      'Comprueba que todas esas casillas están dentro de las mismas tres columnas.',
      'Elimina el dígito de todas las demás casillas de esas tres columnas.',
      'Repite con las columnas como líneas base.',
    ],
    example: {
      label: 'Cuadrícula con seis 4 candidatos repartidos en tres filas y tres columnas y otros tres 4 tachados',
      caption: 'Tres filas contienen el 4 solo en las mismas tres columnas. Los demás 4 de esas columnas se pueden eliminar.',
    },
    tips: [
      'No hace falta que cada fila use las tres columnas. Una fila puede usar solo dos.',
      'Si no encuentras un pez espada, busca antes un X-Wing. Es mucho más frecuente.',
    ],
  },
};
