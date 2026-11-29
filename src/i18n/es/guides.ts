/**
 * Guías largas: el centro de estrategia, las diez guías de técnicas, las páginas de reglas y de resolutor,
 * el glosario, la explicación de los niveles de dificultad y los textos añadidos a «Acerca de» y a otras páginas.
 *
 * Aquí nunca se escriben cifras. Todo lo que se cuenta (cuántos sudokus necesitan una técnica, cuántos dígitos
 * iniciales tiene un nivel, los tableros de los ejemplos resueltos) se calcula a partir de la biblioteca de
 * sudokus con scripts/technique-stats.ts y se rellena en los {marcadores} al compilar.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Última actualización: {date}',
    nav: { glossary: 'Glosario', levels: 'Niveles de dificultad' },
    whenToUse: 'Cuándo usarla',
    howToSpot: 'Cómo reconocerla',
    whyItWorks: 'Por qué funciona',
    tips: 'Consejos para encontrarla más rápido',
    mistakes: 'Errores frecuentes',
    faq: 'Preguntas frecuentes',
    keepLearning: 'Sigue aprendiendo',
    compareHeading: '{technique} frente a {other}',
    dataHeading: 'Con qué frecuencia la necesitan nuestros sudokus',
    exampleHeading: 'Ejemplo resuelto sobre un tablero real',
    practiceLink: 'Ejercicios: {technique}',
    lessonLink: 'Haz la lección: {technique}',
    hubLink: 'Todas las estrategias de sudoku',
    solverLink: 'Abrir el resolutor paso a paso',
    glossaryLink: 'Glosario de sudoku',
    levelsLink: 'Cómo funcionan los niveles de dificultad',
    relatedHeading: 'Dos técnicas relacionadas',
    stepName: 'Paso {n}',
    table: {
      feature: 'Característica',
      cells: 'Casillas implicadas',
      level: 'Nivel de dificultad',
      share: 'Nuestros sudokus que la usan',
      effect: 'Qué hace',
    },
    example: {
      intro:
        'Esta es una posición real del sudoku {puzzle} de nuestra biblioteca. {filled} de las 81 casillas están rellenas y {empty} siguen vacías.',
      diagramLabel: 'Tablero del sudoku {puzzle} con el patrón de esta técnica',
      caption: 'Las casillas resaltadas forman el patrón. Los candidatos tachados son los que elimina la técnica.',
      cellsLead: 'Candidatos en las casillas que importan:',
      cellCandidates: '{cell}: {digits}',
      resultPlace: 'Resultado: en {cell} va el {digit}.',
      resultEliminate: 'Resultado: se eliminan estos candidatos: {list}.',
      eliminated: '{cell} (pierde {digits})',
    },
    data: {
      summary: 'De los {total} sudokus de nuestra biblioteca, {used} ({percent}) usan «{technique}» al menos una vez en el camino hacia la solución.',
      hardest: 'En {count} de ellos es la técnica más difícil que necesita el sudoku.',
      levelColumn: 'Nivel',
      puzzlesColumn: 'Sudokus',
      useColumn: 'La usan',
      shareColumn: 'Proporción',
      hardestColumn: 'La necesitan como la más difícil',
      note: 'Una técnica se cuenta cuando nuestro resolutor, que siempre da primero el paso más sencillo disponible, la aplica al menos una vez. Un patrón que está en el tablero pero no hace falta no se cuenta. Estas cifras se recalculan a partir de los archivos de sudokus cada vez que se compila la web.',
    },
    techniqueFooter: {
      practiceIntro: 'Pruébalo tú mismo con posiciones reales:',
      relatedIntro: 'Técnicas que combinan bien con ella:',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Estrategias de sudoku: 10 técnicas y trucos explicados',
    description:
      'Estrategias de sudoku, del candidato único al pez espada, ordenadas por dificultad. Cada técnica con ejemplo resuelto, comparación y datos reales.',
    h1: 'Estrategias de sudoku: guía completa',
    definition:
      'La estrategia del sudoku es el conjunto de técnicas lógicas que permiten rellenar todas las casillas sin adivinar. Empieza con los únicos, que colocan un dígito directamente, sigue con trucos de eliminación como las parejas y las parejas apuntadoras y termina con patrones como el X-Wing, el XY-Wing y el pez espada. Esta guía ordena las diez técnicas por dificultad.',
    whenHeading: 'Qué técnica buscar en cada momento',
    when: [
      'Una casilla o una región está casi llena: busca candidatos únicos y únicos ocultos.',
      'Estás atascado y ya has anotado las notas: busca parejas desnudas, parejas apuntadoras y reducción caja-línea.',
      'Las notas están puestas y el tablero está lleno de casillas con dos candidatos: busca parejas ocultas, tríos desnudos y el XY-Wing.',
      'Un dígito se repite en las mismas filas o columnas: busca un X-Wing y, después, un pez espada.',
    ],
    orderHeading: 'El orden de trabajo',
    order: [
      'Revisa el tablero en busca de candidatos únicos y únicos ocultos hasta que no quede ninguno.',
      'Activa las notas, o anota todos los candidatos a mano.',
      'Busca parejas apuntadoras y reducción caja-línea, que solo necesitan un dígito cada vez.',
      'Busca parejas desnudas y, después, parejas ocultas y tríos desnudos.',
      'Solo entonces busca X-Wings, XY-Wings y peces espada.',
      'Tras cada eliminación, vuelve al paso 1: puede haber aparecido un único.',
    ],
    tableHeading: 'Las diez técnicas, una al lado de otra',
    tableName: 'Técnica',
    tableLevel: 'Nivel',
    tableCells: 'Casillas implicadas',
    tableShare: 'Nuestros sudokus que la usan',
    levelIntro: 'Técnicas de este nivel:',
    mistakesHeading: 'Errores frecuentes de estrategia',
    mistakes: [
      'Adivinar en lugar de eliminar. Todos los sudokus de aquí se resuelven solo con lógica, así que nunca hace falta adivinar.',
      'Saltar a patrones avanzados antes de terminar el repaso básico. Un único olvidado cuesta más tiempo que cualquier wing.',
      'Dejar que las notas se queden desactualizadas. Un candidato obsoleto hace aparecer patrones que no existen y esconde los que sí.',
      'Confundir el nombre de una técnica con su regla. Comprueba que los dígitos y las casillas encajan de verdad antes de quitar nada.',
    ],
    faqHeading: 'Preguntas frecuentes',
    faq: [
      {
        question: '¿Cuál es la mejor estrategia para resolver un sudoku?',
        answer:
          'Busca primero los únicos, añade notas cuando se acaben y después busca eliminaciones: parejas apuntadoras y reducción caja-línea, luego parejas y tríos, y por último wings y peces. Vuelve a buscar únicos después de cada eliminación.',
      },
      {
        question: '¿Hay trucos de sudoku que funcionen siempre?',
        answer:
          'Ningún truco resuelve todos los sudokus, pero el orden importa. Revisar un dígito cada vez encuentra rápido los únicos ocultos, y las técnicas de esta página cubren todo lo que necesitan nuestros sudokus, así que ninguno exige adivinar.',
      },
      {
        question: '¿Qué técnica debo aprender después de los únicos?',
        answer:
          'Aprende a continuación la pareja apuntadora. Necesita un solo dígito cada vez, desbloquea muchos sudokus medios y te prepara para la reducción caja-línea y la pareja desnuda.',
      },
      {
        question: '¿Necesito las diez técnicas para resolver un sudoku?',
        answer:
          'No en los fáciles ni en los medios. Los fáciles solo necesitan los dos únicos, y los medios añaden parejas y trucos de líneas. Los difíciles y los expertos necesitan el resto, y la tabla de datos de esta página muestra cuántos sudokus usan cada técnica.',
      },
    ],
    practiceLink: 'Practica con ejercicios de técnicas',
    learnLink: 'Sigue las lecciones guiadas',
  },

  rules: {
    title: 'Reglas del sudoku: cómo jugar para principiantes',
    description:
      'Las reglas del sudoku en un minuto: cómo se juega, cómo encontrar tu primera jugada y un ejemplo resuelto sobre un tablero real con coordenadas.',
    h1: 'Cómo jugar al sudoku: las reglas',
    definition:
      'El sudoku se juega en una cuadrícula de 9×9 dividida en nueve cajas de 3×3. Las reglas son sencillas: rellena cada casilla vacía con un dígito del 1 al 9 para que cada fila, columna y caja contenga todos los dígitos exactamente una vez. No hace falta hacer cuentas, y cada sudoku de aquí tiene una única solución.',
    glanceHeading: 'Las reglas de un vistazo',
    glance: [
      'Cada fila contiene los dígitos del 1 al 9 exactamente una vez.',
      'Cada columna contiene los dígitos del 1 al 9 exactamente una vez.',
      'Cada caja de 3×3 contiene los dígitos del 1 al 9 exactamente una vez.',
    ],
    stepsHeading: 'Cómo encontrar tu primera jugada',
    exampleHeading: 'Tu primera jugada, sobre un tablero real',
    levelsHeading: 'Qué te exige cada nivel de dificultad',
    levelsIntro:
      'Las reglas no cambian de un nivel a otro. Lo que cambia es la técnica que necesitas y cuántos dígitos te da el sudoku para empezar.',
    levelsTable: { level: 'Nivel', techniques: 'Técnica más difícil necesaria', givens: 'Dígitos iniciales' },
    givensRange: 'de {min} a {max}',
    mistakesHeading: 'Errores frecuentes de los principiantes',
    mistakes: [
      'Adivinar. Si dudas, busca una casilla o región donde solo haya una posibilidad, o usa el botón de pista.',
      'Repetir un dígito en una caja. Muchos jugadores revisan filas y columnas y se olvidan de la caja.',
      'Tratar el sudoku como aritmética. Los dígitos son solo símbolos y las sumas no importan nunca.',
      'Escribir dígitos sin notas en un sudoku más difícil. Las marcas de lápiz son lo que hace visibles las técnicas posteriores.',
    ],
    faqExtra: [
      {
        question: '¿Tiene todo sudoku una única solución?',
        answer:
          'Uno bien construido, sí. Todos los sudokus de este sitio tienen exactamente una solución, que demostramos al generar el sudoku y comprobamos de nuevo cada vez que se compila la web.',
      },
      {
        question: '¿Hay que adivinar alguna vez en el sudoku?',
        answer:
          'Aquí no. Todos los sudokus de este sitio se pueden completar con las diez técnicas de nuestras guías de estrategia, así que nunca hace falta probar a ciegas.',
      },
    ],
    practiceLink: 'Juega un sudoku fácil',
    strategyLink: 'Aprende las técnicas que hay detrás de las pistas',
  },

  solver: {
    title: 'Resolver sudoku con explicación paso a paso',
    description:
      'Introduce cualquier sudoku y mira cómo se resuelve técnica a técnica, con cada paso explicado. Gratis, al instante y sin que nada salga de tu dispositivo.',
    h1: 'Resolver sudoku con explicación de cada paso',
    definition:
      'Un resolutor de sudokus encuentra la solución del sudoku que escribes. Este además explica cada paso: resuelve como lo haría una persona, nombrando la técnica de cada jugada, como un candidato único o un X-Wing, y mostrando exactamente qué casillas intervienen. Funciona en tu navegador, así que tu sudoku se mantiene en privado.',
    whenHeading: 'Cuándo usar el resolutor',
    when: [
      'Estás atascado con un sudoku de un libro o de un periódico y quieres entender la siguiente jugada, no solo la respuesta.',
      'Quieres comprobar que un sudoku que has escrito tiene exactamente una solución.',
      'Estás aprendiendo técnicas y quieres verlas aplicadas a una cuadrícula real.',
      'Quieres saber lo difícil que es de verdad un sudoku.',
    ],
    spotHeading: 'Cómo usarlo',
    spot: [
      'Escribe en la cuadrícula los dígitos que conoces, o pega los 81 caracteres con 0 o un punto para las casillas vacías.',
      'Pulsa Resolver. Primero se comprueba que el sudoku tiene exactamente una solución.',
      'Lee los pasos en orden. Cada uno nombra la técnica y las casillas que usa.',
      'Si solo necesitas una jugada, detente tras el primer paso y juégala tú.',
      'Si el resolutor dice que el sudoku necesita más que nuestras diez técnicas, las casillas restantes se completan mediante una búsqueda y se indican como tales.',
    ],
    exampleHeading: 'Cómo es un paso',
    compareHeading: 'Resolutor paso a paso frente a un resolutor que solo da la respuesta',
    compareTable: {
      feature: 'Pregunta',
      ours: 'Este resolutor',
      plain: 'Resolutor que solo da la respuesta',
      rows: [
        { label: 'Muestra la respuesta', ours: 'Sí', plain: 'Sí' },
        { label: 'Explica cada paso', ours: 'Sí, en lenguaje claro', plain: 'No' },
        { label: 'Nombra la técnica usada', ours: 'Sí', plain: 'No' },
        { label: 'Comprueba que el sudoku tiene una sola solución', ours: 'Sí, antes de resolver', plain: 'A veces' },
        { label: 'Avisa cuando se acaba la lógica', ours: 'Sí, los pasos de búsqueda se indican', plain: 'No' },
      ],
    },
    dataHeading: 'Las técnicas que el resolutor sabe nombrar',
    dataIntro:
      'Los {total} sudokus de nuestra biblioteca se resuelven con el resolutor paso a paso usando solo las técnicas de abajo, sin adivinar. La tabla muestra cuántos de ellos usan cada técnica al menos una vez.',
    dataTable: { technique: 'Técnica', puzzles: 'Sudokus que la usan', share: 'Proporción de la biblioteca' },
    mistakesHeading: 'Errores frecuentes al introducir un sudoku',
    mistakes: [
      'Teclear mal un dígito inicial. Un solo dígito equivocado suele hacer que el sudoku no tenga solución, y el resolutor te lo dirá.',
      'Dejarte un dígito al copiar de un periódico. Un sudoku con muy pocos dígitos iniciales puede tener muchas soluciones.',
      'Esperar una respuesta única de un sudoku con varias soluciones. El resolutor lo indica en lugar de elegir una.',
      'Introducir candidatos como si fueran dígitos iniciales. En la cuadrícula solo van los dígitos fijos, no las marcas de lápiz.',
    ],
    faqHeading: 'Preguntas frecuentes',
    faq: [
      {
        question: '¿Cómo funciona un resolutor de sudokus paso a paso?',
        answer:
          'Busca la jugada lógica más sencilla disponible, la aplica y repite. Cada jugada se nombra y se explica, así que ves el mismo razonamiento que usaría una persona y no una búsqueda por fuerza bruta.',
      },
      {
        question: '¿Se envía mi sudoku a un servidor?',
        answer:
          'No. El resolutor funciona en tu navegador y nada de lo que escribes se sube. La web no tiene servidor propio.',
      },
      {
        question: '¿Qué pasa si el sudoku no tiene solución o tiene más de una?',
        answer:
          'El resolutor lo comprueba primero. Si no hay solución, o hay más de una, te lo dice en lugar de adivinar, porque un sudoku con varias soluciones no es un sudoku bien construido.',
      },
      {
        question: '¿Puedo usar el resolutor con un sudoku de una foto?',
        answer:
          'Sí. La página para jugar cualquier sudoku puede leer en tu navegador la foto de una cuadrícula impresa, dejarte corregir cualquier dígito del que dude y después jugar el sudoku o pedir pistas.',
      },
    ],
    importLink: 'Juega cualquier sudoku desde una foto o un enlace',
    strategyLink: 'Aprende las técnicas que nombra',
  },

  glossary: {
    title: 'Glosario de sudoku: términos que todo jugador debe conocer',
    description:
      'Definiciones claras de los términos del sudoku: candidato, región, candidato único, X-Wing, casilla bivalente y más, cada una con su propio enlace.',
    h1: 'Glosario de sudoku',
    definition:
      'Este glosario define las palabras que se usan en las guías de sudoku, desde el propio tablero (casilla, fila, caja) hasta las técnicas de resolución (candidato único, X-Wing, pez espada). Cada entrada es un párrafo corto con su propio enlace, para que puedas compartir justo la definición que necesitas. Los términos que tienen una guía completa enlazan con ella.',
    jumpLabel: 'Ir a un término',
    readGuide: 'Leer la guía',
    termSetName: 'Glosario de sudoku',
    terms: [
      { id: 'cell', term: 'Casilla', definition: 'Cada uno de los 81 cuadrados de una cuadrícula de sudoku. Una casilla contiene un dígito del 1 al 9 o está vacía. Las casillas se nombran por fila y columna, así que f4c7 es la casilla de la fila 4, columna 7.' },
      { id: 'row', term: 'Fila', definition: 'Una línea horizontal de nueve casillas. Cada fila debe contener todos los dígitos del 1 al 9 exactamente una vez. Las filas se numeran del 1 al 9 de arriba abajo.' },
      { id: 'column', term: 'Columna', definition: 'Una línea vertical de nueve casillas. Cada columna debe contener todos los dígitos del 1 al 9 exactamente una vez. Las columnas se numeran del 1 al 9 de izquierda a derecha.' },
      { id: 'box', term: 'Caja', definition: 'Cada uno de los nueve cuadrados de 3×3 que forman la cuadrícula, también llamada bloque. Cada caja debe contener todos los dígitos del 1 al 9 exactamente una vez. Las cajas se numeran del 1 al 9 de izquierda a derecha y de arriba abajo.' },
      { id: 'unit', term: 'Región', definition: 'Una fila, una columna o una caja. Todas las regiones tienen nueve casillas y deben contener cada dígito una vez, y por eso casi todas las técnicas se describen como si actuaran dentro de una región. Una cuadrícula tiene 27 regiones.' },
      { id: 'peers', term: 'Casillas vinculadas', definition: 'Las casillas que comparten fila, columna o caja con una casilla dada. Cada casilla tiene 20 casillas vinculadas. Un dígito colocado en una casilla queda descartado en todas sus casillas vinculadas.' },
      { id: 'given', term: 'Dígito inicial', definition: 'Un dígito impreso en el tablero cuando empieza el sudoku, también llamado dato o pista inicial. Los dígitos iniciales no se pueden cambiar. Los sudokus fáciles suelen empezar con más, pero la dificultad la marcan las técnicas necesarias.' },
      { id: 'candidate', term: 'Candidato', definition: 'Un dígito que todavía podría ir legalmente en una casilla vacía, según los dígitos ya colocados en su fila, columna y caja. Las técnicas funcionan quitando candidatos hasta que solo queda uno.' },
      { id: 'notes', term: 'Notas', definition: 'Dígitos pequeños escritos en una casilla para anotar sus candidatos restantes, también llamados marcas de lápiz. Las notas hacen visibles las técnicas de eliminación, como las parejas y los peces. Las notas automáticas las rellenan por ti.' },
      { id: 'placement', term: 'Colocación', definition: 'Escribir un dígito definitivo en una casilla. Los únicos llevan a colocaciones, mientras que la mayoría de las demás técnicas llevan a eliminaciones que preparan una colocación posterior.' },
      { id: 'elimination', term: 'Eliminación', definition: 'Quitar un candidato de una casilla porque el dígito no puede ir ahí. La mayoría de las técnicas avanzadas no colocan dígitos directamente. Eliminan candidatos hasta que aparece un único.' },
      { id: 'naked-single', term: 'Candidato único', definition: 'Una casilla vacía a la que solo le queda un candidato. El dígito tiene que ir ahí. Es la técnica más básica y se encuentra mirando una sola casilla y las casillas vinculadas con ella.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Único oculto', definition: 'Un dígito que solo tiene una casilla posible en una fila, columna o caja. La casilla puede seguir mostrando otros candidatos, pero el dígito no tiene otro sitio donde ir en esa región.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Pareja desnuda', definition: 'Dos casillas de una región que contienen exactamente los mismos dos candidatos. Esos dígitos van en esas dos casillas, así que se eliminan de las demás casillas de la región.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Trío desnudo', definition: 'Tres casillas de una región cuyos candidatos, entre todas, son solo tres dígitos. Los tres dígitos van en esas casillas, así que se eliminan del resto de la región.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Pareja oculta', definition: 'Dos dígitos que solo pueden ir en las mismas dos casillas de una región. Esas casillas no pueden contener nada más, así que se eliminan sus otros candidatos.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Pareja apuntadora', definition: 'Un dígito cuyos candidatos en una caja están todos en una misma fila o columna. El dígito se elimina del resto de esa línea fuera de la caja. Con tres casillas se llama trío apuntador.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Reducción caja-línea', definition: 'Un dígito cuyos candidatos en una fila o columna están todos en una caja. El dígito se elimina del resto de esa caja. Es la imagen en espejo de una pareja apuntadora.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Candidatos bloqueados', definition: 'El nombre común de las parejas apuntadoras y la reducción caja-línea juntas. Un candidato está bloqueado cuando una caja y una línea se solapan de forma que el dígito tiene que estar en la zona común.' },
      { id: 'x-wing', term: 'X-Wing', definition: 'Un rectángulo de un dígito en dos filas y dos columnas. Si el dígito solo tiene dos casillas en cada una de dos filas, y comparten dos columnas, el dígito se elimina del resto de esas columnas.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Pez espada', definition: 'Un patrón de tipo pez sobre un dígito en tres filas y tres columnas. Si tres filas contienen el dígito solo en las mismas tres columnas, se elimina del resto de esas columnas. En inglés se llama swordfish.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Peces (fish)', definition: 'La familia de patrones que incluye el X-Wing (tamaño dos), el pez espada (tamaño tres) y la medusa o jellyfish (tamaño cuatro). Un pez usa un dígito, un conjunto de líneas base y el mismo número de líneas de cobertura.' },
      { id: 'xy-wing', term: 'XY-Wing', definition: 'Tres casillas de dos candidatos: un pivote con X e Y, y dos pinzas con X y Z, e Y y Z. Z se elimina de toda casilla que vea a las dos pinzas.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-Wing', definition: 'Una variante del XY-Wing en la que el pivote tiene tres candidatos, X, Y y Z. Z se elimina de las casillas que ven al pivote y a las dos pinzas. El resolutor de esta web no lo necesita.' },
      { id: 'bivalue-cell', term: 'Casilla bivalente', definition: 'Una casilla vacía con exactamente dos candidatos. Las casillas bivalentes son las piezas del XY-Wing y un buen punto de partida para buscar wings.' },
      { id: 'pivot', term: 'Pivote', definition: 'La casilla central de un XY-Wing, que contiene los dos dígitos X e Y. Cada una de las dos pinzas comparte con el pivote uno de esos dígitos.' },
      { id: 'pincer', term: 'Pinza', definition: 'Una de las dos casillas exteriores de un XY-Wing. Cada pinza ve al pivote y contiene uno de los dígitos del pivote más el dígito compartido Z.' },
      { id: 'base-line', term: 'Línea base', definition: 'En un patrón de peces, una de las filas (o columnas) que contiene el dígito en un conjunto limitado de posiciones. Las líneas base determinan a qué líneas de cobertura queda limitado el dígito.' },
      { id: 'cover-line', term: 'Línea de cobertura', definition: 'En un patrón de peces, una de las columnas (o filas) en las que caen los candidatos de las líneas base. El dígito se elimina de las líneas de cobertura fuera de las líneas base.' },
      { id: 'house', term: 'Unidad', definition: 'Otra palabra para región: una fila, una columna o una caja. Algunos autores de sudoku dicen unidad o house, y otros dicen región.' },
      { id: 'unique-solution', term: 'Solución única', definition: 'Un sudoku bien construido tiene exactamente una forma válida de completarse. Se ha demostrado que todos los sudokus de esta web la tienen, y la solución se comprueba de nuevo en cada compilación.' },
      { id: 'guessing', term: 'Adivinar', definition: 'Probar un dígito sin una razón lógica para ver qué pasa, lo que también se llama ensayo y error o bifurcación. Nuestros sudokus están hechos para que nunca haga falta adivinar.' },
      { id: 'backtracking', term: 'Retroceso (backtracking)', definition: 'Un método informático que prueba dígitos en orden y los deshace cuando fallan. Siempre encuentra la respuesta, pero no la explica en términos humanos. Solo lo usamos para demostrar que un sudoku tiene una única solución.' },
      { id: 'human-solver', term: 'Resolutor de estilo humano', definition: 'Un resolutor que aplica las técnicas que usaría una persona, dando siempre primero el paso más sencillo disponible. Lo usamos para valorar sudokus y para las pistas y el resolutor paso a paso.' },
      { id: 'difficulty-rating', term: 'Valoración de dificultad', definition: 'La técnica más difícil que necesita un sudoku. En esta web, el fácil necesita únicos, el medio añade parejas y trucos de líneas, el difícil añade parejas ocultas, tríos y X-Wing, y el experto añade XY-Wing y pez espada.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Número de dígitos iniciales', definition: 'La cantidad de dígitos iniciales con los que empieza un sudoku. Es una guía poco fiable de la dificultad, porque un sudoku con pocos dígitos iniciales puede resolverse igualmente con técnicas sencillas.' },
      { id: 'daily-puzzle', term: 'Sudoku diario', definition: 'Un sudoku cada día, igual para todos los jugadores. La dificultad sigue el día de la semana, y ganar en el día alarga tu racha.', link: '/daily/' },
      { id: 'streak', term: 'Racha', definition: 'El número de días seguidos en los que has completado el sudoku diario. Solo se guarda en tu dispositivo.' },
      { id: 'auto-notes', term: 'Notas automáticas', definition: 'Una opción del juego que rellena todos los candidatos y los mantiene al día mientras juegas. Te ahorra la contabilidad para que puedas concentrarte en detectar patrones.' },
    ],
  },

  levels: {
    title: 'Niveles de dificultad del sudoku: cómo los valoramos',
    description:
      'Cómo valora Sudoku Haven sus sudokus: fácil, medio, difícil y experto se definen por las técnicas que exigen, no por cuántos números muestran.',
    h1: 'Niveles de dificultad del sudoku',
    definition:
      'Los niveles de dificultad del sudoku indican lo difícil que es resolverlo con lógica. Aquí el nivel es la técnica más difícil que exige: el fácil solo necesita únicos, el medio añade parejas y trucos de líneas, el difícil añade parejas ocultas, tríos y X-Wing, y el experto añade XY-Wing y pez espada. Nunca depende del número de dígitos iniciales.',
    howHeading: 'Cómo recibe su valoración un sudoku',
    how: [
      'Un programa construye una cuadrícula completa y va quitando dígitos de uno en uno, conservando cada eliminación solo si el sudoku sigue teniendo exactamente una solución.',
      'Un segundo programa resuelve entonces el sudoku como lo haría una persona, usando siempre la técnica más sencilla disponible. Anota todas las técnicas que utiliza.',
      'La técnica más difícil de esa lista decide el nivel. Un sudoku que solo necesita únicos es fácil. Uno que necesita un X-Wing es difícil. Uno que necesita un pez espada o un XY-Wing es experto.',
      'Los sudokus que el resolutor no puede terminar con nuestras diez técnicas se descartan, así que ningún sudoku exige adivinar.',
    ],
    tableHeading: 'Los cuatro niveles de un vistazo',
    table: {
      level: 'Nivel',
      techniques: 'Técnicas necesarias',
      givens: 'Dígitos iniciales',
      puzzles: 'Sudokus en la biblioteca',
    },
    perLevel: {
      easy: 'Candidatos únicos y únicos ocultos',
      medium: 'Añade parejas desnudas, parejas apuntadoras y reducción caja-línea',
      hard: 'Añade parejas ocultas, tríos desnudos y el X-Wing',
      expert: 'Añade el XY-Wing y el pez espada',
    },
    givensRange: 'de {min} a {max}',
    whoHeading: 'Qué nivel te conviene',
    who: [
      'Fácil: empiezas con el sudoku, o quieres un sudoku relajado que no necesite marcas de lápiz.',
      'Medio: conoces las reglas y los dos únicos, y quieres empezar a usar notas y eliminaciones.',
      'Difícil: te manejas bien con las parejas y quieres conocer las parejas ocultas, los tríos y los X-Wing.',
      'Experto: disfrutas con las cadenas largas de lógica y te gusta buscar wings y peces.',
    ],
    notHeading: 'Lo que no decide el nivel',
    not: [
      'El número de dígitos iniciales por sí solo. Nuestros sudokus fáciles empiezan, de media, con más dígitos, pero el nivel sale de las técnicas que necesita el sudoku, no de lo llena que parezca la cuadrícula.',
      'Cuánto se tarda en resolverlo. El tiempo depende tanto de ti como del sudoku.',
      'La simetría o el aspecto. Una cuadrícula de aspecto ordenado no es una más fácil.',
    ],
    faqHeading: 'Preguntas frecuentes',
    faq: [
      {
        question: '¿Cómo decide Sudoku Haven si un sudoku es fácil o difícil?',
        answer:
          'Un resolutor que se comporta como una persona resuelve cada sudoku y anota la técnica más difícil que necesita. Esa técnica decide el nivel, así que la valoración de un sudoku te dice qué necesitarás saber, no cuántos números hay impresos.',
      },
      {
        question: '¿Necesita adivinar alguna vez un sudoku difícil?',
        answer:
          'No. Los sudokus que el resolutor no puede terminar con nuestras diez técnicas con nombre se descartan al generarlos, y la comprobación se repite cada vez que se compila la web.',
      },
      {
        question: '¿Por qué no valoráis por el número de dígitos iniciales?',
        answer:
          'El número de dígitos iniciales es, en general, un indicador poco fiable: sudokus con la misma cantidad pueden diferir mucho en las técnicas que necesitan. Valorar por técnica es una guía más honesta de cómo se siente resolverlos.',
      },
      {
        question: '¿Puedo ver qué técnicas necesita un sudoku?',
        answer:
          'Sí. Cada página de juego tiene una lista plegada de «Técnicas que necesita este sudoku». Está plegada por defecto porque es un spoiler.',
      },
    ],
    strategyLink: 'Aprende las técnicas que hay detrás de cada nivel',
  },

  about: {
    whoHeading: 'Quién hace esta web',
    who: [
      'Sudoku Haven es un proyecto independiente. No lo gestiona ninguna editorial ni red publicitaria, y las guías, el generador de sudokus y la propia web se construyen juntos en un solo proyecto.',
      'La web no tiene cuentas, ni analítica, ni scripts de publicidad. Todo funciona en tu navegador y las páginas son simples archivos estáticos.',
    ],
    guaranteeHeading: 'La garantía de no adivinar',
    guarantee: [
      'Todos los sudokus se pueden terminar usando solo las diez técnicas con nombre de nuestras guías de estrategia, así que ninguno necesita ensayo y error. Un resolutor que aplica esas técnicas se ejecuta sobre toda la biblioteca cada vez que se compila la web, y la compilación se detiene si falla un solo sudoku.',
      'En la última comprobación se revisaron {total} sudokus, y los {solved} se terminaron solo con lógica.',
    ],
    contactHeading: 'Contacto',
    contact: 'Las preguntas, correcciones e ideas son bienvenidas. La mejor forma de ponerte en contacto con nosotros es {link} en la página de nuestro proyecto.',
    contactLinkText: 'abrir una incidencia',
    contactLabel: 'Contacto',
  },

  extras: {
    kids: [
      {
        heading: 'Por qué el sudoku es bueno para los niños',
        paragraphs: [
          'El sudoku para niños es una introducción suave al pensamiento lógico. El tablero de 4×4 tiene solo cuatro dígitos y cuatro cajas pequeñas, así que un niño puede ver el sudoku entero de una vez. El de 6×6 añade un poco más que tener en cuenta y es un buen siguiente paso.',
          'No hace falta leer ni hacer cuentas. Los niños solo colocan cada número de modo que no se repita en una fila, columna o caja. Cuando un número no encaja, el juego explica por qué con palabras sencillas en lugar de marcarlo como equivocado.',
        ],
      },
      {
        heading: 'Consejos para padres y profesores',
        paragraphs: [
          'Deja que tu hijo empiece con el tablero de 4×4 y busque una casilla donde solo quepa un número. Pídele que explique cómo lo sabe, porque decir la razón en voz alta es donde ocurre el aprendizaje. No hay cronómetro, así que no hay presión por ir deprisa.',
          'Cuando los tableros de 4×4 le parezcan fáciles, pasad al de 6×6. Si le gusta, el juego completo de 9×9 empieza con el nivel fácil y la guía de cómo jugar.',
        ],
      },
    ],
    printable: [
      {
        heading: 'Cómo funcionan los sudokus para imprimir',
        paragraphs: [
          'Las hojas de sudoku para imprimir están hechas para verse claras en papel: dígitos grandes, líneas gruesas en las cajas y mucho espacio para las marcas de lápiz. Puedes elegir cuántos sudokus van en cada página, de uno grande a seis pequeños, e imprimir las soluciones por separado.',
          'Cada nivel tiene un paquete semanal de doce sudokus que cambia cada semana, y la página crea una hoja personalizada de sudokus aleatorios cuando quieras. Todos tienen exactamente una solución y no exigen adivinar, igual que los sudokus que juegas en pantalla.',
        ],
      },
      {
        heading: 'Consejos para imprimir',
        paragraphs: [
          'Usa el cuadro de impresión del navegador y elige «Ajustar a la página» o una escala del 100 %. Desactiva los encabezados y pies de página para obtener una hoja limpia. La impresión en blanco y negro funciona bien, porque el diseño no depende del color.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: '¿Es lo mismo «sudoko» que sudoku?',
      answer:
        'Sí. Es el mismo juego, solo que escrito de otra forma, y quien lo busca así encuentra el mismo sudoku. Es el puzle de números de 9×9 en el que cada fila, columna y caja contiene los dígitos del 1 al 9 una sola vez.',
    },
  },
};
