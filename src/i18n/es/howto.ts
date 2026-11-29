export const howTo = {
  title: 'Cómo jugar al sudoku – Reglas y ejemplos | Sudoku Haven',
  description:
    'Aprende a jugar al sudoku en pocos minutos. Las reglas, ejemplos con imágenes y un método sencillo para encontrar tus primeras jugadas, con consejos.',
  h1: 'Cómo jugar al sudoku',
  lead: 'El sudoku tiene una sola regla y ninguna operación. Aquí tienes todo lo necesario para empezar a resolver.',
  howToName: 'Cómo resolver un sudoku',
  steps: [
    {
      name: 'Mira la cuadrícula',
      text: 'Una cuadrícula de sudoku tiene 81 casillas repartidas en nueve filas, nueve columnas y nueve cajas de 3×3. Algunas casillas ya contienen dígitos. Son los dígitos iniciales y nunca cambian.',
    },
    {
      name: 'Recuerda la única regla',
      text: 'Cada fila, cada columna y cada caja debe contener los dígitos del 1 al 9 exactamente una vez.',
    },
    {
      name: 'Busca una casilla con una sola opción',
      text: 'Elige una casilla vacía y mira los dígitos que ya hay en su fila, columna y caja. Si solo falta un dígito en los tres sitios a la vez, ese dígito va en la casilla.',
    },
    {
      name: 'Busca un dígito con un solo sitio',
      text: 'Elige un dígito y una fila, columna o caja. Si todas las demás casillas vacías están bloqueadas por una copia de ese dígito, tiene que ir en la única casilla que queda.',
    },
    {
      name: 'Usa notas cuando se acaben las jugadas fáciles',
      text: 'Escribe como notas los dígitos posibles de cada casilla vacía. Los patrones de las notas te permiten tachar candidatos hasta que aparece uno solo.',
    },
    {
      name: 'Comprueba y termina',
      text: 'Sigue hasta que todas las casillas estén llenas. Si alguna vez sientes la necesidad de adivinar, lo más probable es que se te haya escapado un candidato antes, así que revisa tus notas.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'El objetivo',
      paragraphs: [
        'Rellena toda la cuadrícula de forma que cada fila, columna y caja de 3×3 contenga los dígitos del 1 al 9 una sola vez. Los dígitos son solo etiquetas, así que no hay que hacer cuentas. Es un puzle de lógica pura, y todos los sudokus de esta web tienen exactamente una solución.',
      ],
    },
  ],
  rulesHeading: 'Las tres reglas, con imágenes',
  rules: [
    {
      heading: 'Filas',
      text: 'Cada una de las nueve filas contiene del 1 al 9 una vez. La fila resaltada ya tiene 5, 3 y 7, así que ninguno de ellos puede repetirse en sus casillas vacías.',
      label: 'Cuadrícula de sudoku con la fila superior resaltada',
    },
    {
      heading: 'Columnas',
      text: 'Lo mismo vale para cada columna. La columna resaltada contiene 5, 6, 8, 4 y 7, lo que descarta esos dígitos para sus otras casillas.',
      label: 'Cuadrícula de sudoku con la columna izquierda resaltada',
    },
    {
      heading: 'Cajas',
      text: 'Cada caja de 3×3 también debe contener todos los dígitos una vez. La caja resaltada ya tiene 5, 3, 6, 9 y 8.',
      label: 'Cuadrícula de sudoku con la caja superior izquierda resaltada',
    },
  ],
  sectionsAfter: [
    {
      heading: 'Tu primera jugada',
      paragraphs: [
        'Fíjate en la casilla central del diagrama de abajo. Su fila, su columna y su caja contienen entre las tres 1, 2, 3, 4, 6, 7, 8 y 9. Solo falta el 5, así que el 5 va ahí. Es un candidato único, la primera técnica que aprende todo jugador.',
      ],
    },
  ],
  firstMove: {
    label: 'Cuadrícula de sudoku con la casilla central resaltada y su fila, columna y caja sombreadas',
    caption: 'En la casilla resaltada solo cabe un 5.',
  },
  tipsSection: {
    heading: 'Consejos para principiantes',
    paragraphs: [
      'Empieza por el dígito que más veces aparece en el tablero, porque es el que bloquea más casillas. Ve dígito por dígito y rellena lo que esos bloqueos te revelen.',
      'No adivines. Todos los sudokus se pueden resolver con lógica, y el botón Pista te dice qué técnica encuentra la siguiente casilla cuando quieras aprender una. Cuando estés listo para más, las guías de estrategia explican diez técnicas, de fácil a experto.',
    ],
  },
  faq: [
    {
      question: '¿Hay que ser bueno en matemáticas para jugar al sudoku?',
      answer: 'No. Los dígitos podrían ser letras o colores. El sudoku va de lógica y eliminación, no de operaciones.',
    },
    {
      question: '¿Vale adivinar?',
      answer: 'Nunca hace falta. Un buen sudoku tiene una solución que se alcanza solo razonando, y adivinar suele llevar a una contradicción más adelante.',
    },
    {
      question: '¿Qué son las notas?',
      answer: 'Pequeñas anotaciones en una casilla con los dígitos que aún podrían ir ahí. Actívalas con el botón Notas o con la tecla N.',
    },
    {
      question: '¿Qué nivel debo elegir primero?',
      answer: 'Empieza por el fácil. Cuando los únicos te salgan con naturalidad, pasa al medio, donde encontrarás parejas y trucos de línea.',
    },
  ],
};
