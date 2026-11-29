/**
 * Ausführliche Anleitungen, eine pro Technik. Alle Aussagen beschreiben nur, wie die Technik funktioniert;
 * jede Zahl auf der Seite (wie oft unsere Rätsel sie brauchen, das Beispielbrett) wird beim Build aus der
 * Rätselbibliothek berechnet und nie von Hand geschrieben.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Einzelkandidat im Sudoku: So erkennst du ihn',
    description: 'Was ein Einzelkandidat im Sudoku ist, wie du ihn in Sekunden findest, mit Beispiel samt Zellangaben und den typischen Fehlern.',
    h1: 'Einzelkandidat im Sudoku',
    definition:
      'Ein Einzelkandidat ist eine leere Sudoku-Zelle, für die nur noch ein Kandidat übrig ist, weil alle anderen Ziffern schon in ihrer Zeile, Spalte oder ihrem Block stehen. Genau diese letzte Ziffer muss in die Zelle. Es ist die grundlegendste Sudoku-Technik und die, mit der die meisten Spieler am häufigsten Zellen füllen.',
    whenToUse: [
      'Das Raster ist rund um eine Zelle fast voll, und Zeile, Spalte und Block enthalten schon mehrere Ziffern.',
      'Du hast gerade eine Ziffer eingetragen und willst prüfen, welche Nachbarzellen davon betroffen sind.',
      'Du arbeitest mit Notizen, und in einer Zelle ist nur noch eine Notiz übrig.',
      'Du hängst bei einem schwierigeren Muster fest und hast schon länger nicht mehr nach den Grundlagen gesucht.',
    ],
    spot: [
      'Wähle eine leere Zelle, am besten eine, in deren Zeile, Spalte und Block schon viele Ziffern stehen.',
      'Sammle die Ziffern aus der Zeile der Zelle und ergänze die aus ihrer Spalte und ihrem Block.',
      'Streiche diese Ziffern aus 1 bis 9.',
      'Bleibt genau eine Ziffer übrig, trägst du sie ein. Bleiben zwei oder mehr, wendest du dich der nächsten Zelle zu.',
      'Sieh dir nach dem Eintragen die 20 Zellen an, die mit der Zelle eine Zeile, Spalte oder einen Block teilen. Jede von ihnen kann einen Kandidaten verloren haben und jetzt ein Einzelkandidat sein.',
    ],
    why: [
      'Sudoku verlangt jede Ziffer genau einmal in jeder Zeile, Spalte und jedem Block. Eine Zelle sieht 20 andere Zellen: acht in ihrer Zeile, acht in ihrer Spalte und vier weitere in ihrem Block, die nicht schon in Zeile oder Spalte liegen. Jede Ziffer, die unter diesen 20 steht, scheidet für die Zelle aus.',
      'Sind acht verschiedene Ziffern ausgeschlossen, ist die neunte der einzige erlaubte Wert. Es gibt nichts abzuwägen und nichts zu raten: Das Brett legt die Zelle von selbst fest.',
      'Einzelkandidaten brauchen keine Vorbereitung: Du kannst sie anwenden, wenn du nur das Brett vor dir hast. In unserer Schwierigkeitsleiter stehen sie ganz unten, denn ein leichtes Rätsel braucht nie etwas Schwereres als einen Einzelkandidaten oder Versteckten Einzelkandidaten.',
      'Erkennst du Einzelkandidaten schnell, ist die nächste Fähigkeit, zu merken, wann keiner mehr übrig ist. Dann ist der Moment, Notizen einzuschalten und Versteckte Einzelkandidaten zu suchen, danach Streichungen wie Paare.',
    ],
    facts: { cells: '1 Zelle', effect: 'Trägt eine Ziffer ein' },
    compare:
      'Ein Einzelkandidat nimmt eine Zelle in den Blick und fragt, welche Ziffern sie noch aufnehmen kann. Ein Versteckter Einzelkandidat nimmt eine Einheit in den Blick und fragt, welche Zelle noch eine Ziffer aufnehmen kann. Beide Sichtweisen finden denselben Typ erzwungener Züge aus entgegengesetzter Richtung, deshalb wechseln starke Spieler zwischen ihnen.',
    mistakes: [
      'Eine Ziffer im Block übersehen. Viele prüfen Zeile und Spalte sorgfältig und vergessen, dass auch der Block Ziffern ausschließt.',
      'Eine Ziffer mitzählen, die nur eine Notiz ist. Nur eingetragene Ziffern schließen andere aus, nie Notizen.',
      'Eine Ziffer nach einem langen Suchdurchgang eintragen, ohne noch einmal zu prüfen. Steckt auf dem Brett ein früherer Fehler, kann ein „Einzelkandidat“ falsch sein.',
      'Nach einer Eintragung aufhören. Jede neue Ziffer kann in einer Nachbarzelle den nächsten Einzelkandidaten erzeugen.',
    ],
    tips: [
      'Beginne mit den Zellen im vollsten Block. Je mehr Ziffern ein Block schon enthält, desto weniger Kandidaten haben seine leeren Zellen.',
      'Suche Ziffer für Ziffer ebenso wie Zelle für Zelle. Zu fragen, wo eine 7 in einem Block noch hinpasst, ist die Sicht des Versteckten Einzelkandidaten und findet Züge, die die Zellsicht übersieht.',
      'Prüfe nach dem Eintragen einer Ziffer sofort ihre 20 Nachbarzellen, statt die Suche oben neu zu beginnen. Einzelkandidaten kommen oft in Ketten.',
    ],
    faq: [
      {
        question: 'Was ist der Unterschied zwischen Einzelkandidat und Verstecktem Einzelkandidat?',
        answer:
          'Ein Einzelkandidat ist eine Zelle mit nur noch einem Kandidaten. Ein Versteckter Einzelkandidat ist eine Ziffer, die in einer Zeile, Spalte oder einem Block nur eine mögliche Zelle hat, auch wenn diese Zelle noch weitere Kandidaten zeigt. Beide tragen eine Ziffer ein, aber du schaust auf Verschiedenes: beim Einzelkandidaten auf eine Zelle, beim Versteckten Einzelkandidaten auf eine Einheit.',
      },
      {
        question: 'Brauche ich Notizen, um Einzelkandidaten zu finden?',
        answer:
          'Nein. Du kannst sie finden, indem du Zeile, Spalte und Block einer Zelle im Kopf durchgehst. Mit Notizen geht es leichter, denn eine Zelle mit nur einer Notiz ist auf einen Blick ein Einzelkandidat. Die automatischen Notizen im Spiel tragen sie für dich ein.',
      },
      {
        question: 'Lässt sich ein ganzes Rätsel nur mit Einzelkandidaten lösen?',
        answer:
          'Manche sehr leichte Rätsel schon. Die meisten brauchen zusätzlich Versteckte Einzelkandidaten, und schwerere verlangen Streichtechniken wie Paare. Unsere leichten Rätsel sind so gebaut, dass die beiden Einzeltechniken immer reichen.',
      },
      {
        question: 'Warum probiert der Löser zuerst Einzelkandidaten?',
        answer:
          'Sie sind der einfachste Zug und brauchen nie Notizen. Ein Löser, der immer den einfachsten verfügbaren Schritt wählt, stuft ein Rätsel nach der schwersten Technik ein, die es wirklich braucht. So legen wir die Schwierigkeitsstufen fest.',
      },
    ],
  },
  'hidden-single': {
    title: 'Versteckter Einzelkandidat im Sudoku einfach erklärt',
    description: 'So findest du einen Versteckten Einzelkandidaten im Sudoku: die eine Zelle, in die eine Ziffer in einer Zeile, Spalte oder einem Block passt.',
    h1: 'Versteckter Einzelkandidat im Sudoku',
    definition:
      'Ein Versteckter Einzelkandidat ist eine Ziffer, die in einer Zeile, Spalte oder einem Block nur in eine einzige Zelle passt, auch wenn diese Zelle noch mehrere Kandidaten hat. Da die Ziffer irgendwo in der Einheit stehen muss, gehört sie in diese Zelle. Mit Versteckten Einzelkandidaten knackst du die meisten leichten und viele mittlere Sudokus.',
    whenToUse: [
      'In einem Block, einer Zeile oder Spalte fehlt eine Ziffer, von der schon mehrere Exemplare an anderer Stelle auf dem Brett stehen.',
      'Die Suche nach Einzelkandidaten findet keine Züge mehr.',
      'Du arbeitest mit Notizen, und eine Ziffer steht innerhalb einer Einheit nur in den Notizen einer einzigen Zelle.',
      'Du willst schnell suchen: Nimm eine Ziffer und prüfe alle neun Blöcke auf sie.',
    ],
    spot: [
      'Wähle eine Ziffer, zum Beispiel die 5, und einen Block, in dem sie noch nicht steht.',
      'Suche jede 5 auf dem Brett, die mit dem Block eine Zeile oder Spalte teilt. Streiche diese Zeilen und Spalten im Block.',
      'Streiche auch alle Zellen im Block, die schon gefüllt sind.',
      'Bleibt genau eine leere Zelle übrig, gehört die 5 dorthin. Bleiben zwei oder mehr, probiere einen anderen Block oder eine andere Ziffer.',
      'Wiederhole dieselbe Suche für Zeilen und Spalten. Dort entdeckst du Versteckte Einzelkandidaten, die dir in den Blöcken entgehen.',
    ],
    why: [
      'Jede Einheit muss jede Ziffer genau einmal enthalten. Ist eine Ziffer in allen Zellen einer Einheit bis auf eine blockiert, bleibt nur noch ein Weg, wie die Einheit ihr Exemplar dieser Ziffer bekommt.',
      'Die Zelle kann noch mit anderen Kandidaten überfüllt aussehen, deshalb heißt der Einzelkandidat „versteckt“. Diese anderen Kandidaten spielen keine Rolle: Sobald die Ziffer dort feststeht, ist die Zelle diese Ziffer.',
      'Versteckte Einzelkandidaten sind der Hauptgrund, warum sich leichte Rätsel unkompliziert anfühlen. Manche leichten Rätsel dieser Bibliothek lassen sich nicht allein mit Einzelkandidaten beenden, aber Einzelkandidaten und Versteckte Einzelkandidaten zusammen beenden jedes einzelne.',
      'Die Technik lässt sich auch gut ausbauen. Beim Lösen mit Notizen zeigt sich ein Versteckter Einzelkandidat als Ziffer, die innerhalb einer Einheit in den Notizen genau einer Zelle steht, und du kannst systematisch danach suchen, ganz ohne Raten.',
    ],
    facts: { cells: '1 Zelle in einer Zeile, Spalte oder einem Block', effect: 'Trägt eine Ziffer ein' },
    compare:
      'Ein Einzelkandidat geht von einer Zelle aus und stellt fest, dass nur eine Ziffer passt. Ein Versteckter Einzelkandidat geht von einer Einheit aus und stellt fest, dass nur eine Zelle für eine Ziffer passt. Eine Zelle kann ein Versteckter Einzelkandidat sein und trotzdem fünf Kandidaten tragen, was eine Suche nach Einzelkandidaten nie anzeigen würde.',
    mistakes: [
      'Nur Blöcke absuchen. Zeilen und Spalten verbergen Einzelkandidaten, die die Blocksicht nicht zeigt.',
      'Vergessen, dass eine eingetragene Ziffer im Block ihre ganze Zeile und Spalte sperrt, nicht nur die eigene Zelle.',
      'Die Suche nach einer Ziffer für beendet halten. Verschiedene Ziffern verstecken sich in verschiedenen Einheiten, also prüfe alle neun.',
      'Notizen durcheinanderbringen. Ein Versteckter Einzelkandidat verlangt, dass die Ziffer in den Kandidaten aller anderen Zellen der Einheit fehlt, nicht nur in deinen Notizen.',
    ],
    tips: [
      'Suche zuerst in Blöcken. Ein Block, um den herum schon drei oder vier Exemplare einer Ziffer stehen, hat meist nur noch eine Lücke für diese Ziffer.',
      'Nimm eine Ziffer nach der anderen und gehe alle neun Blöcke durch, bevor du zur nächsten wechselst. Ziffern, die auf dem Brett schon häufig sind, sind am ergiebigsten.',
      'Hat eine Zeile oder Spalte für eine Ziffer nur noch eine leere Zelle, ist das ebenfalls ein Versteckter Einzelkandidat. Prüfe Linien, wenn die Blocksuche nichts mehr bringt.',
    ],
    faq: [
      {
        question: 'Warum heißt es Versteckter Einzelkandidat?',
        answer:
          'Die Zelle, die gewinnt, hat noch mehrere Kandidaten, die richtige Ziffer ist also zwischen ihnen versteckt. Du siehst sie nur, wenn du die ganze Einheit betrachtest und merkst, dass keine andere Zelle diese Ziffer aufnehmen kann.',
      },
      {
        question: 'Was ist leichter zu finden, ein Einzelkandidat oder ein Versteckter Einzelkandidat?',
        answer:
          'Die meisten finden zuerst Einzelkandidaten, weil sie nur eine Zelle betreffen. Versteckte Einzelkandidaten verlangen etwas mehr Suchen, sind aber genauso verlässlich. Erfahrene Löser suchen sie zuerst in Blöcken, denn ein Block mit drei oder vier gesperrten Zeilen und Spalten hat oft nur noch eine Lücke.',
      },
      {
        question: 'Kommen Versteckte Einzelkandidaten auch in schweren Rätseln vor?',
        answer:
          'Ja. Jede Schwierigkeitsstufe nutzt sie, denn sie sind der günstigste Weg, voranzukommen, sobald sich das Raster zu füllen beginnt. Wie viele Rätsel unserer Bibliothek sie brauchen, siehst du in der Tabelle auf dieser Seite, Stufe für Stufe.',
      },
      {
        question: 'Kann ein Versteckter Einzelkandidat falsch sein?',
        answer:
          'Nicht, wenn das Brett stimmt. Die Technik wiederholt nur eine Sudoku-Regel. Widerspricht ein Versteckter Einzelkandidat etwas anderem, wurde früher eine Ziffer falsch eingetragen, und der Widerspruch ist ein Zeichen, zurückzuschauen.',
      },
    ],
  },
  'naked-pair': {
    title: 'Nacktes Paar im Sudoku: Schritt-für-Schritt-Anleitung',
    description: 'Das Nackte Paar im Sudoku lernen: zwei Zellen mit denselben zwei Kandidaten. So erkennst du es, mit Beispiel und häufigen Fehlern.',
    h1: 'Nacktes Paar im Sudoku',
    definition:
      'Ein Nacktes Paar sind zwei Zellen in derselben Zeile, Spalte oder demselben Block, die genau dieselben zwei Kandidaten enthalten und sonst nichts. Diese zwei Ziffern müssen diese zwei Zellen füllen, also kannst du sie aus allen anderen Zellen der Einheit streichen. Nackte Paare sind die erste Streichtechnik, die die meisten Spieler lernen.',
    whenToUse: [
      'Einzelkandidaten helfen nicht mehr weiter, und du hast Notizen für das ganze Raster eingetragen.',
      'Eine Zeile, Spalte oder ein Block hat mehrere leere Zellen, von denen die meisten nur zwei oder drei Kandidaten haben.',
      'Zwei Zellen einer Einheit zeigen dieselben zwei Ziffern und sonst nichts.',
      'Eine Einheit hat nur noch wenige leere Zellen, denn dort sind Paare am leichtesten zu sehen.',
    ],
    spot: [
      'Trage für alle leeren Zellen die Kandidaten ein oder schalte die automatischen Notizen an.',
      'Wähle eine Zeile, Spalte oder einen Block und suche Zellen mit genau zwei Kandidaten.',
      'Finde zwei davon in derselben Einheit, die dieselben zwei Ziffern enthalten, zum Beispiel 3 und 8.',
      'Streiche diese beiden Ziffern aus den Notizen aller anderen Zellen der Einheit.',
      'Prüfe, ob eine Zelle jetzt nur noch einen Kandidaten hat, und halte in den Nachbareinheiten nach einem neuen Paar Ausschau.',
    ],
    why: [
      'Zwei Zellen, die nur die Ziffern 3 und 8 aufnehmen können, verbrauchen diese beiden Ziffern zusammen. Eine Zelle wird eine 3 und die andere eine 8, auch wenn du noch nicht weißt, welche welche ist.',
      'Die Einheit braucht eine 3 und eine 8, und das Paar hat beide bereits belegt. Keine andere Zelle der Einheit kann eine 3 oder 8 sein, also lassen sich diese Kandidaten gefahrlos streichen.',
      'Das Nackte Paar ist die erste Technik, die Kandidaten entfernt, statt eine Ziffer einzutragen. Dieser Wechsel der Denkweise ist wichtig: Ab hier bedeutet Fortschritt meist, Notizen zu verkleinern, bis ein Einzelkandidat erscheint.',
      'Es führt außerdem die Idee hinter jeder Mengentechnik ein. Können n Zellen einer Einheit zusammen nur n Ziffern aufnehmen, gehören diese Ziffern in diese Zellen. Das Nackte Tripel und die versteckten Mengen sind dieselbe Idee in anderer Größe.',
    ],
    facts: { cells: '2 Zellen in einer Zeile, Spalte oder einem Block', effect: 'Streicht 2 Ziffern im Rest der Einheit' },
    compare:
      'Ein Nacktes Paar ist in den Notizen sichtbar: Zwei Zellen zeigen dieselben zwei Ziffern und sonst nichts. Ein Verstecktes Paar ist das Spiegelbild, bei dem zwei Ziffern nur in zwei Zellen vorkommen, diese Zellen aber noch weitere Kandidaten tragen. Das Nackte Paar streicht Ziffern in anderen Zellen, das Versteckte Paar streicht Ziffern in den eigenen Zellen des Paares.',
    mistakes: [
      'Zwei Zellen als Paar werten, obwohl sie nur eine Ziffer teilen. Beide Zellen müssen genau dieselben zwei Kandidaten enthalten.',
      'Eine Zelle mit drei Kandidaten einbeziehen. Eine Paarzelle hat zwei und nicht mehr, sonst gehört sie zu einem anderen Muster.',
      'Die Ziffern in den Zellen des Paares selbst streichen. Gestrichen wird nur in den anderen Zellen der Einheit.',
      'Ein Paar über zwei Einheiten hinweg anwenden, die nur ausgerichtet aussehen. Die Zellen müssen eine Zeile, eine Spalte oder einen Block teilen.',
    ],
    tips: [
      'Durchsuche zuerst Einheiten mit den wenigsten leeren Zellen. Paare sind am leichtesten zu sehen, wenn nur noch vier oder fünf Zellen übrig sind.',
      'Suche vor allem anderen Zellen mit zwei Kandidaten und vergleiche jede mit den anderen Zwei-Kandidaten-Zellen in ihrer Zeile, Spalte und ihrem Block.',
      'Prüfe nach jedem Paar die Zellen, die du verändert hast. Ein Nacktes Paar hinterlässt oft einen Einzelkandidaten in derselben Einheit.',
    ],
    faq: [
      {
        question: 'Was ist ein Nacktes Paar im Sudoku?',
        answer:
          'Es sind zwei Zellen in einer Zeile, Spalte oder einem Block, deren einzige Kandidaten dieselben zwei Ziffern sind. Zusammen müssen sie beide Ziffern aufbrauchen, also kannst du diese Ziffern aus den anderen Zellen der Einheit streichen.',
      },
      {
        question: 'Kann ein Nacktes Paar gleichzeitig in einem Block und einer Zeile liegen?',
        answer:
          'Ja. Liegen beide Zellen im selben Block und in derselben Zeile, wirkt das Paar in beiden Einheiten, und du kannst die zwei Ziffern im Rest der Zeile und im Rest des Blocks streichen.',
      },
      {
        question: 'Was ist der Unterschied zwischen Nacktem Paar und Hinweisendem Paar?',
        answer:
          'Ein Nacktes Paar sind zwei Zellen mit identischen Kandidaten in einer Einheit. Ein Hinweisendes Paar ist eine einzelne Ziffer, die innerhalb eines Blocks auf eine Linie beschränkt ist. Die Namen klingen ähnlich, die Logik ist aber eine andere: Das eine betrifft zwei Ziffern in zwei Zellen, das andere eine Ziffer auf einer Linie.',
      },
      {
        question: 'Brauche ich Notizen für Nackte Paare?',
        answer:
          'In der Praxis ja. Paare sind schwer zu sehen, wenn die Kandidaten nicht notiert sind. Schalte Notizen oder die automatischen Notizen ein, bevor du danach suchst.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Hinweisendes Paar im Sudoku einfach erklärt',
    description: 'Hinweisende Paare und Tripel im Sudoku: Ist eine Ziffer in einem Block auf eine Linie beschränkt, streichst du sie im Rest der Linie. Mit Beispiel.',
    h1: 'Hinweisendes Paar im Sudoku',
    definition:
      'Ein Hinweisendes Paar ist eine Ziffer, deren einzige Kandidaten in einem Block auf einer Zeile oder einer Spalte liegen. Da der Block die Ziffer auf genau dieser Linie unterbringen muss, kannst du sie im Rest der Linie außerhalb des Blocks streichen. Liegen drei Zellen auf der Linie, heißt dasselbe Muster Hinweisendes Tripel.',
    whenToUse: [
      'Die Einzelkandidaten sind ausgegangen, und du hast Notizen auf dem Brett.',
      'In einem Block liegen alle Kandidaten einer Ziffer in einer Zeile oder einer Spalte dieses Blocks.',
      'Eine Zeile oder Spalte, die einen Block kreuzt, hat dieselbe Ziffer als Kandidat in vielen Zellen, und du vermutest, dass der Block dafür verantwortlich ist.',
      'Du suchst eine Streichung, für die du kein Paar identischer Zellen brauchst.',
    ],
    spot: [
      'Wähle einen Block und eine Ziffer, die darin noch nicht eingetragen ist.',
      'Markiere alle Zellen im Block, in denen diese Ziffer noch Kandidat ist.',
      'Prüfe, ob alle diese Zellen in derselben Zeile oder derselben Spalte liegen.',
      'Wenn ja, gehe diese Linie außerhalb des Blocks entlang und streiche die Ziffer in allen anderen Zellen.',
      'Suche in den veränderten Zellen nach neuen Einzelkandidaten und wiederhole das mit den anderen Ziffern des Blocks.',
    ],
    why: [
      'Der Block muss die Ziffer irgendwo unterbringen, und jeder erlaubte Platz liegt auf einer Linie. Egal, welche Zelle die Ziffer am Ende bekommt: Sie liegt auf dieser Linie.',
      'Auch die Linie braucht genau ein Exemplar der Ziffer, und das liefert der Block. Jede weitere Zelle derselben Linie außerhalb des Blocks würde der Linie ein zweites Exemplar geben, also ist die Ziffer dort unmöglich.',
      'Hinweisende Paare und Block-Linien-Reduktion heißen Schnittmengen-Techniken, weil sie dort wirken, wo sich ein Block und eine Linie kreuzen. Sie brauchen keine Paare identischer Zellen, nur eine Ziffer, die in eine Überschneidung gepresst ist.',
      'Viele mittlere Rätsel stocken genau hier: Die Notizen sind voll, Einzelkandidaten sind weg, und es gibt kein Paar, aber eine Ziffer sitzt in einem Block auf einer einzigen Linie. Das zu erkennen, ist oft der Zug, der den Rest des Rätsels öffnet.',
    ],
    facts: { cells: '2–3 Zellen in einem Block, auf einer Linie', effect: 'Streicht 1 Ziffer im Rest dieser Linie' },
    compare:
      'Hinweisende Paare und Block-Linien-Reduktion sind zwei Richtungen derselben Idee. Beim Hinweisenden Paar beschränkt der Block eine Ziffer auf eine Linie, und gestrichen wird entlang der Linie außerhalb des Blocks. Bei der Block-Linien-Reduktion beschränkt die Linie eine Ziffer auf einen Block, und gestrichen wird im Block außerhalb der Linie.',
    mistakes: [
      'Die Ziffer im Block streichen. Gestrichen wird auf der Linie außerhalb des Blocks, denn die Ziffer gehört im Block weiterhin irgendwohin.',
      'Das Muster gelten lassen, obwohl die Kandidaten auf zwei verschiedenen Linien liegen. Alle Zellen im Block müssen dieselbe Linie teilen.',
      'Eine dritte Zelle übersehen. Hat eine dritte Zelle im Block die Ziffer ebenfalls, muss sie auf derselben Linie liegen, sonst gibt es das Muster nicht.',
      'Das Muster mit einer Ziffer anwenden, die im Block schon eingetragen ist. Eine eingetragene Ziffer lässt keine Kandidaten übrig, über die man nachdenken könnte.',
    ],
    tips: [
      'Arbeite Block für Block, eine Ziffer auf einmal. Markiere für jede Ziffer ihre übrigen Zellen im Block und sieh nach, ob sie auf einer Linie liegen.',
      'Ein Block mit nur zwei oder drei Zellen für eine Ziffer ist der beste Ort zum Suchen.',
      'Ist eine Zeile oder Spalte voll mit den Notizen einer Ziffer, prüfe, welchen Block sie kreuzt. Die Ursache ist oft ein Hinweisendes Paar in diesem Block.',
    ],
    faq: [
      {
        question: 'Warum heißt es Hinweisendes Paar?',
        answer:
          'Die beiden Kandidatenzellen im Block „zeigen“ entlang ihrer gemeinsamen Zeile oder Spalte. Auf dieser Linie, außerhalb des Blocks, findet die Streichung statt.',
      },
      {
        question: 'Ist ein Hinweisendes Tripel etwas anderes als ein Hinweisendes Paar?',
        answer:
          'Nur in der Zahl der Zellen. Teilen drei Zellen im Block eine Linie, ist die Logik exakt dieselbe. Wir behandeln beides als eine Technik und nennen sie Hinweisendes Paar.',
      },
      {
        question: 'Wie hängen Hinweisende Paare und Block-Linien-Reduktion zusammen?',
        answer:
          'Sie sind Spiegelbilder. Ein Hinweisendes Paar beginnt im Block und streicht entlang einer Linie. Die Block-Linien-Reduktion beginnt auf einer Linie und streicht im Block. Zusammen nennt man sie oft Schnittmengen-Streichung oder Locked Candidates.',
      },
      {
        question: 'Brauche ich Notizen, um ein Hinweisendes Paar zu finden?',
        answer:
          'Notizen helfen sehr. Ohne sie müsstest du alle Kandidaten einer Ziffer im ganzen Block im Kopf behalten. Mit Notizen siehst du, dass die Ziffer auf einer Linie sitzt.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Block-Linien-Reduktion im Sudoku einfach erklärt',
    description: 'Block-Linien-Reduktion im Sudoku: Ist eine Ziffer in einer Zeile oder Spalte auf einen Block beschränkt, streichst du sie im Rest des Blocks.',
    h1: 'Block-Linien-Reduktion im Sudoku',
    definition:
      'Die Block-Linien-Reduktion greift, wenn alle Kandidaten einer Ziffer in einer Zeile oder Spalte in einem einzigen Block liegen. Die Linie muss ihr Exemplar der Ziffer in diesem Block unterbringen, also kannst du die Ziffer aus den anderen Zellen des Blocks streichen. Sie ist das Spiegelbild des Hinweisenden Paares.',
    whenToUse: [
      'Du hast Notizen auf dem Brett, und Einzelkandidaten und Hinweisende Paare liefern keine Züge mehr.',
      'Ein Block hat viele Kandidaten für eine Ziffer, und du vermutest, dass eine Zeile oder Spalte diese Ziffer beansprucht.',
      'Eine Zeile oder Spalte hat für eine Ziffer nur noch zwei oder drei Zellen, alle in einem Block.',
      'Du willst einen überfüllten Block aufräumen, ohne ein Paar passender Zellen zu finden.',
    ],
    spot: [
      'Wähle eine Zeile oder Spalte und eine Ziffer, die darauf noch nicht eingetragen ist.',
      'Markiere die Zellen dieser Linie, in denen die Ziffer noch Kandidat ist.',
      'Prüfe, ob alle diese Zellen im selben Block liegen.',
      'Wenn ja, streiche die Ziffer in jeder Zelle dieses Blocks, die nicht auf der Linie liegt.',
      'Suche in den veränderten Zellen nach neuen Einzelkandidaten und wiederhole das mit den anderen Ziffern und Linien.',
    ],
    why: [
      'Die Linie braucht ein Exemplar der Ziffer, und jede Zelle, in die es passen könnte, liegt in einem einzigen Block. Also steht das Exemplar der Linie in diesem Block.',
      'Ein Block enthält jede Ziffer genau einmal. Steht das Exemplar der Linie schon im Block, kann keine andere Zelle des Blocks dieselbe Ziffer tragen. Diese Kandidaten im Rest des Blocks lassen sich streichen.',
      'Die Block-Linien-Reduktion lernen die meisten als zweite des Paares, denn sie betrachtet das Brett aus Sicht der Linie. Sie ist genauso häufig wie das Hinweisende Paar, und zusammen lösen beide viele festgefahrene mittlere Rätsel.',
      'Eine gute Gewohnheit ist, beide als eine Suche zu behandeln. Prüfe für jede Ziffer, ob sie in einem Block auf eine Linie oder auf einer Linie auf einen Block beschränkt ist, und wende an, was du findest.',
    ],
    facts: { cells: '2–3 Zellen in einer Zeile oder Spalte, innerhalb eines Blocks', effect: 'Streicht 1 Ziffer im Rest des Blocks' },
    compare:
      'Beide Techniken drehen sich um eine Ziffer, die auf die Überschneidung von Block und Linie beschränkt ist. Die Block-Linien-Reduktion geht von der Linie aus und räumt den Block auf. Ein Hinweisendes Paar geht vom Block aus und räumt die Linie auf. Wenn du eines kennst, erkennst du das andere, indem du die Einheit zuerst wechselst, die du dir ansiehst.',
    mistakes: [
      'Die Linie statt den Block aufräumen. Gestrichen wird im Block, in den Zellen, die nicht auf der Linie liegen.',
      'Übersehen, dass alle Kandidaten der Linie in einem Block liegen müssen. Verteilen sie sich auf zwei Blöcke, folgt nichts.',
      'Das Muster mit der falschen Ziffer lesen. Jede Ziffer wird für sich geprüft, eine nach der anderen.',
      'Das Muster auslassen, weil die Zellen nicht nebeneinanderliegen. Die Block-Linien-Reduktion funktioniert, egal ob die Zellen sich berühren oder nicht.',
    ],
    tips: [
      'Wähle eine Zeile oder Spalte und eine Ziffer und frage dich, in wie vielen Zellen der Linie sie noch stehen kann. Zwei oder drei Zellen sind ideal.',
      'Liegen diese Zellen alle in einem Block, ist das Muster da. Merke dir, welche Zellen des Blocks nicht auf der Linie liegen.',
      'Prüfe die Linien, die einen Block mit vielen Notizen kreuzen. Ein überfüllter Block wird oft von einer Linie reduziert.',
    ],
    faq: [
      {
        question: 'Was ist Block-Linien-Reduktion im Sudoku?',
        answer:
          'Eine Technik, bei der alle Kandidaten einer Ziffer in einer Zeile oder Spalte in einem Block liegen. Der Block ist dann der einzige Platz, an dem die Linie die Ziffer unterbringen kann, also wird die Ziffer im Rest des Blocks gestrichen.',
      },
      {
        question: 'Ist Block-Linien-Reduktion dasselbe wie ein Hinweisendes Paar?',
        answer:
          'Nein, aber sie sind eng verwandt. Ein Hinweisendes Paar streicht eine Ziffer auf einer Linie außerhalb eines Blocks. Die Block-Linien-Reduktion streicht eine Ziffer in einem Block außerhalb einer Linie. Manche Anleitungen nennen beides „Locked Candidates“.',
      },
      {
        question: 'Wie merke ich mir, in welche Richtung es geht?',
        answer:
          'Frage dich, welche Einheit die Ziffer festhält. Beschränkt ein Block sie auf eine Linie, räumst du den Rest der Linie auf. Beschränkt eine Linie sie auf einen Block, räumst du den Rest des Blocks auf.',
      },
      {
        question: 'Warum kommt diese Technik in mittleren Rätseln vor?',
        answer:
          'Sie braucht Notizen und etwas Suchen, aber nur eine Ziffer auf einmal und keine passenden Paare. Damit liegt sie eine Stufe über den Einzelkandidaten und eine unter Zellpaaren mit identischen Kandidaten, und genau dort steht sie in unserer Schwierigkeitsleiter.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Verstecktes Paar im Sudoku: So funktioniert es',
    description: 'So findest du ein Verstecktes Paar im Sudoku: zwei Ziffern, die in einer Einheit nur in zwei Zellen passen. Mit Beispiel und häufigen Fehlern.',
    h1: 'Verstecktes Paar im Sudoku',
    definition:
      'Ein Verstecktes Paar sind zwei Ziffern, die in einer Zeile, Spalte oder einem Block nur in dieselben zwei Zellen passen. Diese beiden Zellen müssen genau diese zwei Ziffern aufnehmen, also kannst du alle anderen Kandidaten in ihnen streichen. Versteckt heißt es, weil das Paar zwischen weiteren Kandidaten der beiden Zellen verborgen ist.',
    whenToUse: [
      'Du hast Notizen auf dem Brett, und es gibt keine Einzelkandidaten, Hinweisenden Paare oder Nackten Paare mehr.',
      'Zwei Ziffern stehen in einer Einheit nur in den Notizen von zwei Zellen, die aber auch andere Ziffern zeigen.',
      'Eine Einheit hat eine Handvoll leerer Zellen, und ein paar Ziffern tauchen immer an denselben Stellen auf.',
      'Du vermutest ein Nacktes Paar, findest aber keine identischen Zellen.',
    ],
    spot: [
      'Wähle eine Zeile, Spalte oder einen Block mit mehreren leeren Zellen und trage alle Kandidaten ein.',
      'Zähle für jede Ziffer, die in der Einheit fehlt, in wie vielen Zellen sie noch als Kandidat steht.',
      'Suche zwei Ziffern, die jeweils in genau zwei Zellen vorkommen, und zwar in denselben zwei Zellen.',
      'Streiche in diesen beiden Zellen jeden Kandidaten außer den zwei Ziffern des Paares.',
      'Prüfe, ob in den Zellen mit weniger Kandidaten neue Einzelkandidaten oder Paare entstanden sind.',
    ],
    why: [
      'Die Einheit braucht je ein Exemplar der beiden Ziffern, und jede Ziffer hat nur dieselben zwei Zellen zur Auswahl. Eine Zelle nimmt die eine Ziffer, die andere Zelle die andere.',
      'Beide Zellen sind damit vergeben. Alles andere, was sie noch aufführen, kann dort nie stehen, also lassen sich diese übrigen Kandidaten streichen.',
      'Versteckte Paare spiegeln Nackte Paare, und in einer Einheit mit wenigen leeren Zellen ergänzen sich beide Sichtweisen. Hat die Einheit sechs leere Zellen, entspricht ein Verstecktes Paar darunter einem Nackten Quadrupel in den anderen vier, weshalb die versteckte Form in einer vollen Einheit oft leichter zu sehen ist.',
      'Unsere schweren Rätsel sind die ersten, die diese Technik brauchen, denn sie verlangt vollständige Notizen und ein bewusstes Zählen. An den Übungsstellungen zu üben ist der schnellste Weg zu lernen, wie ein Verstecktes Paar in echten Notizen aussieht.',
    ],
    facts: { cells: '2 Zellen in einer Zeile, Spalte oder einem Block', effect: 'Streicht die übrigen Kandidaten in diesen 2 Zellen' },
    compare:
      'Ein Nacktes Paar streicht seine zwei Ziffern in den anderen Zellen der Einheit. Ein Verstecktes Paar macht das Gegenteil und streicht alles außer dem Paar in den eigenen zwei Zellen. Ein Nacktes Paar ist leicht zu sehen, sobald Notizen eingetragen sind. Ein Verstecktes Paar verlangt, dass du zählst, in wie vielen Zellen jede Ziffer steht.',
    mistakes: [
      'Ein Verstecktes Paar mit einem Nackten Paar verwechseln. Prüfe, welche Zellen zusätzliche Kandidaten tragen, bevor du entscheidest, wo gestrichen wird.',
      'Zwei Ziffern gelten lassen, die nur eine Zelle teilen. Beide Ziffern müssen auf dieselben zwei Zellen beschränkt sein.',
      'Die Ziffern des Paares im Rest der Einheit streichen. Gestrichen wird in den beiden Paarzellen selbst.',
      'Zellen aus veralteten Notizen zählen. Ein einziger überholter Kandidat kann das Muster zerstören oder ein falsches vortäuschen.',
    ],
    tips: [
      'Zähle, statt nur zu schauen. Zähle für jede Ziffer, die in der Einheit fehlt, die Zellen, die sie noch aufführen, und suche Ziffern, die in genau zwei Zellen vorkommen.',
      'Zwei solche Ziffern, die dieselben zwei Zellen teilen, bilden das Paar. Schreibe sie auf, bevor du anfängst zu streichen.',
      'Dreh die Frage um, wenn du nicht weiterkommst: Ein Nacktes Paar in den anderen Zellen der Einheit bedeutet oft ein Verstecktes Paar in den eigenen Zellen des Paares.',
    ],
    faq: [
      {
        question: 'Wie unterscheidet sich ein Verstecktes Paar von einem Nackten Paar?',
        answer:
          'Beim Nackten Paar zeigen die zwei Zellen nur zwei Kandidaten, und du streichst diese Ziffern anderswo. Beim Versteckten Paar zeigen die zwei Zellen auch zusätzliche Kandidaten, und du streichst diese. Versteckte Paare sind die umgekehrte Sicht derselben Logik.',
      },
      {
        question: 'Gibt es Versteckte Einzelkandidaten, Paare und Tripel?',
        answer:
          'Ja. Versteckte Mengen gibt es in den Größen eins, zwei, drei und vier. Ein Versteckter Einzelkandidat ist der Fall mit Größe eins, ein Verstecktes Paar braucht zwei Ziffern in zwei Zellen. Unsere Anleitungen behandeln den Versteckten Einzelkandidaten und das Versteckte Paar sowie den Einzelkandidaten, das Nackte Paar und das Nackte Tripel.',
      },
      {
        question: 'Warum ist ein Verstecktes Paar schwerer als ein Nacktes Paar?',
        answer:
          'Die Zellen eines Nackten Paares sehen auf einen Blick gleich aus. Die Zellen eines Versteckten Paares tragen weitere Ziffern, du musst also zählen, wohin jede Ziffer passt. Dieses zusätzliche Zählen ist der Grund, warum wir es eine Stufe höher einstufen.',
      },
      {
        question: 'Kann ein Verstecktes Paar in einem Block, einer Zeile und einer Spalte vorkommen?',
        answer:
          'Es liegt in jeder Einheit, die beide Zellen enthält. Teilen die beiden Zellen eine Zeile und einen Block, gilt das Muster in beiden Einheiten, und jede Sicht findet es.',
      },
    ],
  },
  'naked-triple': {
    title: 'Nacktes Tripel im Sudoku einfach erklärt',
    description: 'Was ein Nacktes Tripel im Sudoku ist: drei Zellen, die zusammen nur drei Kandidaten haben. So erkennst du es, mit Beispiel.',
    h1: 'Nacktes Tripel im Sudoku',
    definition:
      'Ein Nacktes Tripel sind drei Zellen in derselben Zeile, Spalte oder demselben Block, deren Kandidaten zusammengenommen nur drei Ziffern ergeben. Diese drei Ziffern müssen diese drei Zellen füllen, also kannst du sie aus allen anderen Zellen der Einheit streichen. Die Zellen müssen nicht jeweils alle drei Ziffern enthalten.',
    whenToUse: [
      'Du hast vollständige Notizen auf dem Brett, und Paare helfen nicht mehr weiter.',
      'Eine Einheit enthält mehrere Zellen mit je zwei oder drei Kandidaten aus einer kleinen Menge von Ziffern.',
      'Drei Zellen einer Einheit nennen in all ihren Notizen zusammen nur drei verschiedene Ziffern.',
      'Du brauchst eine Streichung in einer vollen Einheit mit wenigen leeren Zellen.',
    ],
    spot: [
      'Wähle eine Einheit mit mindestens fünf leeren Zellen und trage alle Kandidaten ein.',
      'Liste die Zellen auf, die zwei oder drei Kandidaten haben.',
      'Suche drei solche Zellen, deren Kandidaten zusammen nur drei verschiedene Ziffern ergeben, zum Beispiel 1/4, 4/7 und 1/4/7.',
      'Streiche diese drei Ziffern aus allen anderen Zellen der Einheit.',
      'Prüfe die veränderten Zellen auf Einzelkandidaten oder andere Muster.',
    ],
    why: [
      'Drei Zellen, die zusammen nur drei Ziffern aufnehmen können, verbrauchen alle drei. Es gibt keine Reserve-Ziffer, die sie nehmen könnten, also landet jede der drei Ziffern in einer der drei Zellen.',
      'Die Einheit braucht je ein Exemplar dieser Ziffern, und das Tripel hat alle drei belegt. Andere Zellen der Einheit können keine davon tragen.',
      'Beim Nackten Tripel hören Notizmuster auf, offensichtlich zu sein. Du kannst nicht mehr nach zwei identischen Zellen suchen, sondern musst mehrere Zellen vergleichen und sehen, dass ihre Notizen aus einem kleinen gemeinsamen Vorrat stammen.',
      'Es ist auch die seltenste der Mengentechniken in unserer Bibliothek. Die meisten Rätsel, die Streichungen brauchen, nutzen Paare und Schnittmengen, und das Tripel erscheint nur, wenn ein Rätsel so gebaut ist, dass es eines verlangt.',
    ],
    facts: { cells: '3 Zellen in einer Zeile, Spalte oder einem Block', effect: 'Streicht 3 Ziffern im Rest der Einheit' },
    compare:
      'Ein Nacktes Tripel ist die Dreizellen-Version des Nackten Paares. Es ist schwerer, weil die Zellen nicht übereinstimmen müssen: 1/4, 4/7 und 1/4/7 bilden ein Tripel, obwohl keine zwei Zellen identisch sind. Diese lockere Form macht Tripel leicht zu übersehen.',
    mistakes: [
      'Verlangen, dass jede Zelle alle drei Ziffern enthält. Ein gültiges Tripel braucht nur, dass die Kandidaten zusammen drei Ziffern ergeben.',
      'Vier Ziffern in den drei Zellen gelten lassen. Die Vereinigung muss genau drei Ziffern ergeben.',
      'Die Zellen der Einheit außerhalb des Tripels vergessen. Die Streichung gilt für alle von ihnen.',
      'In einer fast leeren Einheit suchen. Tripel lohnen sich, wenn mehrere Zellen schon wenige Kandidaten haben.',
    ],
    tips: [
      'Suche Zellen mit zwei oder drei Kandidaten und fasse die zusammen, die aus denselben drei Ziffern schöpfen.',
      'Schreibe die drei Ziffern auf Papier, wenn du es brauchst. Ein Tripel verliert man im Kopf leicht aus den Augen.',
      'Prüfe Einheiten mit fünf oder mehr leeren Zellen. Eine Einheit mit vier leeren Zellen würde stattdessen ein Paar oder einen Einzelkandidaten verbergen.',
    ],
    faq: [
      {
        question: 'Muss jede Zelle in einem Nackten Tripel drei Kandidaten haben?',
        answer:
          'Nein. Eine Zelle darf zwei oder drei Kandidaten haben, solange alle drei Zellen zusammen nur drei verschiedene Ziffern nutzen. Zellen mit 2/5, 5/9 und 2/9 bilden zum Beispiel ein gültiges Tripel.',
      },
      {
        question: 'Wie häufig sind Nackte Tripel?',
        answer:
          'In unserer Bibliothek sind sie im Vergleich zu Paaren und Einzelkandidaten selten. Den genauen Anteil der Rätsel, die eines brauchen, zeigt die Tabelle auf dieser Seite.',
      },
      {
        question: 'Was ist der Unterschied zwischen einem Nackten und einem Versteckten Tripel?',
        answer:
          'Ein Nacktes Tripel ist in den Kandidaten von drei Zellen sichtbar. Ein Verstecktes Tripel sind drei Ziffern, die auf drei Zellen beschränkt sind, die auch andere Kandidaten tragen. Wir behandeln die nackte Version, das Versteckte Paar ist die versteckte Version mit zwei Zellen.',
      },
      {
        question: 'Kann ich ein Nacktes Tripel ohne Notizen finden?',
        answer:
          'Realistisch gesehen nicht. Das Muster braucht die Kandidaten mehrerer Zellen auf einmal, also schreibe sie auf oder nutze die automatischen Notizen.',
      },
    ],
  },
  'x-wing': {
    title: 'X-Wing im Sudoku: Regeln und Beispiel',
    description: 'So funktioniert das X-Wing im Sudoku: ein Rechteck aus einer Ziffer über zwei Zeilen und zwei Spalten. Beispiel, Vergleich mit Swordfish und FAQ.',
    h1: 'X-Wing im Sudoku',
    definition:
      'Ein X-Wing ist ein Muster für eine Ziffer über vier Zellen, die ein Rechteck bilden. Hat die Ziffer in zwei Zeilen jeweils nur zwei mögliche Zellen, und liegen diese in denselben zwei Spalten, muss sie gegenüberliegende Ecken besetzen. Dann kannst du die Ziffer im Rest beider Spalten streichen.',
    whenToUse: [
      'Du hast Notizen eingetragen, und die leichteren Techniken finden keine Züge mehr.',
      'Eine Ziffer steht in zwei Zeilen jeweils nur in zwei Zellen, oder in zwei Spalten.',
      'Die zwei Zellen einer Zeile liegen in denselben Spalten wie die zwei Zellen einer anderen Zeile.',
      'Du hängst bei einem schweren Rätsel fest und suchst eine Streichung, die nicht auf Zellpaaren beruht.',
    ],
    spot: [
      'Wähle eine Ziffer und sieh dir ihre Kandidaten Zeile für Zeile an.',
      'Finde eine Zeile, in der die Ziffer genau zwei Kandidatenzellen hat. Merke dir deren Spalten.',
      'Finde eine zweite Zeile, in der die Ziffer genau zwei Kandidaten in denselben zwei Spalten hat.',
      'Die vier Zellen bilden ein Rechteck. Streiche die Ziffer in jeder anderen Zelle dieser beiden Spalten.',
      'Wiederhole das mit Spalten als Basislinien. Dann streichst du die Ziffer im Rest der beiden Zeilen.',
    ],
    why: [
      'Jede der beiden Basiszeilen braucht ein Exemplar der Ziffer in einer ihrer zwei Zellen. Es gibt nur zwei Möglichkeiten, das ohne zwei Exemplare in derselben Spalte zu tun: Die Ziffer sitzt auf der einen Diagonale des Rechtecks oder auf der anderen.',
      'So oder so bekommen beide Spalten ihr Exemplar der Ziffer aus dem Rechteck. Keine andere Zelle dieser Spalten kann sie tragen, also werden diese Kandidaten gestrichen.',
      'Das X-Wing ist die erste Technik, die über das ganze Raster wirkt statt innerhalb einer Einheit. Die zwei Zeilen können weit auseinanderliegen, und die Zellen müssen sich nicht berühren, weshalb es auf dem Brett schwer zu sehen, aber beim Auflisten der Kandidaten leicht zu finden ist.',
      'Es ist auch der Einstieg in die Familie der Fisch-Muster. Wenn das X-Wing Sinn ergibt, ist der Swordfish dieselbe Idee mit drei Linien und der Jellyfish mit vier.',
    ],
    facts: { cells: '4 Zellen in 2 Zeilen und 2 Spalten', effect: 'Streicht 1 Ziffer im Rest von 2 Linien' },
    compare:
      'Ein X-Wing ist ein Swordfish der Größe zwei. Ein Swordfish nutzt drei Zeilen und drei Spalten statt zwei, und seine Zeilen dürfen jeweils zwei oder drei Kandidaten haben. Er streicht mehr Kandidaten, wenn er greift, ist aber viel schwerer zu sehen und kommt deutlich seltener vor.',
    mistakes: [
      'Zeilen mit drei Kandidaten verwenden. Jede Basiszeile muss genau zwei Kandidaten für die Ziffer haben.',
      'Spalten verwenden, die nicht zusammenpassen. Beide Zeilen brauchen ihre zwei Kandidaten in denselben zwei Spalten.',
      'Die Ziffer in den Zellen des Rechtecks selbst streichen. Gestrichen wird in den anderen Zellen der beiden Spalten.',
      'Die vertauschte Version vergessen. Dasselbe Muster funktioniert mit Spalten als Basislinien und Zeilen als Abdecklinien.',
    ],
    tips: [
      'Wähle die Ziffer mit den wenigsten Kandidaten auf dem Brett. Fisch-Muster sind bei Ziffern am leichtesten zu sehen, die fast vollständig eingetragen sind.',
      'Liste für diese Ziffer die Zeilen auf, in denen sie genau zwei Kandidaten hat. Nutzen zwei dieser Zeilen dieselben zwei Spalten, hast du ein X-Wing.',
      'Mach dasselbe mit Spalten. Das Muster ist symmetrisch, also lohnt es sich, beide Richtungen zu prüfen.',
    ],
    faq: [
      {
        question: 'Was ist ein X-Wing im Sudoku?',
        answer:
          'Ein X-Wing ist ein Rechteck aus vier Zellen, in dem eine Ziffer in zwei Zeilen jeweils nur in zwei Zellen stehen kann und diese Zellen dieselben zwei Spalten teilen. Die Ziffer muss in gegenüberliegenden Ecken sitzen, also wird sie im Rest beider Spalten gestrichen.',
      },
      {
        question: 'Warum heißt es X-Wing?',
        answer:
          'Verbindest du die beiden möglichen Diagonalen des Rechtecks, bilden sie ein X. Die Ziffer sitzt auf genau einer der beiden Diagonalen.',
      },
      {
        question: 'Funktioniert ein X-Wing auch mit Spalten statt Zeilen?',
        answer:
          'Ja. Hat die Ziffer in zwei Spalten je zwei Kandidaten und teilen sie dieselben zwei Zeilen, wird die Ziffer im Rest dieser beiden Zeilen gestrichen.',
      },
      {
        question: 'Was ist der Unterschied zwischen X-Wing und Swordfish?',
        answer:
          'Ein X-Wing nutzt zwei Zeilen und zwei Spalten. Ein Swordfish nutzt drei Zeilen und drei Spalten. Die Logik ist dieselbe, aber der Swordfish ist seltener und schwerer zu erkennen.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-Wing im Sudoku: So findest du es',
    description: 'So funktioniert das XY-Wing im Sudoku: eine Pivot-Zelle und zwei Zangen, die eine gemeinsame Ziffer erzwingen. Beispiel mit Zellangaben.',
    h1: 'XY-Wing im Sudoku',
    definition:
      'Ein XY-Wing nutzt drei Zellen mit je genau zwei Kandidaten: einen Pivot mit den Ziffern X und Y und zwei Zangen, die den Pivot sehen und X mit Z sowie Y mit Z enthalten. Eine der Zangen muss Z sein, also kannst du Z in jeder Zelle streichen, die beide Zangen sieht.',
    whenToUse: [
      'Du hast vollständige Notizen und viele Zellen mit genau zwei Kandidaten.',
      'Einzelkandidaten, Paare und Fisch-Muster helfen nicht mehr weiter.',
      'Eine Zelle mit zwei Kandidaten sieht zwei weitere Zellen mit zwei Kandidaten, die jeweils eine Ziffer mit ihr teilen.',
      'Du suchst eine Streichung, die über verschiedene Einheiten hinweg funktioniert statt innerhalb einer Zeile, Spalte oder eines Blocks.',
    ],
    spot: [
      'Liste die Zellen mit genau zwei Kandidaten auf, die sogenannten Zwei-Kandidaten-Zellen.',
      'Wähle eine als Pivot, mit den Kandidaten X und Y.',
      'Finde eine Zelle, die den Pivot sieht und X und Z enthält, und eine weitere, die den Pivot sieht und Y und Z enthält, mit demselben Z.',
      'Suche Zellen, die beide Zangen sehen und Z als Kandidaten haben.',
      'Streiche Z in diesen Zellen. Gibt es keine, probiere einen anderen Pivot.',
    ],
    why: [
      'Der Pivot ist entweder X oder Y. Ist er X, kann die Zange mit X und Z nicht X sein, also wird sie Z. Ist er Y, kann die andere Zange nicht Y sein, also wird sie Z.',
      'In beiden Fällen ist eine der Zangen Z. Eine Zelle, die beide Zangen sieht, würde dieses Z in jedem Fall sehen, egal wie der Pivot ausgeht, also kann sie nicht Z sein.',
      'Das XY-Wing ist eine Schlusskette mit drei Gliedern: Der Pivot ist die eine Ziffer oder die andere, und beide Fälle zwingen dieselbe Ziffer in eine der Zangen. Es ist das einfachste Muster, bei dem du darüber nachdenken musst, was in jedem Zweig wahr sein muss.',
      'In unserer Bibliothek ist das XY-Wing die Technik, die Experten-Rätsel am deutlichsten von schweren trennt. Zwei-Kandidaten-Zellen schnell zu finden, zahlt sich weit über dieses eine Muster hinaus aus.',
    ],
    facts: { cells: '3 Zellen: ein Pivot und 2 Zangen', effect: 'Streicht 1 Ziffer in Zellen, die beide Zangen sehen' },
    compare:
      'Ein X-Wing entsteht aus einer Ziffer, die sich über ein Rechteck wiederholt. Ein XY-Wing entsteht aus drei verschiedenen Ziffern in drei Zellen, und die Zellen müssen weder ein Rechteck bilden noch eine Einheit teilen. Es braucht nur Zwei-Kandidaten-Zellen, deshalb ist es mit vollständigen Notizen leichter zu finden als ein Fisch-Muster.',
    mistakes: [
      'Zangen wählen, die den Pivot nicht sehen. Jede Zange muss mit dem Pivot eine Zeile, Spalte oder einen Block teilen.',
      'Zangen mit verschiedenen Z-Ziffern verwenden. Beide Zangen müssen dieselbe dritte Ziffer teilen.',
      'Z in Zellen streichen, die nur eine Zange sehen. Eine Zelle muss beide Zangen sehen, um Z zu verlieren.',
      'Eine Zelle mit drei Kandidaten als Pivot oder Zange verwenden. Alle drei Zellen müssen genau zwei Kandidaten haben.',
    ],
    tips: [
      'Markiere jede Zelle mit genau zwei Kandidaten. Bei automatischen Notizen sind das die Zellen mit zwei kleinen Ziffern.',
      'Sieh dir für jede solche Zelle die Zwei-Kandidaten-Zellen an, die sie sieht. Ein guter Pivot sieht zwei Partner, die jeweils eine Ziffer mit ihm teilen und dieselbe dritte Ziffer tragen.',
      'Prüfe die Zellen, die beide Zangen sehen. Nur sie verlieren die gemeinsame Ziffer.',
    ],
    faq: [
      {
        question: 'Was ist ein XY-Wing im Sudoku?',
        answer:
          'Es ist ein Muster aus drei Zellen mit einem Pivot und zwei Zangen, die jeweils genau zwei Kandidaten haben. Der Pivot enthält X und Y, eine Zange X und Z, die andere Y und Z. Eine der Zangen muss Z sein, also wird Z in Zellen gestrichen, die beide sehen.',
      },
      {
        question: 'Was ist ein XYZ-Wing?',
        answer:
          'Ein XYZ-Wing ist eine Variante, bei der der Pivot drei Kandidaten hat, X, Y und Z, und die Zangen X mit Z sowie Y mit Z enthalten. Z wird in Zellen gestrichen, die den Pivot und beide Zangen sehen. Unsere Tipps und Rätselbewertungen nutzen nur das XY-Wing, und jedes Rätsel hier lässt sich ohne XYZ-Wing lösen.',
      },
      {
        question: 'Muss ein XY-Wing ein Rechteck bilden?',
        answer:
          'Nein. Die drei Zellen müssen sich nur im Muster Pivot zu Zange sehen. Sie können in verschiedenen Zeilen, Spalten und Blöcken liegen.',
      },
      {
        question: 'Warum ist das XY-Wing eine Experten-Technik?',
        answer:
          'Du musst drei verschiedene Ziffern in drei Zellen in verschiedenen Einheiten im Blick behalten. Es folgt keiner einzelnen Zeile oder Spalte und fällt deshalb schwerer auf. Unsere Experten-Rätsel sind die, die es brauchen.',
      },
    ],
  },
  swordfish: {
    title: 'Swordfish im Sudoku: Regeln und Beispiel',
    description: 'Der Swordfish im Sudoku erklärt: eine Ziffer über drei Zeilen und drei Spalten. Beispiel, Vergleich mit dem X-Wing und FAQ.',
    h1: 'Swordfish im Sudoku',
    definition:
      'Ein Swordfish ist ein Muster für eine Ziffer über drei Zeilen und drei Spalten. Hat die Ziffer in drei Zeilen jeweils nur zwei oder drei mögliche Zellen, und liegen alle diese Zellen in denselben drei Spalten, kannst du die Ziffer im Rest dieser Spalten streichen. Er erweitert das X-Wing von zwei auf drei Linien.',
    whenToUse: [
      'Du hast Notizen auf dem Brett, und die Suche nach einem X-Wing war erfolglos.',
      'Eine Ziffer hat in drei Zeilen jeweils zwei oder drei Kandidatenzellen.',
      'Die Kandidatenzellen dieser drei Zeilen liegen zusammen in nur drei Spalten.',
      'Du arbeitest an einem Experten-Rätsel, und jede einfachere Technik ist erschöpft.',
    ],
    spot: [
      'Wähle eine Ziffer und liste in jeder Zeile die Spalten ihrer Kandidaten auf.',
      'Wähle Zeilen, in denen die Ziffer zwei oder drei Kandidaten hat.',
      'Finde drei solche Zeilen, deren Kandidaten zusammen in nur drei Spalten liegen.',
      'Streiche die Ziffer in jeder anderen Zelle dieser drei Spalten.',
      'Wiederhole das mit Spalten als Basislinien. Dann streichst du die Ziffer im Rest der drei Zeilen.',
    ],
    why: [
      'Jede der drei Zeilen braucht ein Exemplar der Ziffer, und die einzigen verbliebenen Plätze liegen in drei Spalten. Drei Zeilen müssen alle drei Spalten genau einmal belegen, ohne eine Spalte zu teilen, denn eine Spalte kann nur ein Exemplar der Ziffer tragen.',
      'Die drei Spalten bekommen ihre Exemplare der Ziffer also aus diesen drei Zeilen. Keine andere Zelle in diesen Spalten kann die Ziffer tragen.',
      'Der Swordfish ist in der Praxis selten: In unserer Bibliothek ist er die seltenste der zehn Techniken, und nur Experten-Rätsel nutzen ihn.',
      'Die Überlegung ist dieselbe wie beim X-Wing: Die Basislinien verbrauchen die Abdecklinien, also kann nichts anderes in den Abdecklinien die Ziffer tragen. Wenn das einleuchtet, ist die größere Form nur mehr Buchführung.',
    ],
    facts: { cells: '6–9 Zellen in 3 Zeilen und 3 Spalten', effect: 'Streicht 1 Ziffer im Rest von 3 Linien' },
    compare:
      'Ein Swordfish ist die Dreilinien-Version eines X-Wings. Die Logik ist identisch, aber die Zeilen dürfen jeweils zwei oder drei Kandidaten haben und müssen kein sauberes Rechteck bilden, weshalb das Muster viel schwerer zu sehen ist. Er kommt deutlich seltener vor, kann aber, wenn er greift, mehrere Kandidaten auf einmal streichen.',
    mistakes: [
      'Verlangen, dass jede Zeile drei Kandidaten hat. Zeilen mit zwei oder drei Kandidaten funktionieren beide, solange die Vereinigung der Spalten drei ergibt.',
      'Vier Spalten zählen. Verteilen sich die Kandidaten auf vier Spalten, gibt es keinen Swordfish.',
      'Die Ziffer in den Zellen des Musters selbst streichen. Gestrichen wird in den anderen Zellen der drei Spalten.',
      'Danach suchen, bevor man nach X-Wings gesucht hat, die einfacher und häufiger sind.',
    ],
    tips: [
      'Suche zuerst nach einem X-Wing. Viele Stellungen, die wie ein Swordfish aussehen, enthalten ein kleineres Fisch-Muster, das sich leichter anwenden lässt.',
      'Liste für eine Ziffer die Kandidatenspalten jeder Zeile auf und suche drei Zeilen, deren Spalten zusammen nur drei Spalten abdecken.',
      'Denke daran, dass die Zeilen jeweils zwei oder drei Kandidaten haben dürfen. Ein Swordfish muss nicht alle neun Zellen nutzen.',
    ],
    faq: [
      {
        question: 'Was ist ein Swordfish im Sudoku?',
        answer:
          'Ein Swordfish ist ein Fisch-Muster für eine Ziffer. Steht die Ziffer in drei Zeilen nur in denselben drei Spalten, kann sie im Rest dieser Spalten gestrichen werden. Dasselbe Muster funktioniert mit Spalten als Basis und Zeilen als Abdeckung.',
      },
      {
        question: 'Wie unterscheidet sich ein Swordfish von einem X-Wing?',
        answer:
          'Ein X-Wing nutzt zwei Zeilen und zwei Spalten. Ein Swordfish nutzt drei Zeilen und drei Spalten. Die Logik ist dieselbe, aber der Swordfish ist größer, seltener und schwerer zu sehen.',
      },
      {
        question: 'Warum heißt es Swordfish?',
        answer:
          'Der Name stammt aus der Familie der Fisch-Muster in der Sudoku-Theorie. Das Muster der Größe zwei ist das X-Wing, das der Größe drei der Swordfish und das der Größe vier der Jellyfish.',
      },
      {
        question: 'Wie selten ist der Swordfish in unseren Rätseln?',
        answer:
          'Er ist die seltenste unserer zehn Techniken. Die Tabelle auf dieser Seite zeigt genau, wie viele Rätsel jeder Stufe ihn brauchen, gezählt aus der Rätselbibliothek.',
      },
    ],
  },
};
