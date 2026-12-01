/**
 * Ausführliche Ratgebertexte: die Strategieübersicht, die zehn Technik-Anleitungen, die Seiten zu Regeln
 * und Löser, das Glossar, die Erklärung der Schwierigkeitsstufen sowie Ergänzungen für „Über uns“ und andere Seiten.
 *
 * Zahlen stehen hier nie im Text. Alles, was gezählt wird (wie viele Rätsel eine Technik brauchen, wie viele
 * Vorgaben eine Stufe hat, die Beispielbretter), wird aus der Rätselbibliothek berechnet und beim Build in die
 * {Platzhalter} eingesetzt.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Zuletzt aktualisiert: {date}',
    nav: { glossary: 'Glossar', levels: 'Schwierigkeitsstufen' },
    whenToUse: 'Wann du sie einsetzt',
    howToSpot: 'So erkennst du sie',
    whyItWorks: 'Warum sie funktioniert',
    mistakes: 'Häufige Fehler',
    tips: 'Tipps, um es schneller zu finden',
    faq: 'Häufig gestellte Fragen',
    keepLearning: 'Weiterlernen',
    compareHeading: '{technique} und {other} im Vergleich',
    dataHeading: 'Wie oft unsere Rätsel sie brauchen',
    exampleHeading: 'Beispiel auf einem echten Brett',
    practiceLink: 'Übungen: {technique}',
    lessonLink: 'Zur Lektion: {technique}',
    hubLink: 'Alle Sudoku-Strategien',
    solverLink: 'Zum Schritt-für-Schritt-Löser',
    glossaryLink: 'Sudoku-Glossar',
    levelsLink: 'So funktionieren die Schwierigkeitsstufen',
    relatedHeading: 'Zwei verwandte Techniken',
    stepName: 'Schritt {n}',
    table: {
      feature: 'Merkmal',
      cells: 'Beteiligte Zellen',
      level: 'Schwierigkeitsstufe',
      share: 'Unsere Rätsel, die sie nutzen',
      effect: 'Was sie bewirkt',
    },
    example: {
      intro:
        'Das ist eine echte Stellung aus Rätsel {puzzle} unserer Bibliothek. {filled} der 81 Zellen sind ausgefüllt, {empty} sind noch leer.',
      diagramLabel: 'Sudoku-Brett aus Rätsel {puzzle} mit dem Muster dieser Technik',
      caption: 'Die markierten Zellen bilden das Muster. Durchgestrichene Kandidaten sind die, die die Technik entfernt.',
      cellsLead: 'Kandidaten in den wichtigen Zellen:',
      cellCandidates: '{cell}: {digits}',
      resultPlace: 'Ergebnis: {cell} ist {digit}.',
      resultEliminate: 'Ergebnis: Diese Kandidaten werden entfernt: {list}.',
      eliminated: '{cell} (verliert {digits})',
    },
    data: {
      summary: 'Von den {total} Rätseln unserer Bibliothek brauchen {used} ({percent}) die Technik „{technique}“ mindestens einmal auf dem Weg zur Lösung.',
      hardest: 'In {count} davon ist sie die schwerste Technik, die das Rätsel verlangt.',
      levelColumn: 'Stufe',
      puzzlesColumn: 'Rätsel',
      useColumn: 'Nutzen sie',
      shareColumn: 'Anteil',
      hardestColumn: 'Brauchen sie als schwerste',
      note: 'Eine Technik wird gezählt, wenn unser Löser, der immer zuerst den einfachsten verfügbaren Schritt wählt, sie mindestens einmal anwendet. Ein Muster, das auf dem Brett liegt, aber nicht gebraucht wird, zählt nicht. Diese Zahlen werden bei jedem Build der Seite neu aus den Rätseldateien berechnet.',
    },
    techniqueFooter: {
      practiceIntro: 'Probiere es selbst an echten Stellungen:',
      relatedIntro: 'Techniken, die gut dazu passen:',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Sudoku Strategien: 10 Techniken und Tricks erklärt',
    description:
      'Sudoku Strategien vom Einzelkandidaten bis zum Swordfish, nach Schwierigkeit geordnet. Jede Technik mit Beispiel, Vergleich und echten Daten.',
    h1: 'Sudoku Strategien: Der Ratgeber',
    definition:
      'Sudoku-Strategie ist die Sammlung logischer Techniken, mit denen du jede Zelle ohne Raten füllst. Beginne mit den Einzelkandidaten, die eine Ziffer direkt eintragen, wechsle dann zu Streichtechniken wie Paaren und Hinweisenden Paaren und zuletzt zu Mustern wie X-Wing, XY-Wing und Swordfish. Dieser Ratgeber ordnet alle zehn Techniken nach Schwierigkeit.',
    whenHeading: 'Welche Technik wann hilft',
    when: [
      'Eine Zelle oder Einheit ist fast voll: Suche Einzelkandidaten und Versteckte Einzelkandidaten.',
      'Du hängst fest und hast Notizen eingetragen: Suche Nackte Paare, Hinweisende Paare und Block-Linien-Reduktion.',
      'Die Notizen stehen, und das Brett ist voller Zellen mit zwei Kandidaten: Suche Versteckte Paare, Nackte Tripel und das XY-Wing.',
      'Eine Ziffer wiederholt sich in denselben Zeilen oder Spalten: Suche ein X-Wing, danach einen Swordfish.',
    ],
    orderHeading: 'In dieser Reihenfolge arbeitest du',
    order: [
      'Suche Einzelkandidaten und Versteckte Einzelkandidaten, bis keine mehr übrig sind.',
      'Schalte Notizen ein oder trage alle Kandidaten von Hand ein.',
      'Suche Hinweisende Paare und Block-Linien-Reduktion, die nur eine Ziffer auf einmal brauchen.',
      'Suche Nackte Paare, dann Versteckte Paare und Nackte Tripel.',
      'Erst danach suchst du nach X-Wings, XY-Wings und Swordfish.',
      'Gehe nach jeder Streichung zurück zu Schritt 1: Es kann ein Einzelkandidat entstanden sein.',
    ],
    tableHeading: 'Alle zehn Techniken im Überblick',
    tableName: 'Technik',
    tableLevel: 'Stufe',
    tableCells: 'Beteiligte Zellen',
    tableShare: 'Unsere Rätsel, die sie nutzen',
    levelIntro: 'Techniken dieser Stufe:',
    mistakesHeading: 'Häufige Strategiefehler',
    mistakes: [
      'Raten statt streichen. Jedes Rätsel hier lässt sich allein mit Logik lösen, Raten ist also nie nötig.',
      'Zu früh zu fortgeschrittenen Mustern springen, bevor die einfache Suche abgeschlossen ist. Ein übersehener Einzelkandidat kostet mehr Zeit als jedes Wing.',
      'Notizen veralten lassen. Ein überholter Kandidat lässt Muster erscheinen, die es nicht gibt, und versteckt solche, die es gibt.',
      'Den Namen einer Technik für ihre Regel halten. Prüfe, ob Ziffern und Zellen wirklich passen, bevor du etwas streichst.',
    ],
    faqHeading: 'Häufig gestellte Fragen',
    faq: [
      {
        question: 'Was ist die beste Strategie beim Sudoku?',
        answer:
          'Suche zuerst Einzelkandidaten, trage Notizen ein, wenn sie ausgehen, und suche dann Streichungen: Hinweisende Paare und Block-Linien-Reduktion, danach Paare und Tripel, dann Wings und Fisch-Muster. Suche nach jeder Streichung erneut nach Einzelkandidaten.',
      },
      {
        question: 'Gibt es Sudoku-Tricks, die immer funktionieren?',
        answer:
          'Kein einzelner Trick löst jedes Rätsel, aber die Reihenfolge zählt. Wer eine Ziffer nach der anderen durchgeht, findet schnell Versteckte Einzelkandidaten, und die Techniken auf dieser Seite decken alles ab, was unsere Rätsel brauchen. Raten ist nie nötig.',
      },
      {
        question: 'Welche Technik sollte ich nach den Einzelkandidaten lernen?',
        answer:
          'Lerne als Nächstes das Hinweisende Paar. Es braucht nur eine Ziffer auf einmal, öffnet viele mittlere Rätsel und bereitet dich auf die Block-Linien-Reduktion und das Nackte Paar vor.',
      },
      {
        question: 'Brauche ich alle zehn Techniken, um ein Rätsel zu lösen?',
        answer:
          'Nicht bei leichten und mittleren Rätseln. Leichte brauchen nur die zwei Einzeltechniken, mittlere ergänzen Paare und Linientricks. Schwere und Experten-Rätsel brauchen den Rest, und die Datentabelle auf dieser Seite zeigt, wie viele Rätsel welche Technik nutzen.',
      },
    ],
    practiceLink: 'Technik-Übungen starten',
    learnLink: 'Den geführten Lektionen folgen',
  },

  rules: {
    title: 'Sudoku Regeln: So spielst du Sudoku als Anfänger',
    description:
      'Die Sudoku Regeln in einer Minute: wie du spielst, wie du deinen ersten Zug findest, dazu ein echtes Beispiel mit Zellangaben.',
    h1: 'Sudoku Regeln: So wird gespielt',
    definition:
      'Sudoku wird auf einem 9×9-Raster gespielt, das in neun 3×3-Blöcke unterteilt ist. Die Regel ist einfach: Fülle jede leere Zelle mit einer Ziffer von 1 bis 9, sodass jede Zeile, jede Spalte und jeder Block alle Ziffern genau einmal enthält. Rechnen musst du nicht, und jedes Rätsel hier hat genau eine Lösung.',
    glanceHeading: 'Die Regeln auf einen Blick',
    glance: [
      'Jede Zeile enthält die Ziffern 1 bis 9 genau einmal.',
      'Jede Spalte enthält die Ziffern 1 bis 9 genau einmal.',
      'Jeder 3×3-Block enthält die Ziffern 1 bis 9 genau einmal.',
    ],
    stepsHeading: 'So findest du deinen ersten Zug',
    exampleHeading: 'Dein erster Zug auf einem echten Brett',
    levelsHeading: 'Was jede Schwierigkeitsstufe von dir verlangt',
    levelsIntro: 'Die Regeln bleiben auf allen Stufen gleich. Es ändert sich, welche Technik du brauchst und wie viel das Rätsel dir am Anfang vorgibt.',
    levelsTable: { level: 'Stufe', techniques: 'Schwerste nötige Technik', givens: 'Vorgegebene Ziffern am Anfang' },
    givensRange: '{min} bis {max}',
    mistakesHeading: 'Häufige Anfängerfehler',
    mistakes: [
      'Raten. Wenn du unsicher bist, suche eine Zelle oder Einheit, in der nur eine Möglichkeit bleibt, oder nutze den Tipp-Button.',
      'Eine Ziffer in einem Block wiederholen. Viele prüfen Zeilen und Spalten und vergessen den Block.',
      'Sudoku für Rechnen halten. Die Ziffern sind nur Symbole, Summen spielen nie eine Rolle.',
      'Bei einem schwereren Rätsel Ziffern ohne Notizen eintragen. Notizen machen spätere Techniken erst sichtbar.',
    ],
    faqExtra: [
      {
        question: 'Hat jedes Sudoku nur eine Lösung?',
        answer:
          'Ein sauber gebautes schon. Jedes Rätsel auf dieser Seite hat genau eine Lösung, die wir bei der Erzeugung des Rätsels beweisen und bei jedem Build der Seite erneut prüfen.',
      },
      {
        question: 'Muss ich beim Sudoku jemals raten?',
        answer:
          'Hier nicht. Jedes Rätsel auf dieser Seite lässt sich mit den zehn Techniken aus unseren Strategie-Anleitungen vollenden, Ausprobieren ist also nie nötig.',
      },
    ],
    practiceLink: 'Ein leichtes Rätsel spielen',
    strategyLink: 'Die Techniken hinter den Tipps lernen',
  },

  solver: {
    title: 'Sudoku Löser mit Schritt-für-Schritt-Erklärung',
    description:
      'Gib ein beliebiges Sudoku ein und sieh es Technik für Technik gelöst, jeden Schritt erklärt. Kostenlos, sofort, und nichts verlässt dein Gerät.',
    h1: 'Sudoku lösen: Löser mit Erklärung jedes Schritts',
    definition:
      'Ein Sudoku-Löser findet die Lösung eines Rätsels, das du eingibst. Dieser erklärt außerdem jeden Schritt: Er löst so, wie ein Mensch es täte, nennt bei jedem Zug die Technik dahinter, etwa Einzelkandidat oder X-Wing, und zeigt genau, welche Zellen beteiligt sind. Er läuft in deinem Browser, dein Rätsel bleibt also privat.',
    whenHeading: 'Wann der Löser hilft',
    when: [
      'Du hängst bei einem Rätsel aus einem Buch oder einer Zeitung fest und willst den nächsten Zug verstehen, nicht nur die Lösung sehen.',
      'Du willst prüfen, ob ein Rätsel, das du eingetippt hast, genau eine Lösung hat.',
      'Du lernst Techniken und willst sehen, wie sie auf einem echten Raster angewendet werden.',
      'Du willst herausfinden, wie schwer ein Rätsel wirklich ist.',
    ],
    spotHeading: 'So benutzt du ihn',
    spot: [
      'Tippe die Ziffern, die du kennst, ins Raster oder füge alle 81 Zeichen ein, mit 0 oder einem Punkt für leere Zellen.',
      'Drücke auf Lösen. Der Löser prüft zuerst, ob das Rätsel genau eine Lösung hat.',
      'Lies die Schritte der Reihe nach. Jeder nennt die Technik und die Zellen, die sie nutzt.',
      'Brauchst du nur einen Zug, höre nach dem ersten Schritt auf und spiele ihn selbst.',
      'Braucht das Rätsel mehr als unsere zehn Techniken, werden die restlichen Zellen per Suche ergänzt und als solche gekennzeichnet.',
    ],
    exampleHeading: 'So sieht ein Schritt aus',
    compareHeading: 'Löser mit Erklärung im Vergleich zu einem reinen Lösungs-Löser',
    compareTable: {
      feature: 'Frage',
      ours: 'Dieser Löser',
      plain: 'Reiner Lösungs-Löser',
      rows: [
        { label: 'Zeigt die Lösung', ours: 'Ja', plain: 'Ja' },
        { label: 'Erklärt jeden Schritt', ours: 'Ja, in verständlicher Sprache', plain: 'Nein' },
        { label: 'Nennt die genutzte Technik', ours: 'Ja', plain: 'Nein' },
        { label: 'Prüft, ob das Rätsel eine Lösung hat', ours: 'Ja, vor dem Lösen', plain: 'Manchmal' },
        { label: 'Sagt dir, wenn die Logik endet', ours: 'Ja, Suchschritte sind gekennzeichnet', plain: 'Nein' },
      ],
    },
    dataHeading: 'Die Techniken, die der Löser benennen kann',
    dataIntro:
      'Alle {total} Rätsel unserer Bibliothek löst der Schritt-für-Schritt-Löser allein mit den Techniken unten, ohne Raten. Die Tabelle zeigt, wie viele davon jede Technik mindestens einmal nutzen.',
    dataTable: { technique: 'Technik', puzzles: 'Rätsel, die sie nutzen', share: 'Anteil der Bibliothek' },
    mistakesHeading: 'Häufige Fehler bei der Eingabe',
    mistakes: [
      'Eine Vorgabe vertippen. Eine einzige falsche Ziffer macht das Rätsel meist unlösbar, und der Löser sagt es dir.',
      'Beim Abtippen aus der Zeitung eine Ziffer auslassen. Ein Rätsel mit zu wenigen Vorgaben kann viele Lösungen haben.',
      'Eine eindeutige Antwort von einem Rätsel mit mehreren Lösungen erwarten. Der Löser meldet es, statt eine auszuwählen.',
      'Kandidaten als Vorgaben eingeben. Ins Raster gehören nur feste Ziffern, keine Notizen.',
    ],
    faqHeading: 'Häufig gestellte Fragen',
    faq: [
      {
        question: 'Wie funktioniert ein Sudoku-Löser mit Erklärung?',
        answer:
          'Er sucht den einfachsten logischen Zug, wendet ihn an und wiederholt das. Jeder Zug wird benannt und erklärt, sodass du dieselbe Überlegung siehst, die ein Mensch nutzen würde, statt einer reinen Brute-Force-Suche.',
      },
      {
        question: 'Wird mein Rätsel an einen Server gesendet?',
        answer:
          'Nein. Der Löser läuft in deinem Browser, und nichts, was du eingibst, wird hochgeladen. Die Seite hat gar kein Backend.',
      },
      {
        question: 'Was passiert, wenn das Rätsel keine oder mehr als eine Lösung hat?',
        answer:
          'Der Löser prüft das zuerst. Gibt es keine Lösung oder mehr als eine, sagt er es dir, statt zu raten, denn ein Rätsel mit mehreren Lösungen ist kein sauberes Sudoku.',
      },
      {
        question: 'Kann ich den Löser für ein Rätsel von einem Foto nutzen?',
        answer:
          'Ja. Die Seite „Beliebiges Sudoku spielen“ kann das Foto eines gedruckten Rasters in deinem Browser lesen, lässt dich jede unsichere Ziffer korrigieren und dann das Rätsel spielen oder dir Tipps geben.',
      },
    ],
    importLink: 'Ein beliebiges Rätsel per Foto oder Link spielen',
    strategyLink: 'Die Techniken lernen, die er nennt',
  },

  glossary: {
    title: 'Sudoku Glossar: Begriffe, die jeder Löser kennen sollte',
    description:
      'Klare Definitionen der Sudoku-Begriffe: Kandidat, Einheit, Einzelkandidat, X-Wing, Zwei-Kandidaten-Zelle und mehr, jeweils mit teilbarem Link.',
    h1: 'Sudoku Glossar',
    definition:
      'Dieses Glossar erklärt die Wörter, die in Sudoku-Anleitungen vorkommen, vom Brett selbst (Zelle, Zeile, Block) bis zu den Lösetechniken (Einzelkandidat, X-Wing, Swordfish). Jeder Eintrag ist ein kurzer Absatz mit eigenem Link, sodass du genau die Definition teilen kannst, die du brauchst. Begriffe mit ausführlicher Anleitung verlinken darauf.',
    jumpLabel: 'Zu einem Begriff springen',
    readGuide: 'Zur Anleitung',
    termSetName: 'Sudoku-Glossar',
    terms: [
      { id: 'cell', term: 'Zelle', definition: 'Eines der 81 Felder eines Sudoku-Rasters. Eine Zelle enthält entweder eine Ziffer von 1 bis 9 oder ist leer. Zellen werden nach Zeile und Spalte benannt, Z4S7 ist also die Zelle in Zeile 4, Spalte 7.' },
      { id: 'row', term: 'Zeile', definition: 'Eine waagerechte Reihe aus neun Zellen. Jede Zeile muss jede Ziffer von 1 bis 9 genau einmal enthalten. Zeilen werden von oben nach unten von 1 bis 9 nummeriert.' },
      { id: 'column', term: 'Spalte', definition: 'Eine senkrechte Reihe aus neun Zellen. Jede Spalte muss jede Ziffer von 1 bis 9 genau einmal enthalten. Spalten werden von links nach rechts von 1 bis 9 nummeriert.' },
      { id: 'box', term: 'Block', definition: 'Eines der neun 3×3-Quadrate, aus denen das Raster besteht, auch Region genannt. Jeder Block muss jede Ziffer von 1 bis 9 genau einmal enthalten. Blöcke werden von links nach rechts und von oben nach unten von 1 bis 9 nummeriert.' },
      { id: 'unit', term: 'Einheit', definition: 'Eine Zeile, eine Spalte oder ein Block. Jede Einheit hat neun Zellen und muss jede Ziffer einmal enthalten, weshalb die meisten Techniken innerhalb einer Einheit beschrieben werden. Ein Raster hat 27 Einheiten.' },
      { id: 'peers', term: 'Nachbarzellen', definition: 'Die Zellen, die mit einer bestimmten Zelle eine Zeile, Spalte oder einen Block teilen, auch Peers genannt. Jede Zelle hat 20 Nachbarzellen. Eine Ziffer, die in eine Zelle eingetragen wird, scheidet für alle ihre Nachbarzellen aus.' },
      { id: 'given', term: 'Vorgabe', definition: 'Eine Ziffer, die beim Start des Rätsels schon auf dem Brett steht, auch Hinweisziffer genannt. Vorgaben lassen sich nicht ändern. Leichtere Rätsel haben tendenziell mehr Vorgaben, die Schwierigkeit entsteht aber durch die nötigen Techniken.' },
      { id: 'candidate', term: 'Kandidat', definition: 'Eine Ziffer, die in einer leeren Zelle noch erlaubt ist, gemessen an den Ziffern, die in ihrer Zeile, Spalte und ihrem Block schon stehen. Techniken arbeiten, indem sie Kandidaten streichen, bis nur noch einer übrig ist.' },
      { id: 'notes', term: 'Notizen', definition: 'Kleine Ziffern in einer Zelle, die ihre verbliebenen Kandidaten festhalten, auch Bleistiftmarkierungen genannt. Mit Notizen werden Streichtechniken wie Paare und Fisch-Muster sichtbar. Die automatischen Notizen tragen sie für dich ein.' },
      { id: 'placement', term: 'Eintragung', definition: 'Das Schreiben einer endgültigen Ziffer in eine Zelle. Einzeltechniken führen zu Eintragungen, die meisten anderen Techniken führen zu Streichungen, die eine spätere Eintragung vorbereiten.' },
      { id: 'elimination', term: 'Streichung', definition: 'Das Entfernen eines Kandidaten aus einer Zelle, weil die Ziffer dort nicht stehen kann. Die meisten fortgeschrittenen Techniken tragen keine Ziffern direkt ein. Sie streichen Kandidaten, bis ein Einzelkandidat auftaucht.' },
      { id: 'naked-single', term: 'Einzelkandidat', definition: 'Eine leere Zelle, für die nur noch ein Kandidat übrig ist. Die Ziffer muss dort hinein. Es ist die grundlegendste Technik, und man findet sie, indem man eine einzelne Zelle und ihre Nachbarzellen ansieht.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Versteckter Einzelkandidat', definition: 'Eine Ziffer, die in einer Zeile, Spalte oder einem Block nur eine mögliche Zelle hat. Die Zelle kann noch andere Kandidaten zeigen, aber die Ziffer hat in dieser Einheit keinen anderen Platz.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Nacktes Paar', definition: 'Zwei Zellen einer Einheit, die genau dieselben zwei Kandidaten enthalten. Diese Ziffern gehören in diese zwei Zellen, also werden sie aus den anderen Zellen der Einheit gestrichen.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Nacktes Tripel', definition: 'Drei Zellen einer Einheit, deren Kandidaten zusammen nur drei Ziffern ergeben. Die drei Ziffern gehören in diese Zellen, also werden sie im Rest der Einheit gestrichen.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Verstecktes Paar', definition: 'Zwei Ziffern, die in einer Einheit nur in dieselben zwei Zellen passen. Diese Zellen können nichts anderes aufnehmen, also werden ihre übrigen Kandidaten gestrichen.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Hinweisendes Paar', definition: 'Eine Ziffer, deren Kandidaten in einem Block alle auf einer Zeile oder Spalte liegen. Die Ziffer wird im Rest dieser Linie außerhalb des Blocks gestrichen. Bei drei Zellen heißt es Hinweisendes Tripel.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Block-Linien-Reduktion', definition: 'Eine Ziffer, deren Kandidaten in einer Zeile oder Spalte alle in einem Block liegen. Die Ziffer wird im Rest dieses Blocks gestrichen. Sie ist das Spiegelbild des Hinweisenden Paares.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Gesperrte Kandidaten (Locked Candidates)', definition: 'Der gemeinsame Name für Hinweisende Paare und Block-Linien-Reduktion. Ein Kandidat ist gesperrt, wenn sich ein Block und eine Linie so überschneiden, dass die Ziffer in der Überschneidung stehen muss.' },
      { id: 'x-wing', term: 'X-Wing', definition: 'Ein Rechteck aus einer Ziffer über zwei Zeilen und zwei Spalten. Hat die Ziffer in zwei Zeilen jeweils nur zwei Zellen, und liegen sie in denselben zwei Spalten, wird die Ziffer im Rest dieser Spalten gestrichen.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Swordfish', definition: 'Ein Fisch-Muster für eine Ziffer über drei Zeilen und drei Spalten. Steht die Ziffer in drei Zeilen nur in denselben drei Spalten, wird sie im Rest dieser Spalten gestrichen.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Fisch-Muster', definition: 'Die Familie von Mustern mit dem X-Wing (Größe zwei), dem Swordfish (Größe drei) und dem Jellyfish (Größe vier). Ein Fisch-Muster nutzt eine Ziffer, eine Menge von Basislinien und ebenso viele Abdecklinien.' },
      { id: 'xy-wing', term: 'XY-Wing', definition: 'Drei Zellen mit je zwei Kandidaten: ein Pivot mit X und Y und zwei Zangen mit X und Z sowie Y und Z. Z wird in jeder Zelle gestrichen, die beide Zangen sieht.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-Wing', definition: 'Eine Variante des XY-Wings, bei der der Pivot drei Kandidaten hat, X, Y und Z. Z wird in Zellen gestrichen, die den Pivot und beide Zangen sehen. Der Löser auf dieser Seite braucht sie nicht.' },
      { id: 'bivalue-cell', term: 'Zwei-Kandidaten-Zelle', definition: 'Eine leere Zelle mit genau zwei Kandidaten. Zwei-Kandidaten-Zellen sind die Bausteine des XY-Wings und gute Startpunkte für die Suche nach Wings.' },
      { id: 'pivot', term: 'Pivot', definition: 'Die mittlere Zelle eines XY-Wings, die die zwei Ziffern X und Y enthält. Die beiden Zangen teilen jeweils eine dieser Ziffern mit dem Pivot.' },
      { id: 'pincer', term: 'Zange', definition: 'Eine der zwei äußeren Zellen eines XY-Wings. Jede Zange sieht den Pivot und enthält eine der Ziffern des Pivots sowie die gemeinsame Ziffer Z.' },
      { id: 'base-line', term: 'Basislinie', definition: 'Bei einem Fisch-Muster eine der Zeilen (oder Spalten), in denen die Ziffer nur an wenigen Stellen steht. Die Basislinien legen fest, auf welche Abdecklinien die Ziffer beschränkt ist.' },
      { id: 'cover-line', term: 'Abdecklinie', definition: 'Bei einem Fisch-Muster eine der Spalten (oder Zeilen), in die die Kandidaten der Basislinien fallen. Die Ziffer wird in den Abdecklinien außerhalb der Basislinien gestrichen.' },
      { id: 'house', term: 'Haus (House)', definition: 'Ein anderes Wort für Einheit: eine Zeile, eine Spalte oder ein Block. Manche Sudoku-Autoren sagen Haus, andere Einheit oder Region.' },
      { id: 'unique-solution', term: 'Eindeutige Lösung', definition: 'Ein sauberes Sudoku hat genau eine gültige Vervollständigung. Für jedes Rätsel auf dieser Seite ist das bewiesen, und die Lösung wird bei jedem Build erneut geprüft.' },
      { id: 'guessing', term: 'Raten', definition: 'Eine Ziffer ohne logischen Grund auszuprobieren und zu sehen, was passiert, auch Ausprobieren oder Bifurkation genannt. Unsere Rätsel sind so gebaut, dass Raten nie nötig ist.' },
      { id: 'backtracking', term: 'Backtracking', definition: 'Ein Computerverfahren, das Ziffern der Reihe nach ausprobiert und zurücknimmt, wenn sie scheitern. Es findet immer die Lösung, erklärt sie aber nicht in menschlichen Begriffen. Wir nutzen es nur, um zu beweisen, dass ein Rätsel eine Lösung hat.' },
      { id: 'human-solver', term: 'Löser im menschlichen Stil', definition: 'Ein Löser, der die Techniken anwendet, die auch ein Mensch nutzen würde, und immer zuerst den einfachsten verfügbaren Schritt wählt. Wir nutzen ihn, um Rätsel einzustufen und für die Tipps und den Schritt-für-Schritt-Löser.' },
      { id: 'difficulty-rating', term: 'Schwierigkeitseinstufung', definition: 'Die schwerste Technik, die ein Rätsel verlangt. Auf dieser Seite braucht Leicht nur Einzeltechniken, Mittel ergänzt Paare und Linientricks, Schwer ergänzt Versteckte Paare, Tripel und X-Wing, und Experte ergänzt XY-Wing und Swordfish.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Anzahl der Vorgaben', definition: 'Die Zahl der Vorgaben, mit denen ein Rätsel beginnt. Sie ist ein schwacher Hinweis auf die Schwierigkeit, denn auch ein Rätsel mit wenigen Vorgaben kann sich mit einfachen Techniken lösen lassen.' },
      { id: 'daily-puzzle', term: 'Tagesrätsel', definition: 'Ein Rätsel pro Tag, für alle Spieler gleich. Die Schwierigkeit richtet sich nach dem Wochentag, und ein Sieg am selben Tag verlängert deine Serie.', link: '/daily/' },
      { id: 'streak', term: 'Serie', definition: 'Die Zahl der aufeinanderfolgenden Tage, an denen du das Tagesrätsel gelöst hast. Sie wird nur auf deinem Gerät gespeichert.' },
      { id: 'auto-notes', term: 'Automatische Notizen', definition: 'Eine Spieloption, die alle Kandidaten einträgt und beim Spielen aktuell hält. Sie nimmt dir die Buchführung ab, damit du dich auf das Erkennen von Mustern konzentrieren kannst.' },
    ],
  },

  levels: {
    title: 'Sudoku Schwierigkeitsgrade: So bewerten wir Rätsel',
    description:
      'So bewertet Sudoku Toki Rätsel: Leicht, Mittel, Schwer und Experte richten sich nach den nötigen Techniken, nicht nach der Zahl der Vorgaben.',
    h1: 'Sudoku Schwierigkeitsgrade erklärt',
    definition:
      'Sudoku-Schwierigkeitsgrade beschreiben, wie schwer ein Rätsel mit Logik zu lösen ist. Auf dieser Seite ist die Stufe eines Rätsels die schwerste Technik, die es verlangt: Leicht braucht nur Einzeltechniken, Mittel ergänzt Paare und Linientricks, Schwer ergänzt Versteckte Paare, Tripel und das X-Wing, Experte ergänzt das XY-Wing und den Swordfish. Die Stufe hängt nie von der Zahl der Vorgaben ab.',
    howHeading: 'Wie ein Rätsel seine Einstufung bekommt',
    how: [
      'Ein Programm baut ein vollständiges Raster und entfernt nacheinander Ziffern, wobei es eine Entfernung nur behält, wenn das Rätsel weiterhin genau eine Lösung hat.',
      'Ein zweites Programm löst das Rätsel dann so, wie ein Mensch es täte, und wählt immer die einfachste verfügbare Technik. Es hält jede genutzte Technik fest.',
      'Die schwerste Technik auf dieser Liste bestimmt die Stufe. Ein Rätsel, das nur Einzeltechniken braucht, ist leicht. Eines, das ein X-Wing braucht, ist schwer. Eines, das einen Swordfish oder ein XY-Wing braucht, ist Experte.',
      'Rätsel, die der Löser mit unseren zehn Techniken nicht beenden kann, werden verworfen, sodass kein Rätsel je Raten verlangt.',
    ],
    tableHeading: 'Die vier Stufen im Überblick',
    table: {
      level: 'Stufe',
      techniques: 'Nötige Techniken',
      givens: 'Vorgegebene Ziffern am Anfang',
      puzzles: 'Rätsel in der Bibliothek',
    },
    perLevel: {
      easy: 'Einzelkandidaten und Versteckte Einzelkandidaten',
      medium: 'Ergänzt Nackte Paare, Hinweisende Paare und Block-Linien-Reduktion',
      hard: 'Ergänzt Versteckte Paare, Nackte Tripel und das X-Wing',
      expert: 'Ergänzt das XY-Wing und den Swordfish',
    },
    givensRange: '{min} bis {max}',
    whoHeading: 'Welche Stufe zu dir passt',
    who: [
      'Leicht: Du bist neu beim Sudoku oder willst ein entspanntes Rätsel, das ohne Notizen auskommt.',
      'Mittel: Du kennst die Regeln und die zwei Einzeltechniken und willst anfangen, Notizen und Streichungen zu nutzen.',
      'Schwer: Du kommst mit Paaren zurecht und willst Versteckte Paare, Tripel und X-Wings kennenlernen.',
      'Experte: Du magst lange Logikketten und suchst gern nach Wings und Fisch-Mustern.',
    ],
    notHeading: 'Was die Stufe nicht bestimmt',
    not: [
      'Die Zahl der Vorgaben allein. Unsere leichteren Rätsel starten im Schnitt zwar mit mehr Ziffern, aber die Stufe ergibt sich aus den nötigen Techniken, nicht daraus, wie voll das Raster aussieht.',
      'Wie lange das Lösen dauert. Die Zeit hängt von dir ebenso ab wie vom Rätsel.',
      'Symmetrie oder Aussehen. Ein aufgeräumt wirkendes Raster ist nicht leichter.',
    ],
    faqHeading: 'Häufig gestellte Fragen',
    faq: [
      {
        question: 'Wie entscheidet Sudoku Toki, ob ein Rätsel leicht oder schwer ist?',
        answer:
          'Ein Löser, der sich wie ein Mensch verhält, löst jedes Rätsel und hält die schwerste nötige Technik fest. Diese Technik bestimmt die Stufe, die Einstufung sagt dir also, was du wissen musst, nicht wie viele Zahlen vorgedruckt sind.',
      },
      {
        question: 'Verlangt ein schweres Rätsel jemals Raten?',
        answer:
          'Nein. Rätsel, die der Löser mit unseren zehn benannten Techniken nicht beenden kann, werden bei der Erzeugung verworfen, und die Prüfung wird bei jedem Build der Seite wiederholt.',
      },
      {
        question: 'Warum stuft ihr nicht nach der Zahl der Vorgaben ein?',
        answer:
          'Die Zahl der Vorgaben ist allgemein ein schwacher Anhaltspunkt: Rätsel mit gleich vielen Vorgaben können sich stark darin unterscheiden, welche Techniken sie brauchen. Die Einstufung nach Technik ist ein ehrlicherer Hinweis darauf, wie sich das Lösen anfühlt.',
      },
      {
        question: 'Kann ich sehen, welche Techniken ein Rätsel braucht?',
        answer:
          'Ja. Jede Spielseite hat eine eingeklappte Liste „Techniken, die dieses Rätsel braucht“. Sie ist standardmäßig eingeklappt, weil sie ein Spoiler ist.',
      },
    ],
    strategyLink: 'Die Techniken hinter jeder Stufe lernen',
  },

  about: {
    whoHeading: 'Wer diese Seite macht',
    who: [
      'Sudoku Toki ist ein unabhängiges Projekt. Es wird nicht von einem Verlag oder einem Werbenetzwerk betrieben, und die Anleitungen, der Rätselgenerator und die Seite selbst entstehen gemeinsam in einem Projekt.',
      'Die Seite hat keine Konten, und deine Spiele bleiben in deinem Browser. Sie ist kostenlos und wird durch Google-AdSense-Anzeigen finanziert, die nie im Spielfeld oder im Kinderbereich erscheinen.',
    ],
    guaranteeHeading: 'Das Versprechen: nie raten',
    guarantee: [
      'Jedes Rätsel lässt sich allein mit den zehn benannten Techniken aus unseren Strategie-Anleitungen vollenden, keines braucht Ausprobieren. Ein Löser, der diese Techniken anwendet, läuft bei jedem Build der Seite über die ganze Bibliothek, und der Build bricht ab, sobald auch nur ein Rätsel scheitert.',
      'Bei der letzten Zählung umfasste diese Prüfung {total} Rätsel, und alle {solved} wurden allein mit Logik gelöst.',
    ],
    contactHeading: 'Kontakt',
    contact: 'Fragen, Korrekturen und Ideen sind willkommen. Bitte nutze unsere {link}-Seite, um uns zu erreichen.',
    contactLinkText: 'Kontakt',
    contactLabel: 'Kontakt',
  },

  extras: {
    kids: [
      {
        heading: 'Warum Sudoku für Kinder gut ist',
        paragraphs: [
          'Sudoku für Kinder ist ein sanfter Einstieg ins logische Denken. Das 4×4-Brett hat nur vier Ziffern und vier kleine Blöcke, sodass ein Kind das ganze Rätsel auf einmal überblickt. Das 6×6-Brett gibt etwas mehr zu bedenken und ist ein guter nächster Schritt.',
          'Lesen oder Rechnen ist nicht nötig. Die Kinder setzen jede Zahl so, dass sie sich in keiner Zeile, Spalte und keinem Block wiederholt. Passt eine Zahl nicht, erklärt das Spiel in einfachen Worten warum, statt sie als falsch zu markieren.',
        ],
      },
      {
        heading: 'Tipps für Eltern und Lehrkräfte',
        paragraphs: [
          'Lass dein Kind mit dem 4×4-Brett beginnen und ein Feld suchen, in das nur eine einzige Zahl passt. Bitte es zu erklären, woher es das weiß, denn laut ausgesprochene Gründe sind der Moment, in dem gelernt wird. Es gibt keine Uhr, also auch keinen Druck, schnell zu sein.',
          'Wenn die 4×4-Bretter leicht fallen, geht es mit 6×6 weiter. Macht es deinem Kind Spaß, beginnt das volle 9×9-Spiel mit der leichten Stufe und der Anleitung zu den Regeln.',
        ],
      },
    ],
    printable: [
      {
        heading: 'So funktionieren die Rätsel zum Ausdrucken',
        paragraphs: [
          'Sudoku-Blätter zum Ausdrucken sind für Papier gemacht: große Ziffern, dicke Blocklinien und viel Platz für Notizen. Du wählst, wie viele Rätsel auf eine Seite kommen, von einem großen bis zu sechs kleinen, und druckst die Lösungen getrennt aus.',
          'Jede Stufe hat ein Wochenpaket mit zwölf Rätseln, das sich jede Woche ändert, und auf dieser Seite erstellst du jederzeit ein eigenes Blatt mit zufälligen Rätseln. Jedes Rätsel hat genau eine Lösung und braucht kein Raten, genau wie die Rätsel, die du am Bildschirm spielst.',
        ],
      },
      {
        heading: 'Tipps zum Drucken',
        paragraphs: [
          'Nutze den Druckdialog deines Browsers und wähle „An Seite anpassen“ oder 100 % Skalierung. Schalte Kopf- und Fußzeilen aus, damit das Blatt sauber bleibt. Schwarzweißdruck funktioniert gut, denn das Layout kommt ohne Farbe aus.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: 'Ist „Sudoko“ dasselbe Spiel wie Sudoku?',
      answer:
        'Ja. Viele tippen „Sudoko“, wenn sie Sudoku meinen, und finden dasselbe Rätsel. Gemeint ist das Zahlenrätsel auf 9×9 Feldern, in dem jede Zeile, Spalte und jeder Block die Ziffern 1 bis 9 genau einmal enthält.',
    },
  },
};
