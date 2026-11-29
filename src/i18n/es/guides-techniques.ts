/**
 * Guías largas, una por técnica. Todo lo que se afirma aquí trata de cómo funciona la técnica;
 * todas las cifras de la página (con qué frecuencia la necesitan nuestros sudokus, el ejemplo resuelto)
 * se calculan al compilar a partir de la biblioteca de sudokus y nunca se escriben a mano.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Candidato único en sudoku: cómo encontrarlo',
    description:
      'Qué es un candidato único en el sudoku, cómo encontrarlo en segundos, un ejemplo resuelto con coordenadas de casilla y los errores que conviene evitar.',
    h1: 'Candidato único en sudoku',
    definition:
      'Un candidato único (naked single en inglés) es una casilla vacía del sudoku a la que solo le queda un candidato, porque todos los demás dígitos ya aparecen en su fila, columna o caja. Ese último dígito tiene que ir en la casilla. Es la técnica más básica del sudoku y la que más se usa para rellenar una cuadrícula.',
    whenToUse: [
      'La cuadrícula está casi llena alrededor de una casilla, con una fila, una columna y una caja que ya contienen varios dígitos.',
      'Acabas de colocar un dígito y quieres comprobar qué casillas vecinas ha afectado.',
      'Usas notas y una casilla se ha quedado con una sola marca de lápiz.',
      'Estás atascado con un patrón más difícil y hace rato que no repasas lo básico.',
    ],
    spot: [
      'Elige una casilla vacía, mejor una cuya fila, columna y caja ya estén muy llenas.',
      'Haz la lista de los dígitos que hay en su fila y añade los de su columna y su caja.',
      'Tacha esos dígitos del 1 al 9.',
      'Si queda exactamente un dígito, escríbelo. Si quedan dos o más, pasa a otra casilla.',
      'Tras escribir el dígito, mira las 20 casillas que comparten fila, columna o caja con él. Cada una puede haber perdido un candidato y haberse convertido en un candidato único.',
    ],
    why: [
      'El sudoku pide cada dígito exactamente una vez en cada fila, columna y caja. Una casilla ve a otras 20: ocho de su fila, ocho de su columna y cuatro más de su caja que no están ya en la fila ni en la columna. Cualquier dígito que aparezca entre esas 20 queda descartado para la casilla.',
      'Cuando se descartan ocho dígitos distintos, el noveno es el único valor legal. No hay nada que comparar ni que adivinar: lo que ya está en el tablero obliga a la casilla.',
      'Los candidatos únicos no necesitan preparación: se aplican con solo mirar el tablero. En nuestra escalera de dificultad están en lo más bajo, porque un sudoku fácil nunca necesita nada más difícil que un candidato único o un único oculto.',
      'Cuando los encuentres con soltura, la siguiente habilidad es darte cuenta de cuándo ya no queda ninguno. Ese es el momento de activar las notas y buscar únicos ocultos, y después eliminaciones como las parejas.',
    ],
    facts: { cells: '1 casilla', effect: 'Coloca un dígito' },
    compare:
      'Un candidato único mira una casilla y pregunta qué dígitos le caben todavía. Un único oculto mira una región y pregunta qué casilla puede alojar todavía un dígito. Las dos miradas encuentran el mismo tipo de jugada forzada desde direcciones opuestas, y por eso los buenos jugadores alternan entre ambas.',
    mistakes: [
      'Olvidar un dígito de la caja. Muchos revisan con cuidado la fila y la columna y se les escapa que la caja también descarta dígitos.',
      'Contar un dígito que solo es una marca de lápiz. Solo los dígitos colocados descartan a otros, nunca las notas.',
      'Escribir un dígito sin volver a comprobar tras un repaso largo. Si el tablero tiene un error anterior, un «candidato único» puede ser falso.',
      'Parar tras una sola colocación. Cada dígito nuevo puede crear el siguiente candidato único en una casilla vecina.',
    ],
    tips: [
      'Empieza por las casillas de la caja más llena. Cuantos más dígitos tiene una caja, menos candidatos le quedan a cada una de sus casillas vacías.',
      'Mira dígito a dígito además de casilla a casilla. Preguntarte dónde cabe todavía un 7 en una caja es la mirada del único oculto, y encuentra jugadas que la mirada por casillas pasa por alto.',
      'Tras colocar un dígito, revisa enseguida las 20 casillas que lo ven en lugar de volver a empezar por arriba. Los candidatos únicos suelen llegar en cadena.',
    ],
    faq: [
      {
        question: '¿Qué diferencia hay entre un candidato único y un único oculto?',
        answer:
          'Un candidato único es una casilla a la que solo le queda un candidato. Un único oculto es un dígito que tiene un solo sitio posible en una fila, columna o caja, aunque esa casilla aún tenga otros candidatos. Los dos colocan un dígito, pero se encuentran mirando cosas distintas: una casilla en el primer caso y una región en el segundo.',
      },
      {
        question: '¿Necesito marcas de lápiz para encontrar candidatos únicos?',
        answer:
          'No. Puedes encontrarlos repasando mentalmente la fila, la columna y la caja de una casilla. Las notas lo facilitan, porque una casilla con una sola marca es un candidato único a simple vista, y la opción de notas automáticas del juego las rellena por ti.',
      },
      {
        question: '¿Se puede resolver un sudoku entero solo con candidatos únicos?',
        answer:
          'Algunos muy fáciles, sí. La mayoría también necesita únicos ocultos, y los más difíciles piden técnicas de eliminación como las parejas. Nuestros sudokus fáciles están hechos para que los dos únicos siempre basten.',
      },
      {
        question: '¿Por qué el resolutor prueba primero los candidatos únicos?',
        answer:
          'Son la jugada más sencilla y nunca necesitan notas. Un resolutor que siempre da el paso más simple disponible valora cada sudoku por la técnica más difícil que de verdad necesita, y así asignamos los niveles de dificultad.',
      },
    ],
  },
  'hidden-single': {
    title: 'Único oculto en sudoku: la técnica explicada',
    description:
      'Cómo encontrar un único oculto en el sudoku: la única casilla donde aún cabe un dígito en una fila, columna o caja, con un ejemplo resuelto.',
    h1: 'Único oculto en sudoku',
    definition:
      'Un único oculto (hidden single en inglés) es un dígito que solo puede ir en una casilla de una fila, columna o caja, aunque esa casilla todavía tenga varios candidatos. Como el dígito tiene que aparecer en la región, debe ir en esa casilla. Los únicos ocultos resuelven la mayoría de los sudokus fáciles y muchos medios.',
    whenToUse: [
      'A una caja, fila o columna le falta un dígito y ya hay varias copias de ese dígito repartidas por el tablero.',
      'El repaso de candidatos únicos ya no encuentra jugadas.',
      'Tienes las notas activadas y un dígito aparece en las notas de una sola casilla dentro de una región.',
      'Quieres un repaso rápido: elige un dígito y compruébalo en las nueve cajas.',
    ],
    spot: [
      'Elige un dígito, por ejemplo el 5, y una caja que todavía no lo contenga.',
      'Busca cada 5 del tablero que comparta fila o columna con la caja. Tacha esas filas y columnas dentro de la caja.',
      'Tacha también las casillas de la caja que ya estén rellenas.',
      'Si queda exactamente una casilla vacía, el 5 va ahí. Si quedan dos o más, prueba con otra caja u otro dígito.',
      'Repite el mismo repaso con filas y columnas, que encuentra únicos ocultos que las cajas no ven.',
    ],
    why: [
      'Cada región debe contener cada dígito exactamente una vez. Si un dígito está bloqueado en todas las casillas de una región menos una, solo queda una manera de darle a la región su copia de ese dígito.',
      'La casilla puede parecer llena de otros candidatos, y por eso el único está «oculto». Esos otros candidatos no importan: una vez que el dígito está forzado ahí, la casilla es ese dígito.',
      'Los únicos ocultos son la razón principal por la que los sudokus fáciles resultan sencillos. Algunos sudokus fáciles de esta biblioteca no se pueden terminar solo con candidatos únicos, pero los dos únicos juntos terminan todos.',
      'La técnica además se adapta bien a las notas: un único oculto aparece como un dígito que figura en las notas de una sola casilla dentro de una región, y puedes buscarlo de forma sistemática, sin adivinar.',
    ],
    facts: { cells: '1 casilla de una fila, columna o caja', effect: 'Coloca un dígito' },
    compare:
      'Un candidato único parte de una casilla y descubre que solo cabe un dígito. Un único oculto parte de una región y descubre que un dígito solo cabe en una casilla. Una casilla puede ser un único oculto aunque tenga cinco candidatos, algo que un repaso de candidatos únicos nunca señalaría.',
    mistakes: [
      'Revisar solo las cajas. Las filas y las columnas esconden únicos que la vista por cajas no ve.',
      'Olvidar que un dígito colocado bloquea toda su fila y su columna dentro de la caja, no solo su propia casilla.',
      'Dar el repaso por terminado tras un solo dígito. Cada dígito se esconde en regiones distintas, así que comprueba los nueve.',
      'Confundir las marcas de lápiz. Un único oculto exige que el dígito no esté en los candidatos de ninguna otra casilla de la región, no solo que falte en tus notas.',
    ],
    tips: [
      'Empieza por las cajas. Una caja con tres o cuatro copias del dígito a su alrededor suele tener un solo hueco para él.',
      'Toma un dígito cada vez y recorre las nueve cajas antes de pasar al siguiente. Los dígitos más repetidos en el tablero son los más productivos.',
      'Si en una fila o columna solo queda una casilla vacía para un dígito, también es un único oculto. Revisa las líneas cuando el repaso de cajas se agote.',
    ],
    faq: [
      {
        question: '¿Por qué se llama único oculto?',
        answer:
          'La casilla ganadora todavía tiene varios candidatos, así que el dígito correcto está escondido entre ellos. Solo lo ves al revisar la región completa y comprobar que ninguna otra casilla admite ese dígito.',
      },
      {
        question: '¿Qué es más fácil de encontrar, un candidato único o un único oculto?',
        answer:
          'La mayoría de los jugadores encuentra antes los candidatos únicos, porque implican una sola casilla. Los únicos ocultos piden un poco más de repaso, pero son igual de fiables. Los jugadores con experiencia los buscan primero en las cajas, ya que una caja con tres o cuatro filas y columnas bloqueadas suele tener un solo hueco.',
      },
      {
        question: '¿Aparecen únicos ocultos en los sudokus difíciles?',
        answer:
          'Sí. Todos los niveles los usan, porque son la forma más barata de avanzar cuando la cuadrícula empieza a llenarse. En nuestra biblioteca, la proporción de sudokus que los necesitan se muestra en la tabla de esta página, nivel por nivel.',
      },
      {
        question: '¿Puede equivocarse un único oculto?',
        answer:
          'No, si el tablero es correcto. La técnica solo reformula una regla del sudoku. Si un único oculto contradice algo más, se escribió mal un dígito anterior, y la contradicción es una señal para revisar lo hecho.',
      },
    ],
  },
  'naked-pair': {
    title: 'Pareja desnuda en sudoku: guía paso a paso',
    description:
      'Aprende la pareja desnuda en el sudoku: dos casillas con los mismos dos candidatos. Cómo reconocerla, un ejemplo resuelto y los errores más comunes.',
    h1: 'Pareja desnuda en sudoku',
    definition:
      'Una pareja desnuda (naked pair en inglés) son dos casillas de la misma fila, columna o caja que contienen exactamente los mismos dos candidatos y nada más. Esos dos dígitos tienen que ocupar esas dos casillas, así que se pueden eliminar de todas las demás casillas de la región. Es la primera técnica de eliminación que aprende la mayoría.',
    whenToUse: [
      'Los únicos ya no funcionan y has anotado las marcas de lápiz de toda la cuadrícula.',
      'Una fila, columna o caja tiene varias casillas vacías y casi todas guardan solo dos o tres candidatos.',
      'Dos casillas de una región muestran los mismos dos dígitos y nada más.',
      'Una región con pocas casillas vacías, donde las parejas se ven mejor.',
    ],
    spot: [
      'Anota todos los candidatos de las casillas vacías, o activa las notas automáticas.',
      'Elige una fila, columna o caja y busca las casillas que tengan exactamente dos candidatos.',
      'Encuentra dos de ellas en la misma región con los mismos dos dígitos, por ejemplo 3 y 8.',
      'Quita esos dos dígitos de las notas de todas las demás casillas de la región.',
      'Comprueba si alguna casilla se ha quedado con un único candidato y busca una pareja nueva en las regiones vecinas.',
    ],
    why: [
      'Dos casillas que solo pueden contener el 3 y el 8 agotan entre ellas esos dos dígitos. Una será un 3 y la otra un 8, aunque todavía no sepas cuál es cuál.',
      'La región necesita un 3 y un 8, y la pareja ya los ha reclamado. Ninguna otra casilla de la región puede ser un 3 ni un 8, así que esos candidatos se pueden borrar sin riesgo.',
      'La pareja desnuda es la primera técnica que quita candidatos en lugar de colocar un dígito. Ese cambio de mentalidad importa: a partir de aquí, avanzar suele significar hacer las notas más pequeñas hasta que aparece un único.',
      'También introduce la idea que hay detrás de todas las técnicas de subconjuntos: si n casillas de una región solo pueden contener n dígitos entre todas, esos dígitos pertenecen a esas casillas. El trío desnudo y los subconjuntos ocultos son la misma idea con otro tamaño.',
    ],
    facts: { cells: '2 casillas de una fila, columna o caja', effect: 'Elimina 2 dígitos del resto de la región' },
    compare:
      'Una pareja desnuda se ve en las notas: dos casillas muestran los mismos dos dígitos y nada más. Una pareja oculta es su imagen invertida: dos dígitos aparecen solo en dos casillas, pero esas casillas llevan además otros candidatos. La pareja desnuda quita dígitos de otras casillas; la pareja oculta quita dígitos de las casillas de la propia pareja.',
    mistakes: [
      'Llamar pareja a dos casillas que solo comparten un dígito. Ambas deben tener exactamente los mismos dos candidatos.',
      'Incluir una casilla con tres candidatos. Una casilla de la pareja tiene dos y no más; si no, forma parte de otro patrón.',
      'Quitar los dígitos de las casillas de la propia pareja. La eliminación es solo para las demás casillas de la región.',
      'Aplicar la pareja a dos regiones que solo parecen alineadas. Las casillas deben compartir una fila, una columna o una caja.',
    ],
    tips: [
      'Busca primero en las regiones con menos casillas vacías. Las parejas se ven mejor cuando solo quedan cuatro o cinco casillas.',
      'Busca primero las casillas con dos candidatos y compara cada una con las demás casillas de dos candidatos de su fila, columna y caja.',
      'Tras cada pareja, revisa las casillas que has modificado. Una pareja desnuda suele dejar un único en la misma región.',
    ],
    faq: [
      {
        question: '¿Qué es una pareja desnuda en el sudoku?',
        answer:
          'Son dos casillas de una fila, columna o caja cuyos únicos candidatos son los mismos dos dígitos. Entre las dos tienen que usar ambos dígitos, así que puedes borrarlos de las demás casillas de la región.',
      },
      {
        question: '¿Puede una pareja desnuda estar a la vez en una caja y en una fila?',
        answer:
          'Sí. Si las dos casillas están en la misma caja y en la misma fila, la pareja funciona en ambas regiones, y puedes quitar los dos dígitos del resto de la fila y del resto de la caja.',
      },
      {
        question: '¿Qué diferencia hay entre una pareja desnuda y una pareja apuntadora?',
        answer:
          'Una pareja desnuda son dos casillas con candidatos idénticos en una región. Una pareja apuntadora es un solo dígito limitado a una línea dentro de una caja. Los nombres se parecen, pero la lógica es distinta: una trata de dos dígitos en dos casillas y la otra de un dígito en una línea.',
      },
      {
        question: '¿Necesito notas para usar las parejas desnudas?',
        answer:
          'En la práctica, sí. Las parejas son difíciles de ver sin los candidatos escritos. Activa las notas o las notas automáticas antes de empezar a buscarlas.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Pareja apuntadora en sudoku: técnica explicada',
    description:
      'Parejas y tríos apuntadores en el sudoku: si un dígito de una caja se limita a una línea, elimínalo del resto de esa línea. Con ejemplo resuelto.',
    h1: 'Pareja apuntadora en sudoku',
    definition:
      'Una pareja apuntadora (pointing pair en inglés) es un dígito cuyos únicos candidatos dentro de una caja están en una misma fila o columna. Como la caja tiene que contener ese dígito en esa línea, se puede eliminar del resto de la línea fuera de la caja. Con tres casillas en línea, el patrón se llama trío apuntador.',
    whenToUse: [
      'Los únicos se han agotado y tienes notas en el tablero.',
      'Una caja tiene un dígito cuyos candidatos están todos en una misma fila o columna de esa caja.',
      'Una fila o columna que cruza una caja tiene el mismo dígito como candidato en muchas casillas y sospechas que la caja es la responsable.',
      'Quieres una eliminación que no necesite ninguna pareja de casillas idénticas.',
    ],
    spot: [
      'Elige una caja y un dígito que todavía no esté colocado en ella.',
      'Marca todas las casillas de la caja donde ese dígito sigue siendo candidato.',
      'Comprueba si todas están en la misma fila o en la misma columna.',
      'Si es así, recorre esa línea fuera de la caja y quita el dígito de todas las demás casillas.',
      'Revisa las casillas que has cambiado por si hay nuevos únicos y repite con los demás dígitos de la caja.',
    ],
    why: [
      'La caja tiene que alojar el dígito en algún sitio, y todos los lugares posibles están en una línea. Así que, sea cual sea la casilla que se quede con el dígito, está en esa línea.',
      'La línea también necesita exactamente una copia del dígito, y la caja se la va a dar. Cualquier otra casilla de la misma línea fuera de la caja le daría una segunda copia, así que el dígito es imposible ahí.',
      'Las parejas apuntadoras y la reducción caja-línea se llaman técnicas de intersección porque funcionan donde se cruzan una caja y una línea. No necesitan parejas de casillas idénticas, solo un dígito apretado en una zona de solapamiento.',
      'Muchos sudokus medios se atascan justo aquí: las notas están completas, los únicos se acabaron y no hay ninguna pareja, pero un dígito está en una sola línea dentro de una caja. Verlo suele ser la jugada que desbloquea el resto del sudoku.',
    ],
    facts: { cells: '2–3 casillas de una caja, en una línea', effect: 'Elimina 1 dígito del resto de esa línea' },
    compare:
      'La pareja apuntadora y la reducción caja-línea son dos direcciones de la misma idea. En una pareja apuntadora, la caja limita un dígito a una línea y la eliminación ocurre a lo largo de la línea fuera de la caja. En la reducción caja-línea, la línea limita un dígito a una caja y la eliminación ocurre en la caja fuera de la línea.',
    mistakes: [
      'Quitar el dígito dentro de la caja. La eliminación se hace en la línea fuera de la caja, porque el dígito sigue teniendo su sitio en la caja.',
      'Dar el patrón por válido cuando los candidatos están en dos líneas distintas. Todas las casillas de la caja deben compartir la línea.',
      'Pasar por alto una tercera casilla. Si otra casilla de la caja también tiene el dígito, debe estar en la misma línea o el patrón no existe.',
      'Usarlo con un dígito que ya está colocado en la caja. Un dígito colocado no deja candidatos sobre los que razonar.',
    ],
    tips: [
      'Trabaja caja por caja y dígito por dígito. Para cada dígito, marca sus casillas restantes en la caja y mira si están alineadas.',
      'El mejor sitio para buscar es una caja con solo dos o tres casillas posibles para un dígito.',
      'Cuando una fila o columna esté llena de notas del mismo dígito, mira qué caja cruza. La causa suele ser una pareja apuntadora en esa caja.',
    ],
    faq: [
      {
        question: '¿Por qué se llama pareja apuntadora?',
        answer:
          'Las dos casillas candidatas de la caja «apuntan» a lo largo de su fila o columna compartida. La línea a la que apuntan es donde se hace la eliminación, fuera de la caja.',
      },
      {
        question: '¿Un trío apuntador es distinto de una pareja apuntadora?',
        answer:
          'Solo en el número de casillas. Si tres casillas de la caja comparten una línea, la lógica es exactamente la misma. Tratamos ambas como una sola técnica y la llamamos pareja apuntadora.',
      },
      {
        question: '¿Cómo se relacionan las parejas apuntadoras con la reducción caja-línea?',
        answer:
          'Son imágenes en espejo. Una pareja apuntadora empieza en una caja y elimina a lo largo de una línea. La reducción caja-línea empieza en una línea y elimina dentro de una caja. Juntas se llaman a menudo eliminación por intersección o candidatos bloqueados.',
      },
      {
        question: '¿Necesito notas para encontrar una pareja apuntadora?',
        answer:
          'Las notas ayudan mucho. Sin ellas tendrías que retener en la cabeza todos los candidatos de un dígito en la caja. Con notas, ves el dígito situado en una sola línea.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Reducción caja-línea en sudoku: técnica explicada',
    description:
      'Reducción caja-línea en el sudoku: si un dígito de una fila o columna se limita a una caja, elimínalo del resto de la caja. Con ejemplo resuelto.',
    h1: 'Reducción caja-línea en sudoku',
    definition:
      'La reducción caja-línea se aplica cuando los únicos candidatos de un dígito en una fila o columna están todos dentro de una caja. La línea tiene que poner su copia del dígito en esa caja, así que el dígito se puede eliminar de las demás casillas de la caja. Es la imagen en espejo de una pareja apuntadora.',
    whenToUse: [
      'Tienes notas en el tablero y los únicos y las parejas apuntadoras ya no producen jugadas.',
      'Una caja tiene muchos candidatos para un dígito y sospechas que una fila o columna se lo está reclamando.',
      'A una fila o columna solo le quedan dos o tres casillas para un dígito, todas dentro de una caja.',
      'Quieres limpiar una caja muy cargada sin encontrar una pareja de casillas iguales.',
    ],
    spot: [
      'Elige una fila o columna y un dígito que todavía no esté colocado en ella.',
      'Marca las casillas de esa línea donde el dígito sigue siendo candidato.',
      'Comprueba si todas están dentro de la misma caja.',
      'Si es así, quita el dígito de todas las casillas de esa caja que no estén en la línea.',
      'Revisa las casillas que has cambiado por si hay nuevos únicos y repite con los demás dígitos y líneas.',
    ],
    why: [
      'La línea necesita una copia del dígito, y todas las casillas donde podría ir están dentro de una sola caja. Así que la copia de la línea estará dentro de esa caja.',
      'Una caja contiene cada dígito exactamente una vez. Si la copia de la línea ya está en la caja, ninguna otra casilla de la caja puede tener también ese dígito. Esos candidatos del resto de la caja se pueden tachar.',
      'La reducción caja-línea suele ser la segunda del par que aprende la mayoría, porque mira el tablero desde el punto de vista de la línea. Es tan frecuente como la pareja apuntadora, y juntas desatascan muchos sudokus medios.',
      'Un buen hábito es tratarlas como una sola búsqueda. Para cada dígito, comprueba si está limitado a una línea dentro de una caja o a una caja dentro de una línea, y aplica la que encuentres.',
    ],
    facts: { cells: '2–3 casillas de una fila o columna, dentro de una caja', effect: 'Elimina 1 dígito del resto de la caja' },
    compare:
      'Las dos técnicas tratan de un dígito limitado a una zona de solapamiento entre una caja y una línea. La reducción caja-línea parte de la línea y limpia la caja. Una pareja apuntadora parte de la caja y limpia la línea. Si conoces una, puedes ver la otra cambiando la región que examinas primero.',
    mistakes: [
      'Limpiar la línea en lugar de la caja. La eliminación es en la caja, en las casillas que no están en la línea.',
      'No darse cuenta de que todos los candidatos de la línea deben estar en una sola caja. Si se reparten entre dos cajas, no se deduce nada.',
      'Leer el patrón con el dígito equivocado. Cada dígito se comprueba por separado, uno a uno.',
      'Descartar el patrón porque las casillas no son contiguas. La reducción caja-línea funciona se toquen las casillas o no.',
    ],
    tips: [
      'Elige una fila o columna y un dígito, y pregúntate cuántas casillas de la línea pueden alojarlo todavía. Dos o tres es el punto ideal.',
      'Si esas casillas están todas en una caja, el patrón existe. Fíjate en qué casillas de la caja no están en la línea.',
      'Revisa las líneas que cruzan una caja con muchas notas. Una caja cargada suele tener una línea que la reduce.',
    ],
    faq: [
      {
        question: '¿Qué es la reducción caja-línea en el sudoku?',
        answer:
          'Es una técnica en la que los candidatos de un dígito en una fila o columna están todos en una caja. Esa caja es entonces el único sitio donde la línea puede poner el dígito, así que se elimina del resto de la caja.',
      },
      {
        question: '¿La reducción caja-línea es lo mismo que una pareja apuntadora?',
        answer:
          'No, pero están muy relacionadas. Una pareja apuntadora quita un dígito de una línea fuera de una caja. La reducción caja-línea quita un dígito de una caja fuera de una línea. Algunas guías llaman a ambas «candidatos bloqueados».',
      },
      {
        question: '¿Cómo recuerdo en qué sentido funciona?',
        answer:
          'Pregúntate qué región tiene el dígito limitado. Si una caja lo limita a una línea, limpia el resto de la línea. Si una línea lo limita a una caja, limpia el resto de la caja.',
      },
      {
        question: '¿Por qué aparece esta técnica en los sudokus medios?',
        answer:
          'Necesita notas y algo de repaso, pero solo un dígito cada vez y ninguna pareja que coincida. Eso la sitúa un escalón por encima de los únicos y uno por debajo de las parejas de casillas con candidatos idénticos, que es donde la colocamos en nuestra escalera de dificultad.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Pareja oculta en sudoku: cómo funciona',
    description:
      'Cómo encontrar una pareja oculta en el sudoku: dos dígitos que solo caben en dos casillas de una región. Con ejemplo resuelto y errores frecuentes.',
    h1: 'Pareja oculta en sudoku',
    definition:
      'Una pareja oculta (hidden pair en inglés) son dos dígitos que solo pueden ir en las mismas dos casillas de una fila, columna o caja. Esas dos casillas tienen que contener esos dos dígitos, así que se pueden eliminar todos los demás candidatos que haya en ellas. Se llama oculta porque la pareja está enterrada entre otros candidatos.',
    whenToUse: [
      'Tienes notas en el tablero y no quedan únicos, parejas apuntadoras ni parejas desnudas.',
      'Dos dígitos aparecen en las notas de solo dos casillas de una región, y esas casillas también tienen otros dígitos.',
      'Una región tiene unas pocas casillas vacías y un par de dígitos que parecen repetirse siempre en los mismos sitios.',
      'Sospechas que hay una pareja desnuda pero no encuentras casillas idénticas.',
    ],
    spot: [
      'Elige una fila, columna o caja con varias casillas vacías y anota todos los candidatos.',
      'Para cada dígito que falte en la región, cuenta las casillas de la región que aún lo tienen como candidato.',
      'Busca dos dígitos que aparezcan cada uno en exactamente dos casillas, y que sean las mismas dos casillas.',
      'En esas dos casillas, borra todos los candidatos salvo los dos dígitos de la pareja.',
      'Busca nuevos únicos o parejas en las casillas que ahora tienen menos candidatos.',
    ],
    why: [
      'La región necesita una copia de cada uno de los dos dígitos, y cada dígito solo tiene esas dos casillas donde ir. Una casilla se quedará con uno de los dígitos y la otra con el otro.',
      'Las dos casillas quedan así comprometidas. Todo lo demás que figure en ellas nunca podrá colocarse ahí, así que esos candidatos sobrantes se pueden eliminar.',
      'Las parejas ocultas son el reflejo de las desnudas, y en una región con pocas casillas vacías las dos miradas se complementan. Si la región tiene seis casillas vacías, una pareja oculta entre ellas corresponde a un cuarteto desnudo en las otras cuatro, y por eso la forma oculta suele ser más fácil de ver en una región cargada.',
      'Nuestros sudokus difíciles son los primeros que necesitan esta técnica, porque exige notas completas y un recuento deliberado. Practicarla con las posiciones de ejercicio es la forma más rápida de aprender cómo es una pareja oculta en notas reales.',
    ],
    facts: { cells: '2 casillas de una fila, columna o caja', effect: 'Elimina los otros candidatos de esas 2 casillas' },
    compare:
      'Una pareja desnuda quita sus dos dígitos de las demás casillas de la región. Una pareja oculta hace lo contrario y quita todo menos la pareja de sus propias dos casillas. La pareja desnuda se ve fácilmente cuando las notas están puestas; la oculta exige contar en cuántas casillas aparece cada dígito.',
    mistakes: [
      'Confundir una pareja oculta con una desnuda. Mira qué casillas llevan candidatos extra antes de decidir dónde quitar dígitos.',
      'Aceptar dos dígitos que solo comparten una casilla. Ambos dígitos deben estar limitados a las mismas dos casillas.',
      'Quitar los dígitos de la pareja del resto de la región. La eliminación se hace dentro de las dos casillas de la pareja.',
      'Contar casillas con notas desactualizadas. Un solo candidato obsoleto puede romper el patrón o inventar uno falso.',
    ],
    tips: [
      'Cuenta, no te limites a mirar. Para cada dígito que falte en una región, cuenta las casillas que aún lo tienen y busca dígitos que aparezcan en exactamente dos casillas.',
      'Dos de esos dígitos que compartan las mismas dos casillas forman la pareja. Anótalos antes de empezar a borrar.',
      'Da la vuelta al problema si te atascas: una pareja desnuda en las demás casillas de la región suele implicar una pareja oculta en las casillas de la propia pareja.',
    ],
    faq: [
      {
        question: '¿En qué se diferencia una pareja oculta de una pareja desnuda?',
        answer:
          'En una pareja desnuda, las dos casillas solo muestran dos candidatos y quitas esos dígitos de otros sitios. En una pareja oculta, las dos casillas muestran además candidatos extra y quitas los extra. Las parejas ocultas son la vista inversa de la misma lógica.',
      },
      {
        question: '¿Existen el único oculto, la pareja oculta y el trío oculto?',
        answer:
          'Sí. Hay subconjuntos ocultos de tamaño uno, dos, tres y cuatro. El único oculto es el caso de tamaño uno, y una pareja oculta necesita dos dígitos limitados a dos casillas. Nuestras guías cubren el único oculto y la pareja oculta, además del candidato único, la pareja desnuda y el trío desnudo.',
      },
      {
        question: '¿Por qué una pareja oculta es más difícil que una desnuda?',
        answer:
          'Las casillas de una pareja desnuda parecen idénticas de un vistazo. Las de una pareja oculta llevan otros dígitos, así que tienes que contar dónde puede ir cada dígito. Ese recuento extra es la razón de que la valoremos un escalón más alto.',
      },
      {
        question: '¿Puede aparecer una pareja oculta en una caja, una fila y una columna?',
        answer:
          'Vive en la región que contiene las dos casillas. Si comparten fila y caja, el patrón vale en ambas regiones y cualquiera de las dos miradas lo encuentra.',
      },
    ],
  },
  'naked-triple': {
    title: 'Trío desnudo en sudoku: técnica explicada',
    description:
      'Qué es un trío desnudo en el sudoku: tres casillas que comparten tres candidatos. Aprende a reconocerlo con un ejemplo resuelto.',
    h1: 'Trío desnudo en sudoku',
    definition:
      'Un trío desnudo (naked triple en inglés) son tres casillas de la misma fila, columna o caja cuyos candidatos, entre todas, son solo tres dígitos. Esos tres dígitos tienen que ocupar esas tres casillas, así que se pueden eliminar de todas las demás casillas de la región. No hace falta que cada casilla tenga los tres dígitos.',
    whenToUse: [
      'Tienes notas completas en el tablero y las parejas han dejado de funcionar.',
      'Una región contiene varias casillas con dos o tres candidatos cada una, tomados de un pequeño conjunto de dígitos.',
      'Tres casillas de una región mencionan en total solo tres dígitos distintos en todas sus notas.',
      'Necesitas una eliminación en una región muy cargada y con pocas casillas vacías.',
    ],
    spot: [
      'Elige una región con al menos cinco casillas vacías y anota todos los candidatos.',
      'Haz la lista de las casillas que tienen dos o tres candidatos.',
      'Busca tres de ellas cuyos candidatos combinados sean solo tres dígitos distintos, por ejemplo 1/4, 4/7 y 1/4/7.',
      'Quita esos tres dígitos de todas las demás casillas de la región.',
      'Revisa las casillas modificadas por si hay únicos u otros patrones.',
    ],
    why: [
      'Tres casillas que entre todas solo pueden contener tres dígitos los usarán los tres. No les sobra ningún dígito, así que cada uno cae en una de las tres casillas.',
      'La región necesita una copia de cada uno de esos dígitos, y el trío ya los ha reclamado los tres. Las demás casillas de la región no pueden contener ninguno.',
      'El trío desnudo es el punto en que los patrones de marcas de lápiz dejan de ser obvios. Ya no basta con buscar dos casillas idénticas: hay que comparar varias casillas y ver que sus notas salen de una pequeña reserva común.',
      'Es además la menos frecuente de las técnicas de subconjuntos en nuestra biblioteca. La mayoría de los sudokus que necesitan eliminación usan parejas e intersecciones, y el trío solo aparece cuando un sudoku está hecho para exigirlo.',
    ],
    facts: { cells: '3 casillas de una fila, columna o caja', effect: 'Elimina 3 dígitos del resto de la región' },
    compare:
      'Un trío desnudo es la versión de tres casillas de una pareja desnuda. Es más difícil porque las casillas no tienen que ser iguales: 1/4, 4/7 y 1/4/7 forman un trío aunque no haya dos casillas idénticas. Esa forma más laxa es lo que hace que los tríos se pasen por alto con facilidad.',
    mistakes: [
      'Exigir que todas las casillas tengan los tres dígitos. Un trío válido solo necesita que los candidatos combinados sean tres dígitos.',
      'Aceptar cuatro dígitos en las tres casillas. La unión debe ser exactamente de tres dígitos.',
      'Olvidar las casillas de la región que quedan fuera del trío. La eliminación se aplica a todas ellas.',
      'Buscar en una región casi vacía. Los tríos son prácticos cuando varias casillas ya tienen pocos candidatos.',
    ],
    tips: [
      'Busca casillas con dos o tres candidatos y agrupa las que toman sus dígitos de los mismos tres números.',
      'Anota los tres dígitos en papel si hace falta. Un trío es fácil de perder de vista de memoria.',
      'Revisa las regiones con cinco o más casillas vacías. Una región con cuatro casillas vacías esconde más bien una pareja o un único.',
    ],
    faq: [
      {
        question: '¿Tiene que tener tres candidatos cada casilla de un trío desnudo?',
        answer:
          'No. Una casilla puede tener dos o tres candidatos siempre que las tres casillas juntas usen solo tres dígitos distintos. Por ejemplo, casillas con 2/5, 5/9 y 2/9 forman un trío válido.',
      },
      {
        question: '¿Con qué frecuencia aparecen los tríos desnudos?',
        answer:
          'En nuestra biblioteca son poco frecuentes en comparación con las parejas y los únicos. La proporción exacta de sudokus que usan uno se muestra en la tabla de esta página.',
      },
      {
        question: '¿Qué diferencia hay entre un trío desnudo y un trío oculto?',
        answer:
          'Un trío desnudo se ve en los candidatos de tres casillas. Un trío oculto son tres dígitos limitados a tres casillas que además tienen otros candidatos. Cubrimos la versión desnuda; la pareja oculta es la versión oculta de dos casillas.',
      },
      {
        question: '¿Puedo encontrar un trío desnudo sin notas?',
        answer:
          'Siendo realistas, no. El patrón necesita los candidatos de varias casillas a la vez, así que anótalos o usa las notas automáticas.',
      },
    ],
  },
  'x-wing': {
    title: 'X-Wing en sudoku: reglas y ejemplo',
    description:
      'Cómo funciona el X-Wing en el sudoku: un rectángulo de un dígito en dos filas y dos columnas. Ejemplo resuelto, comparación con el pez espada y preguntas.',
    h1: 'X-Wing en sudoku',
    definition:
      'Un X-Wing (ala en X) es un patrón sobre un solo dígito en cuatro casillas que forman un rectángulo. Si el dígito solo tiene dos casillas posibles en cada una de dos filas, y esas casillas comparten las mismas dos columnas, el dígito ocupa esquinas opuestas. Entonces se puede eliminar del resto de ambas columnas.',
    whenToUse: [
      'Tienes notas activadas y las técnicas más sencillas ya no encuentran jugadas.',
      'Un dígito aparece en solo dos casillas en cada una de dos filas, o en dos columnas.',
      'Las dos casillas de una fila coinciden en columnas con las dos casillas de otra fila.',
      'Estás atascado en un sudoku difícil y quieres una eliminación que no dependa de parejas de casillas.',
    ],
    spot: [
      'Elige un dígito y mira sus candidatos fila por fila.',
      'Busca una fila donde el dígito tenga exactamente dos casillas candidatas. Anota sus columnas.',
      'Busca una segunda fila donde el dígito tenga exactamente dos candidatos en esas mismas dos columnas.',
      'Las cuatro casillas forman un rectángulo. Quita el dígito de todas las demás casillas de esas dos columnas.',
      'Repite con las columnas como líneas base, lo que quita el dígito del resto de las dos filas.',
    ],
    why: [
      'Cada una de las dos filas base necesita una copia del dígito, colocada en una de sus dos casillas. Solo hay dos maneras de hacerlo sin poner dos copias en la misma columna: el dígito va en una diagonal del rectángulo o en la otra.',
      'De cualquier modo, las dos columnas reciben su copia del dígito desde el rectángulo. Ninguna otra casilla de esas columnas puede tenerlo, así que esos candidatos se eliminan.',
      'El X-Wing es la primera técnica que trabaja en toda la cuadrícula en lugar de dentro de una sola región. Las dos filas pueden estar muy separadas y las casillas no tienen que tocarse, y por eso es difícil verlo mirando el tablero y fácil encontrarlo listando candidatos.',
      'También es la puerta de entrada a la familia de los peces (fish). Cuando el X-Wing se entiende, el pez espada es la misma idea con tres líneas, y la medusa (jellyfish) con cuatro.',
    ],
    facts: { cells: '4 casillas en 2 filas y 2 columnas', effect: 'Elimina 1 dígito del resto de 2 líneas' },
    compare:
      'Un X-Wing es un pez espada de tamaño dos. Un pez espada usa tres filas y tres columnas en lugar de dos, y sus filas pueden tener dos o tres candidatos cada una. Elimina más candidatos cuando se aplica, pero es mucho más difícil de ver y aparece bastante menos.',
    mistakes: [
      'Usar filas con tres candidatos. Cada fila base debe tener exactamente dos candidatos para el dígito.',
      'Usar columnas que no coinciden. Las dos filas necesitan sus dos candidatos en las mismas dos columnas.',
      'Quitar el dígito de las propias casillas del rectángulo. La eliminación se hace en las demás casillas de las dos columnas.',
      'Olvidar la versión traspuesta. El mismo patrón funciona con columnas como líneas base y filas como líneas de cobertura.',
    ],
    tips: [
      'Elige el dígito con menos candidatos en el tablero. Los patrones de peces se ven mejor con dígitos casi colocados del todo.',
      'Para ese dígito, anota las filas donde tiene exactamente dos candidatos. Si dos de esas filas usan las mismas dos columnas, tienes un X-Wing.',
      'Haz lo mismo con las columnas. El patrón es simétrico, así que conviene comprobar las dos direcciones.',
    ],
    faq: [
      {
        question: '¿Qué es un X-Wing en el sudoku?',
        answer:
          'Un X-Wing es un rectángulo de cuatro casillas donde un dígito solo cabe en dos casillas de cada una de dos filas, y esas casillas comparten las mismas dos columnas. El dígito tiene que ocupar esquinas opuestas, así que se elimina del resto de ambas columnas.',
      },
      {
        question: '¿Por qué se llama X-Wing?',
        answer:
          'Si unes las dos diagonales posibles del rectángulo, forman una X. El dígito está en exactamente una de las dos diagonales.',
      },
      {
        question: '¿Funciona el X-Wing con columnas en lugar de filas?',
        answer:
          'Sí. Si el dígito tiene dos candidatos en cada una de dos columnas y comparten dos filas, el dígito se elimina del resto de esas dos filas.',
      },
      {
        question: '¿Qué diferencia hay entre un X-Wing y un pez espada?',
        answer:
          'Un X-Wing usa dos filas y dos columnas. Un pez espada usa tres filas y tres columnas. Comparten la misma lógica, pero el pez espada es más raro y más difícil de ver.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-Wing en sudoku: cómo encontrarlo',
    description:
      'Cómo funciona el XY-Wing en el sudoku: una casilla pivote y dos pinzas que obligan a descartar un dígito compartido. Ejemplo resuelto con coordenadas.',
    h1: 'XY-Wing en sudoku',
    definition:
      'Un XY-Wing usa tres casillas con exactamente dos candidatos cada una: un pivote con los dígitos X e Y, y dos pinzas que ven al pivote y tienen X con Z e Y con Z. Una de las pinzas tiene que ser Z, así que Z se elimina de toda casilla que vea a las dos pinzas.',
    whenToUse: [
      'Tienes notas completas y muchas casillas con exactamente dos candidatos.',
      'Los únicos, las parejas y los peces han dejado de funcionar.',
      'Una casilla bivalente ve a otras dos casillas bivalentes que comparten cada una un dígito con ella.',
      'Quieres una eliminación que funcione entre regiones distintas en lugar de dentro de una sola fila, columna o caja.',
    ],
    spot: [
      'Haz la lista de las casillas que tienen exactamente dos candidatos, llamadas casillas bivalentes.',
      'Elige una como pivote, con candidatos X e Y.',
      'Busca una casilla que vea al pivote y tenga X y Z, y otra que vea al pivote y tenga Y y Z, con el mismo Z.',
      'Busca casillas que vean a las dos pinzas y tengan Z como candidato.',
      'Quita Z de esas casillas. Si no hay ninguna, prueba con otro pivote.',
    ],
    why: [
      'El pivote es X o Y. Si es X, la pinza que tiene X y Z no puede ser X, así que se convierte en Z. Si es Y, la otra pinza no puede ser Y, así que se convierte en Z.',
      'En los dos casos una de las pinzas es Z. Una casilla que ve a las dos pinzas vería ese Z fuera cual fuera el camino del pivote, así que no puede ser Z.',
      'El XY-Wing es una cadena de razonamiento con tres eslabones: el pivote es un dígito o el otro, y cada elección fuerza el mismo dígito en una de las pinzas. Es el patrón más sencillo en el que hay que pensar en lo que debe cumplirse en cada rama.',
      'En nuestra biblioteca, el XY-Wing es la técnica que más separa los sudokus expertos de los difíciles. Aprender a encontrar casillas bivalentes con rapidez te sirve para mucho más que este patrón.',
    ],
    facts: { cells: '3 casillas: un pivote y 2 pinzas', effect: 'Elimina 1 dígito de las casillas que ven las dos pinzas' },
    compare:
      'Un X-Wing se construye con un dígito repetido en un rectángulo. Un XY-Wing se construye con tres dígitos distintos en tres casillas, y las casillas no tienen que formar un rectángulo ni compartir una región. Solo necesita casillas bivalentes, así que con notas completas es más fácil de encontrar que un patrón de peces.',
    mistakes: [
      'Elegir pinzas que no ven al pivote. Cada pinza debe compartir fila, columna o caja con el pivote.',
      'Usar pinzas con distinto dígito Z. Las dos pinzas deben compartir el mismo tercer dígito.',
      'Quitar Z de casillas que solo ven una pinza. Una casilla debe ver las dos pinzas para perder Z.',
      'Usar como pivote o pinza una casilla con tres candidatos. Las tres casillas deben ser bivalentes.',
    ],
    tips: [
      'Marca todas las casillas con exactamente dos candidatos. Si usas notas automáticas, son las casillas que muestran dos dígitos pequeños.',
      'Para cada una, mira las casillas de dos candidatos que ve. Un buen pivote ve a dos compañeras que comparten cada una un dígito con él y llevan el mismo tercer dígito.',
      'Revisa las casillas que ven a las dos pinzas. Solo esas pierden el dígito compartido.',
    ],
    faq: [
      {
        question: '¿Qué es un XY-Wing en el sudoku?',
        answer:
          'Es un patrón de tres casillas con un pivote bivalente y dos pinzas bivalentes. El pivote tiene X e Y, una pinza tiene X y Z, y la otra tiene Y y Z. Una de las pinzas tiene que ser Z, así que Z se elimina de las casillas que ven a las dos.',
      },
      {
        question: '¿Qué es un XYZ-Wing?',
        answer:
          'Un XYZ-Wing es una variante en la que el pivote tiene tres candidatos, X, Y y Z, y las pinzas tienen X con Z e Y con Z. Z se elimina de las casillas que ven al pivote y a las dos pinzas. Nuestras pistas y valoraciones de sudokus usan solo el XY-Wing, y todos los sudokus de aquí se pueden resolver sin un XYZ-Wing.',
      },
      {
        question: '¿Tiene que formar un rectángulo el XY-Wing?',
        answer:
          'No. Las tres casillas solo necesitan verse entre sí según el patrón de pivote a pinza. Pueden estar en filas, columnas y cajas distintas.',
      },
      {
        question: '¿Por qué el XY-Wing es una técnica de nivel experto?',
        answer:
          'Obliga a seguir tres dígitos distintos en tres casillas de regiones diferentes. No sigue una sola fila o columna, así que es más difícil de notar. Nuestros sudokus expertos son los que lo necesitan.',
      },
    ],
  },
  swordfish: {
    title: 'Pez espada en sudoku: reglas y ejemplo',
    description:
      'El pez espada (swordfish) del sudoku explicado: un dígito en tres filas y tres columnas. Ejemplo resuelto, comparación con el X-Wing y preguntas.',
    h1: 'Pez espada en sudoku',
    definition:
      'Un pez espada (swordfish en inglés) es un patrón sobre un solo dígito en tres filas y tres columnas. Si el dígito solo tiene dos o tres casillas posibles en cada una de tres filas, y todas caen en las mismas tres columnas, se puede eliminar del resto de esas columnas. Amplía el X-Wing de dos líneas a tres.',
    whenToUse: [
      'Tienes notas en el tablero y la búsqueda de un X-Wing no ha dado nada.',
      'Un dígito tiene dos o tres casillas candidatas en cada una de tres filas.',
      'Las casillas candidatas de esas tres filas caen, todas juntas, en solo tres columnas.',
      'Trabajas en un sudoku experto y todas las técnicas más sencillas se han agotado.',
    ],
    spot: [
      'Elige un dígito y anota las columnas de sus candidatos en cada fila.',
      'Selecciona las filas donde el dígito tiene dos o tres candidatos.',
      'Busca tres de esas filas cuyos candidatos, tomados en conjunto, caigan en solo tres columnas.',
      'Quita el dígito de todas las demás casillas de esas tres columnas.',
      'Repite con las columnas como líneas base, lo que quita el dígito del resto de las tres filas.',
    ],
    why: [
      'Cada una de las tres filas necesita una copia del dígito, y los únicos sitios que quedan están en tres columnas. Las tres filas tienen que usar las tres columnas exactamente una vez, sin compartir ninguna, porque una columna solo puede tener una copia del dígito.',
      'Así que las tres columnas reciben su copia del dígito desde estas tres filas. Ninguna otra casilla de esas columnas puede tenerlo.',
      'El pez espada es raro en la práctica: en nuestra biblioteca es la menos frecuente de las diez técnicas, y solo los sudokus expertos la usan.',
      'El razonamiento es el mismo que el del X-Wing: las líneas base agotan las líneas de cobertura, así que nada más en las líneas de cobertura puede tener el dígito. Si eso se entiende, el tamaño mayor es solo más contabilidad.',
    ],
    facts: { cells: '6–9 casillas en 3 filas y 3 columnas', effect: 'Elimina 1 dígito del resto de 3 líneas' },
    compare:
      'Un pez espada es la versión de tres líneas de un X-Wing. La lógica es idéntica, pero las filas pueden tener dos o tres candidatos cada una y no forman un rectángulo ordenado, así que el patrón es mucho más difícil de ver. Aparece bastante menos, y cuando lo hace puede eliminar varios candidatos a la vez.',
    mistakes: [
      'Exigir que cada fila tenga tres candidatos. Sirven filas con dos o tres candidatos, siempre que la unión de columnas sea de tres.',
      'Contar cuatro columnas. Si los candidatos se reparten en cuatro columnas, no hay pez espada.',
      'Quitar el dígito de las propias casillas del patrón. La eliminación se hace en las demás casillas de las tres columnas.',
      'Buscarlo antes de comprobar los X-Wings, que son más fáciles y más frecuentes.',
    ],
    tips: [
      'Comprueba primero si hay un X-Wing. Muchas posiciones que parecen un pez espada contienen un pez más pequeño que es más fácil de aplicar.',
      'Para un dígito, anota las columnas candidatas de cada fila y busca tres filas cuyas columnas, juntas, cubran solo tres columnas.',
      'Recuerda que las filas pueden tener dos o tres candidatos cada una. Un pez espada no tiene que usar las nueve casillas.',
    ],
    faq: [
      {
        question: '¿Qué es un pez espada en el sudoku?',
        answer:
          'Un pez espada es un patrón de la familia de los peces sobre un solo dígito. Cuando tres filas contienen el dígito solo en las mismas tres columnas, el dígito se puede eliminar del resto de esas columnas. El mismo patrón funciona con columnas como base y filas como cobertura.',
      },
      {
        question: '¿En qué se diferencia un pez espada de un X-Wing?',
        answer:
          'Un X-Wing usa dos filas y dos columnas. Un pez espada usa tres filas y tres columnas. La lógica es la misma, pero el pez espada es más grande, más raro y más difícil de ver.',
      },
      {
        question: '¿Por qué se llama pez espada?',
        answer:
          'El nombre viene de la familia de patrones de peces (fish) de la teoría del sudoku. El patrón de tamaño dos es el X-Wing, el de tamaño tres es el pez espada y el de tamaño cuatro es la medusa (jellyfish).',
      },
      {
        question: '¿Cómo de raro es el pez espada en nuestros sudokus?',
        answer:
          'Es la más rara de nuestras diez técnicas. La tabla de esta página muestra exactamente cuántos sudokus de cada nivel la usan, contados a partir de la biblioteca.',
      },
    ],
  },
};
