export const howTo = {
  title: 'Sudoku spielen – Regeln und Beispiele | Sudoku Haven',
  description:
    'Sudoku-Regeln in wenigen Minuten verstehen: mit anschaulichen Beispielen und einer einfachen Methode für deine ersten Züge. Ideal für Anfänger.',
  h1: 'Sudoku spielen: So geht’s',
  lead: 'Sudoku hat nur eine Regel und kommt ohne Rechnen aus. Hier erfährst du alles, was du zum Loslegen brauchst.',
  howToName: 'So löst du ein Sudoku',
  steps: [
    {
      name: 'Schau dir das Raster an',
      text: 'Ein Sudoku-Raster besteht aus 81 Zellen in neun Zeilen, neun Spalten und neun 3×3-Blöcken. In manchen Zellen stehen schon Ziffern. Das sind die Vorgaben, sie ändern sich nie.',
    },
    {
      name: 'Merke dir die eine Regel',
      text: 'In jeder Zeile, jeder Spalte und jedem Block muss jede Ziffer von 1 bis 9 genau einmal vorkommen.',
    },
    {
      name: 'Suche eine Zelle mit nur einer Möglichkeit',
      text: 'Nimm eine leere Zelle und sieh dir die Ziffern in ihrer Zeile, Spalte und ihrem Block an. Fehlt nur eine Ziffer in allen dreien, gehört genau diese in die Zelle.',
    },
    {
      name: 'Suche eine Ziffer mit nur einem Platz',
      text: 'Nimm eine Ziffer und eine Zeile, Spalte oder einen Block. Wenn alle anderen leeren Zellen durch ein Exemplar dieser Ziffer blockiert sind, muss sie in die eine übrige Zelle.',
    },
    {
      name: 'Nutze Notizen, wenn die einfachen Züge ausgehen',
      text: 'Schreibe die möglichen Ziffern als Notizen in jede leere Zelle. Mit Mustern in den Notizen kannst du Kandidaten streichen, bis nur noch einer übrig ist.',
    },
    {
      name: 'Prüfen und fertig lösen',
      text: 'Mach weiter, bis alle Zellen gefüllt sind. Wenn du das Gefühl hast, raten zu müssen, wurde vermutlich vorher ein Kandidat übersehen. Kontrolliere dann deine Notizen.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'Das Ziel',
      paragraphs: [
        'Fülle das ganze Raster so aus, dass jede Zeile, jede Spalte und jeder 3×3-Block die Ziffern 1 bis 9 genau einmal enthält. Die Ziffern sind nur Symbole, du musst also nicht rechnen. Sudoku ist ein reines Logikrätsel, und jedes Rätsel auf dieser Seite hat genau eine Lösung.',
      ],
    },
  ],
  rulesHeading: 'Die drei Regeln im Bild',
  rules: [
    {
      heading: 'Zeilen',
      text: 'Jede der neun Zeilen enthält die Ziffern 1 bis 9 genau einmal. In der markierten Zeile stehen bereits 5, 3 und 7, deshalb können sie in den leeren Zellen nicht noch einmal vorkommen.',
      label: 'Sudoku-Raster mit hervorgehobener oberster Zeile',
    },
    {
      heading: 'Spalten',
      text: 'Dasselbe gilt für jede Spalte. Die markierte Spalte enthält 5, 6, 8, 4 und 7, damit sind diese Ziffern für ihre übrigen Zellen ausgeschlossen.',
      label: 'Sudoku-Raster mit hervorgehobener linker Spalte',
    },
    {
      heading: 'Blöcke',
      text: 'Auch jeder 3×3-Block muss jede Ziffer genau einmal enthalten. Im markierten Block stehen schon 5, 3, 6, 9 und 8.',
      label: 'Sudoku-Raster mit hervorgehobenem Block oben links',
    },
  ],
  sectionsAfter: [
    {
      heading: 'Dein erster Zug',
      paragraphs: [
        'Sieh dir die mittlere Zelle im Diagramm unten an. In ihrer Zeile, ihrer Spalte und ihrem Block stehen zusammen schon 1, 2, 3, 4, 6, 7, 8 und 9. Nur die 5 fehlt, also kommt dort die 5 hin. Das ist ein Einzelkandidat, die erste Technik, die jeder Spieler lernt.',
      ],
    },
  ],
  firstMove: {
    label: 'Sudoku-Raster mit hervorgehobener mittlerer Zelle, deren Zeile, Spalte und Block schattiert sind',
    caption: 'In die markierte Zelle passt nur eine 5.',
  },
  tipsSection: {
    heading: 'Tipps für Einsteiger',
    paragraphs: [
      'Beginne mit der Ziffer, die am häufigsten im Raster steht, denn sie blockiert die meisten Zellen. Gehe die Ziffern nacheinander durch und trage ein, was sich aus den Blockaden ergibt.',
      'Rate nicht. Jedes Rätsel lässt sich logisch lösen, und der Tipp-Button nennt dir die Technik, mit der du die nächste Zelle findest, wann immer du eine neue lernen möchtest. Wenn du mehr willst, erklären die Strategie-Anleitungen zehn Techniken von leicht bis Experte.',
    ],
  },
  faq: [
    {
      question: 'Muss ich gut in Mathe sein, um Sudoku zu spielen?',
      answer: 'Nein. Statt Ziffern könnten auch Buchstaben oder Farben stehen. Bei Sudoku geht es um Logik und Ausschließen, nicht ums Rechnen.',
    },
    {
      question: 'Darf ich raten?',
      answer: 'Nötig ist es nie. Ein gutes Rätsel hat genau eine Lösung, die du durch reines Nachdenken erreichst, und ein Raten führt meist später in einen Widerspruch.',
    },
    {
      question: 'Was sind Notizen?',
      answer: 'Kleine Vermerke in einer Zelle, die auflisten, welche Ziffern dort noch möglich sind. Du schaltest sie mit dem Notizen-Button oder der Taste N ein.',
    },
    {
      question: 'Mit welcher Stufe soll ich anfangen?',
      answer: 'Starte mit Leicht. Wenn dir Einzelkandidaten selbstverständlich vorkommen, probiere Mittel aus, wo dich Paare und Linientricks erwarten.',
    },
  ],
};
