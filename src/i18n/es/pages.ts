export const pages = {
  home: {
    title: 'Sudoku online gratis – Juega sin registro | Sudoku Toki',
    description:
      'Juega al sudoku online gratis con un tablero nuevo cada vez: notas, pistas, sudoku diario y cuatro niveles. Sin registro y también sin conexión.',
    h1: 'Juega al sudoku gratis online',
    lead: 'Juega al sudoku online gratis: tienes un tablero de nivel medio listo. Elige una casilla, escribe un dígito y comprueba hasta dónde te lleva la lógica.',
    sections: [
      {
        heading: 'Un sitio tranquilo para jugar al sudoku',
        paragraphs: [
          'Sudoku Toki te ofrece un tablero limpio, un arranque rápido y nada que te estorbe. El sudoku de arriba es de nivel medio, un buen punto intermedio si ya conoces las reglas pero quieres pensar un poco. Cuando termines, pulsa Nuevo sudoku para seguir: en cada nivel te esperan miles.',
          'Todos los sudokus tienen una única solución y se resuelven solo con lógica, así que nunca hace falta adivinar. Si te atascas, el botón Pista rellena una casilla correcta y te dice qué técnica la encuentra. Así la pista es una pequeña lección y no un spoiler.',
        ],
      },
      {
        heading: 'Hecho para móviles y teclados',
        paragraphs: [
          'Toca una casilla y usa el teclado numérico, que te indica cuántas veces te falta cada dígito. Si juegas con teclado, mueve la selección con las flechas, escribe los dígitos con el teclado y activa las notas con la tecla N. La partida se guarda sola, de modo que puedes cerrar la pestaña y seguir más tarde, incluso sin conexión.',
        ],
      },
      {
        heading: 'Encuentra tu nivel',
        paragraphs: [
          '¿Empiezas ahora? Prueba el nivel fácil y lee la guía de cómo jugar. ¿Buscas un reto? Los sudokus difíciles y expertos piden patrones como el X-Wing o el XY-Wing, todos explicados en las guías de estrategia. ¿Prefieres un reto compartido? El sudoku diario de hoy es el mismo para todo el mundo.',
        ],
      },
    ],
    faq: [
      {
        question: '¿Sudoku Toki es de verdad gratis?',
        answer: 'Sí. No hay cuentas, ni muros de pago, ni límite en el número de sudokus que puedes jugar.',
      },
      {
        question: '¿Puedo jugar sin conexión a internet?',
        answer: 'Sí. Cuando la web ya ha cargado puedes instalarla como una app y seguir jugando los sudokus que ya hayas descargado.',
      },
      {
        question: '¿Se pueden resolver siempre con lógica?',
        answer: 'Sí. Cada sudoku tiene una sola solución y su nivel se calcula por las técnicas que necesita, no por cuántos números muestra.',
      },
      {
        question: '¿Dónde se guarda mi progreso?',
        answer: 'Solo en tu navegador, en tu dispositivo. No se envía nada a ningún servidor.',
      },
    ],
  },
  levels: {
    easy: {
      title: 'Sudoku fácil – Juega gratis online | Sudoku Toki',
      description:
        'Juega al sudoku fácil online y gratis. Tableros para principiantes que solo piden técnicas básicas, con notas, pistas y guardado automático.',
      h1: 'Sudoku fácil',
      lead: 'Sudoku fácil para empezar: tableros amables que solo necesitan las dos técnicas básicas, el candidato único y el único oculto.',
      sections: [
        {
          heading: '¿Qué hace fácil a un sudoku?',
          paragraphs: [
            'Un sudoku fácil se termina solo con candidatos únicos y únicos ocultos. Un candidato único es una casilla donde ya solo cabe un dígito. Un único oculto es un dígito que tiene un solo sitio posible en una fila, columna o caja. Si reconoces esos dos patrones, puedes resolver todos los sudokus de esta página.',
            'Valoramos los sudokus por las técnicas que exigen, no por cuántos números hay impresos. Los fáciles además empiezan con muchos dígitos iniciales, así que siempre tienes una jugada esperándote.',
          ],
        },
        {
          heading: 'Consejos para principiantes',
          paragraphs: [
            'Revisa un dígito cada vez. Mira dónde está ya un 5 y descarta el resto de su fila, columna y caja. Los huecos que quedan suelen señalar una sola casilla. Si quieres ver la lógica explicada, pulsa Pista y lee el nombre de la técnica que aparece.',
          ],
        },
      ],
      faq: [
        {
          question: '¿Los sudokus fáciles obligan a adivinar alguna vez?',
          answer: 'Nunca. Todos se completan con candidatos únicos y únicos ocultos.',
        },
        {
          question: '¿Conviene usar notas en los fáciles?',
          answer: 'No es obligatorio, pero las notas ayudan a ver los únicos ocultos. Actívalas con el botón Notas o con la tecla N.',
        },
        {
          question: '¿Cuánto se tarda en uno fácil?',
          answer: 'La mayoría termina entre cinco y quince minutos. El cronómetro y tu mejor tiempo se guardan en tu dispositivo.',
        },
      ],
    },
    medium: {
      title: 'Sudoku medio – Juega gratis online | Sudoku Toki',
      description:
        'Juega al sudoku medio online y gratis. Tableros que piden parejas desnudas, parejas apuntadoras y reducción caja-línea, con notas, pistas y guardado.',
      h1: 'Sudoku medio',
      lead: 'Sudoku medio: un paso más allá de lo básico. Los únicos ya no bastan, así que las notas empiezan a dar resultado.',
      sections: [
        {
          heading: 'Qué esperar',
          paragraphs: [
            'En los sudokus de nivel medio llega un momento en que los candidatos únicos se acaban. Para seguir necesitas una de tres técnicas: parejas desnudas, parejas apuntadoras o reducción caja-línea. Cada una elimina candidatos de tus notas hasta que vuelve a aparecer un único.',
            'Este es el nivel en el que las notas dejan de ser opcionales. Anota los candidatos de una región, busca dos casillas que compartan los mismos dos dígitos y el tablero empezará a abrirse.',
          ],
        },
        {
          heading: 'Una buena forma de mejorar',
          paragraphs: [
            'Si un sudoku medio se atasca, revisa cada caja en busca de un dígito limitado a una sola fila o columna. Eso es una pareja apuntadora y borra ese dígito del resto de la línea. Las guías de estrategia muestran cada patrón con un diagrama.',
            'No tengas prisa por colocar un dígito solo porque parezca probable. En este nivel una corazonada suele ser el inicio de un error, mientras que una eliminación lenta y cuidadosa casi siempre acierta.',
          ],
        },
      ],
      faq: [
        {
          question: '¿Qué técnicas usan los sudokus medios?',
          answer: 'Parejas desnudas, parejas apuntadoras y reducción caja-línea, además de los candidatos únicos y únicos ocultos.',
        },
        {
          question: '¿Por qué este me ha parecido más difícil que el medio anterior?',
          answer: 'La dificultad depende de qué técnica hace falta y de lo larga que sea la cadena de razonamiento, así que hay cierta variación natural.',
        },
        {
          question: '¿Puedo pedir una pista sin destripar el sudoku?',
          answer: 'El botón Pista rellena una casilla y te dice la técnica, así aprendes el patrón para la próxima vez.',
        },
      ],
    },
    hard: {
      title: 'Sudoku difícil – Retos gratis online | Sudoku Toki',
      description:
        'Juega al sudoku difícil online y gratis. Tableros que exigen parejas ocultas, tríos desnudos y X-Wing, con notas, deshacer, pistas y guardado automático.',
      h1: 'Sudoku difícil',
      lead: 'Sudoku difícil para quien ya domina lo básico. Prepárate para parejas ocultas, tríos desnudos y X-Wing.',
      sections: [
        {
          heading: 'Las técnicas que necesitarás',
          paragraphs: [
            'Los sudokus difíciles exigen al menos uno de tres patrones avanzados: parejas ocultas, tríos desnudos o el X-Wing. No se trata de adivinar, sino de leer los candidatos con más cuidado de lo que el tablero parece pedir.',
            'El X-Wing es el que más sorprende. Cuando un dígito solo puede ir en dos columnas en cada una de dos filas, ese dígito ocupa las esquinas de un rectángulo y todas las demás casillas de esas columnas pueden descartarlo.',
          ],
        },
        {
          heading: 'Cómo mantener el orden',
          paragraphs: [
            'Trabaja con las notas completas y actualízalas tras cada dígito colocado. Deshacer está ahí por si un patrón resulta ser una lectura equivocada. Si de verdad te atascas, una pista solo te cuesta un poco de orgullo y te muestra qué técnica aplicar.',
            'Los sudokus difíciles suelen premiar la paciencia antes que la velocidad. Aparta la vista un minuto, vuelve y mira un dígito distinto del que te obsesionaba. Con ojos frescos se descubre un X-Wing mucho antes que con ojos cansados.',
          ],
        },
      ],
      faq: [
        {
          question: '¿Es justo un sudoku difícil?',
          answer: 'Sí. Cada uno tiene una única solución a la que se llega con lógica. Nunca tienes que adivinar.',
        },
        {
          question: '¿Qué diferencia hay entre difícil y experto?',
          answer: 'El difícil llega hasta el X-Wing. El experto necesita pez espada, XY-Wing o algo todavía más profundo.',
        },
        {
          question: '¿Dónde puedo aprender el X-Wing?',
          answer: 'La sección de estrategia tiene una guía con diagrama para cada técnica que usa esta web, incluido el X-Wing.',
        },
      ],
    },
    expert: {
      title: 'Sudoku experto – Los más difíciles | Sudoku Toki',
      description:
        'Juega al sudoku experto online y gratis. Los tableros más duros, con pez espada, XY-Wing y lógica aún más profunda. Pistas, notas y progreso guardado.',
      h1: 'Sudoku experto',
      lead: 'Sudoku experto: los tableros más duros de la web. Pez espada, XY-Wing y una lógica que llega todavía más lejos.',
      sections: [
        {
          heading: 'Pensado para resolutores pacientes',
          paragraphs: [
            'Los sudokus expertos pueden exigir pez espada, XY-Wing o cadenas de razonamiento que van más allá de las técnicas de nuestras guías. Muchos tienen apenas unos pocos dígitos más que el mínimo, y una sola nota equivocada puede despistarte durante mucho rato.',
            'Cuenta con media hora o más. Es lo normal, y el cronómetro se detiene cuando necesitas un descanso.',
          ],
        },
        {
          heading: 'Cuando te topes con un muro',
          paragraphs: [
            'Antes de buscar nada exótico, compara tus notas con el tablero, porque la mayoría de los bloqueos vienen de una eliminación que se pasó por alto. Si sigues atascado, pulsa Pista. En las posiciones más duras puede decir Lógica avanzada, lo que significa que ninguna técnica con nombre de nuestra lista encuentra la siguiente casilla.',
            'Terminar un sudoku experto sin una sola pista es un verdadero logro, así que no te desanimes si necesitas una o dos. Cada pista te enseña un patrón que podrás buscar la próxima vez.',
          ],
        },
      ],
      faq: [
        {
          question: '¿Seguro que los sudokus expertos tienen una única solución?',
          answer: 'Sí. Antes de publicarse, se verifica que cada sudoku tenga exactamente una solución.',
        },
        {
          question: '¿Qué significa Lógica avanzada en una pista?',
          answer: 'Que ninguna de las diez técnicas de nuestras guías encuentra la siguiente jugada, así que la pista simplemente descubre una casilla correcta.',
        },
        {
          question: '¿Puedo pausar una partida de nivel experto?',
          answer: 'Sí. La pausa detiene el reloj y oculta el tablero, y la partida se guarda si te marchas.',
        },
      ],
    },
  },
  daily: {
    title: 'Sudoku diario – El reto de hoy | Sudoku Toki',
    description:
      'El sudoku diario gratis de hoy, el mismo para todos los jugadores. Mantén tu racha y consulta el archivo de sudokus diarios anteriores.',
    h1: 'Sudoku diario',
    lead: 'El sudoku diario es un sudoku al día, igual para todos. Resuélvelo el mismo día para alargar tu racha.',
    sections: [
      {
        heading: 'Cómo funciona el sudoku diario',
        paragraphs: [
          'Cada día a medianoche UTC aparece un sudoku nuevo. Todo el mundo recibe el mismo, y la dificultad sigue los días de la semana: suave el lunes y el martes, más duro hacia el fin de semana, con el sábado reservado para un sudoku experto.',
          'Si lo resuelves antes de que acabe el día UTC, tu racha diaria sube una unidad. Si te saltas un día, la racha vuelve a empezar, pero tu mejor racha siempre queda guardada en tus estadísticas.',
        ],
      },
      {
        heading: 'Ponte al día con los días perdidos',
        paragraphs: [
          'Todos los sudokus de los últimos noventa días se conservan en el archivo, debajo del tablero. Los del archivo nunca cambian, así que puedes comparar tiempos con tus amigos y ver quién resolvió antes la misma cuadrícula. No cuentan para la racha.',
          'Cuando ganes, puedes copiar tu resultado con el botón Compartir y enviar tu tiempo a tus amigos sin crear ninguna cuenta. Nada de tu partida se sube a ningún sitio.',
        ],
      },
    ],
    faq: [
      {
        question: '¿Cuándo cambia el sudoku diario?',
        answer: 'A las 00:00 UTC de cada día, en el mismo instante para todos los jugadores.',
      },
      {
        question: '¿El archivo afecta a mi racha?',
        answer: 'No. Solo el sudoku del día UTC actual alarga la racha.',
      },
      {
        question: '¿Por qué he perdido mi racha?',
        answer: 'La racha se reinicia cuando pasa un día entero sin victoria. Tu mejor racha sigue guardada en tu dispositivo.',
      },
    ],
  },
  archive: {
    title: 'Sudoku diario del {date} | Sudoku Toki',
    description:
      'Juega al sudoku diario de nivel {difficulty} del {date}: gratis, con notas, pistas y guardado, con la misma cuadrícula de ese día.',
    h1: 'Sudoku diario del {date}',
    lead: 'El sudoku de nivel {difficulty} del {weekday}. Los sudokus del archivo nunca cambian.',
    previous: '← Día anterior',
    next: 'Día siguiente →',
    backToToday: 'Volver al sudoku de hoy',
    nearbyHeading: 'Días cercanos',
    levelTechniques: {
      easy: 'se resuelve solo con candidatos únicos y únicos ocultos',
      medium: 'necesita parejas desnudas, parejas apuntadoras o reducción caja-línea',
      hard: 'necesita parejas ocultas, tríos desnudos o un X-Wing',
      expert: 'necesita un pez espada, un XY-Wing o una lógica todavía más profunda',
    },
    levelTips: {
      easy: 'Revisa un dígito cada vez y descarta su fila, columna y caja. Las casillas que quedan son tus próximas jugadas.',
      medium: 'Anota los candidatos de una caja entera y busca dos casillas con los mismos dos candidatos.',
      hard: 'Mantén las notas completas y actualízalas tras cada dígito. Patrones como el X-Wing solo se ven con candidatos limpios.',
      expert: 'Compara tus notas con el tablero antes de buscar nada exótico, porque la mayoría de los bloqueos vienen de una eliminación olvidada.',
    },
    sections: [
      {
        heading: 'Sobre este sudoku',
        paragraphs: [
          'Este es el sudoku diario de nivel {difficulty} del {weekday}, {date}. Todos los jugadores vieron la misma cuadrícula ese día y no cambia nunca, así que el archivo es un buen sitio para comparar tu tiempo con el de tus amigos.',
          'Empieza con {clues} dígitos iniciales y tiene exactamente una solución. La dificultad la marcan las técnicas que necesita el sudoku, no la cantidad de dígitos iniciales. En este caso, {technique}.',
        ],
      },
      {
        heading: 'Cómo funciona el archivo diario',
        paragraphs: [
          'Aquí se conservan los últimos {days} sudokus diarios. Si terminas uno, se anota en tus estadísticas de su nivel, pero no alarga tu racha diaria. Eso solo lo hace el sudoku del día UTC actual.',
          'Usa los enlaces de anterior y siguiente para moverte por los días, o vuelve al sudoku de hoy para mantener viva tu racha.',
        ],
      },
      {
        heading: 'Un consejo para este nivel',
        paragraphs: ['{tip} Si te atascas, el botón Pista rellena una casilla correcta y te dice qué técnica hay detrás.'],
      },
    ],
    faq: [
      {
        question: '¿Es este el mismo sudoku que tuvo todo el mundo el {date}?',
        answer: 'Sí. Los sudokus diarios se eligen solo por la fecha, así que todos los jugadores recibieron exactamente esta cuadrícula.',
      },
      {
        question: '¿Resolverlo cuenta para mi racha?',
        answer: 'No. Solo el sudoku del día UTC actual alarga la racha, aunque tu tiempo sí cuenta en tus estadísticas.',
      },
      {
        question: '¿Qué dificultad tiene este?',
        answer: 'Es de nivel {difficulty}, lo que significa que {technique}.',
      },
    ],
  },
  solver: {
    title: 'Resolver sudoku – Solución paso a paso | Sudoku Toki',
    description:
      'Introduce cualquier sudoku y obtén la solución con la explicación paso a paso de cada técnica usada. Gratis, al instante y privado.',
    h1: 'Resolver sudoku',
    lead: 'Escribe cualquier sudoku y mira cómo se resuelve, técnica a técnica.',
    intro: [
      'Escribe los dígitos que conoces y pulsa Resolver. Primero se comprueba que tu sudoku tiene exactamente una solución y después se recorre como lo haría una persona, nombrando cada técnica que se usa.',
      'Si el sudoku necesita una lógica más allá de nuestras diez técnicas, las casillas restantes se completan mediante una búsqueda y se indican claramente como tales.',
    ],
    labels: {
      gridLabel: 'Cuadrícula para introducir el sudoku',
      cellLabel: 'Fila {row}, columna {col}',
      solve: 'Resolver',
      clear: 'Borrar todo',
      example: 'Cargar ejemplo',
      importLabel: 'Pega un sudoku como 81 caracteres',
      importButton: 'Importar',
      importError: 'Pega exactamente 81 caracteres: del 1 al 9 para los dígitos y 0 o un punto para los huecos.',
      invalid: 'Algunos dígitos incumplen las reglas: el mismo dígito aparece dos veces en una fila, columna o caja.',
      noSolution: 'Este sudoku no tiene solución. Revisa los dígitos que has escrito.',
      multiple: 'Este sudoku tiene más de una solución. Abajo se muestra una de ellas.',
      solved: 'Resuelto. Aquí tienes la solución y los pasos.',
      solutionHeading: 'Solución',
      stepsHeading: 'Pasos',
      searchStep: '{count, plural, one {La casilla restante se rellenó} other {Las # casillas restantes se rellenaron}} por búsqueda porque no se aplica ninguna técnica de la lista.',
      stepPlace: '{technique}: en la fila {row}, columna {col} va el {digit}.',
      stepEliminate: '{technique}: elimina {digits} de {cells}.',
      stepCount: '{count, plural, one {# paso} other {# pasos}}',
      showAll: 'Mostrar todos los pasos',
      showFewer: 'Mostrar menos pasos',
      given: 'Inicial',
      found: 'Resuelto',
      cellsList: 'f{row}c{col}',
    },
  },
  printable: {
    title: 'Sudoku para imprimir – Hojas gratis | Sudoku Toki',
    description:
      'Imprime sudokus gratis de cualquier dificultad. Elige el nivel y cuántos sudokus quieres por página, con las soluciones en una página aparte.',
    h1: 'Sudoku para imprimir',
    lead: 'Sudoku para imprimir en cuatro niveles: elige un nivel, decide cuántos sudokus quieres e imprime una hoja limpia.',
    intro: [
      'Cada hoja está pensada para papel A4 y Carta, con cuadrículas grandes y de alto contraste. Activa la opción de soluciones para imprimir una página de respuestas después de los sudokus.',
    ],
    labels: {
      difficulty: 'Dificultad',
      count: 'Número de sudokus',
      solutions: 'Incluir página de soluciones',
      generate: 'Crear hoja',
      print: 'Imprimir',
      loading: 'Cargando sudokus…',
      error: 'No se pudieron cargar los sudokus. Revisa tu conexión e inténtalo de nuevo.',
      puzzleTitle: 'Sudoku {number}',
      solutionsTitle: 'Soluciones',
      sheetHeading: '{site} · {difficulty}',
      gridLabel: 'Sudoku {number}',
    },
  },
  about: {
    title: 'Acerca de nosotros | Sudoku Toki',
    description: 'Por qué existe Sudoku Toki, cómo se crean y se valoran sus sudokus y qué hace (y qué no hace) con tus datos.',
    h1: 'Acerca de Sudoku Toki',
    sections: [
      {
        heading: 'Qué es este sitio',
        paragraphs: [
          'Sudoku Toki es una web de sudoku rápida y gratuita. No tiene cuentas, ni ventanas emergentes, ni esperas para cargar un sudoku. Todo funciona en tu navegador y las páginas son simples archivos estáticos.',
        ],
      },
      {
        heading: 'Cómo se crean los sudokus',
        paragraphs: [
          'Cada sudoku se generó de antemano con un programa que va quitando dígitos de una cuadrícula completa, uno a uno, y solo conserva una eliminación si el sudoku sigue teniendo exactamente una solución. Después, un segundo programa valora cada sudoku resolviéndolo como lo haría una persona y anotando la técnica más difícil que necesitó.',
          'Por eso el nivel de un sudoku te dice qué tendrás que saber, y no solo con cuántos números empiezas. La biblioteca contiene dos mil sudokus para cada uno de los cuatro niveles.',
        ],
      },
      {
        heading: 'Idiomas y accesibilidad',
        paragraphs: [
          'La web está disponible en inglés, japonés, alemán, francés y español, y cada versión está escrita para sus lectores nativos en lugar de traducida palabra por palabra. El tablero se puede jugar por completo con el teclado, y cada casilla anuncia su fila, columna y valor a los lectores de pantalla.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Política de privacidad | Sudoku Toki',
    description: 'Cómo trata los datos Sudoku Toki: qué se queda en tu dispositivo, cómo funcionan los anuncios de Google AdSense y las cookies, y tus opciones.',
    h1: 'Política de privacidad',
    updated: 'Última actualización: 1 de diciembre de 2026',
    sections: [
      {
        heading: 'La versión corta',
        paragraphs: [
          'Sudoku Toki no tiene cuentas ni te pide nunca datos personales, y tus partidas se quedan en tu navegador. Para mantener la web gratuita mostramos anuncios de Google AdSense y usamos Google Tag Manager para medir el uso de forma anónima. Estos servicios de Google pueden usar cookies y tecnologías similares, como se explica más abajo.',
        ],
      },
      {
        heading: 'Qué se guarda en tu dispositivo',
        paragraphs: [
          'Para guardar tu partida y tus estadísticas, la web usa el almacenamiento local de tu navegador. Eso incluye el sudoku en curso, las notas, el cronómetro, los mejores tiempos, las victorias, la racha diaria y el tema que hayas elegido. Estos datos nunca salen de tu dispositivo, y puedes borrarlos cuando quieras eliminando los datos del sitio en tu navegador.',
          'Si tu navegador bloquea el almacenamiento local, el juego sigue funcionando, pero el progreso se pierde al cerrar la página.',
        ],
      },
      {
        heading: 'Uso sin conexión',
        paragraphs: [
          'La web se puede instalar como una app. Para ello, tu navegador guarda en su caché una copia de las páginas y de los archivos de sudokus que has abierto, para que funcionen sin conexión.',
        ],
      },
      {
        heading: 'Alojamiento',
        paragraphs: [
          'La web está alojada en Vercel. Como cualquier proveedor de alojamiento, Vercel procesa datos técnicos de las solicitudes, como las direcciones IP, para entregar y proteger el sitio. Esto se rige por la política de privacidad de Vercel, y nosotros no usamos esa información.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Página no encontrada | Sudoku Toki',
    description: 'La página que buscabas no existe.',
    h1: 'Página no encontrada',
    text: 'No hemos encontrado esa página. Puede que se haya movido o que la dirección tenga un error.',
    link: 'Mejor juega al sudoku',
  },
  strategyIndex: {
    title: 'Estrategias de sudoku – Todas las técnicas | Sudoku Toki',
    description:
      'Aprende todas las técnicas de sudoku, del candidato único al pez espada. Guías paso a paso con diagramas, ordenadas de fácil a experto.',
    h1: 'Estrategias de sudoku',
    lead: 'Diez técnicas, desde la primera que aprende todo jugador hasta los patrones en los que confían los expertos. Cada guía incluye un diagrama y un ejemplo resuelto.',
    levelHeadings: {
      easy: 'Técnicas fáciles',
      medium: 'Técnicas medias',
      hard: 'Técnicas difíciles',
      expert: 'Técnicas expertas',
    },
  },
};
