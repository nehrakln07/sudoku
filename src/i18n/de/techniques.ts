export const techniques = {
  'naked-single': {
    name: 'Einzelkandidat',
    summary: 'Eine Zelle, in die nur noch eine Ziffer passt.',
    title: 'Einzelkandidat – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Der Einzelkandidat (Naked Single) ist die erste Sudoku-Technik: So erkennst du eine Zelle mit nur einer möglichen Ziffer, mit Diagramm und Tipps.',
    intro: [
      'Ein Einzelkandidat ist eine leere Zelle, für die nur noch ein Kandidat übrig ist. Alle anderen Ziffern stehen schon in der Zeile, Spalte oder dem Block der Zelle, also muss die verbleibende Ziffer dort hin.',
      'Es ist die grundlegendste Technik im Sudoku und diejenige, die du am häufigsten anwenden wirst.',
    ],
    steps: [
      'Wähle eine leere Zelle und notiere die Ziffern, die schon in ihrer Zeile, Spalte und ihrem Block stehen.',
      'Streiche diese Ziffern aus 1 bis 9.',
      'Bleibt genau eine Ziffer übrig, trägst du sie ein.',
      'Trage zuerst Notizen ein, wenn du lieber die „Computer-Sicht“ nutzt: Eine Zelle mit nur einer Notiz ist ein Einzelkandidat.',
    ],
    example: {
      label: 'Sudoku-Raster, in dem die mittlere Zelle jede Ziffer außer der 7 sieht',
      caption: 'Die markierte Zelle sieht 1, 2, 8 in ihrer Zeile, 3 und 4 in ihrer Spalte sowie 5, 6, 9 in ihrem Block. Nur die 7 bleibt übrig.',
    },
    tips: [
      'Beginne mit Zellen, bei denen Zeile, Spalte und Block fast voll sind.',
      'Prüfe nach jeder Eintragung die Nachbarzellen: Jede von ihnen kann gerade zum Einzelkandidaten geworden sein.',
    ],
  },
  'hidden-single': {
    name: 'Versteckter Einzelkandidat',
    summary: 'Eine Ziffer, die in einer Zeile, Spalte oder einem Block nur eine mögliche Zelle hat.',
    title: 'Versteckter Einzelkandidat – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Der Versteckte Einzelkandidat (Hidden Single): So findest du die eine Zelle, in die eine Ziffer in einer Zeile, Spalte oder einem Block passt.',
    intro: [
      'Ein Versteckter Einzelkandidat ist eine Ziffer, die in einer Zeile, Spalte oder einem Block nur in eine Zelle passt, auch wenn diese Zelle noch mehrere Kandidaten hat. Die Ziffer versteckt sich zwischen den anderen Notizen.',
      'Versteckte Einzelkandidaten sind die zweite Grundtechnik und knacken die meisten leichten Rätsel.',
    ],
    steps: [
      'Wähle eine Ziffer und sieh dir einen Block, eine Zeile oder eine Spalte an, in der sie noch fehlt.',
      'Streiche jede Zelle, die diese Ziffer schon in ihrer Zeile oder Spalte sieht.',
      'Bleibt nur eine leere Zelle übrig, gehört die Ziffer dorthin.',
      'Wiederhole das für die anderen Ziffern und Einheiten.',
    ],
    example: {
      label: 'Sudoku-Raster, in dem nur die Zelle unten rechts im Block oben links eine 5 aufnehmen kann',
      caption: 'Vier 5er blockieren alle Zellen im Block oben links bis auf die markierte, also muss die 5 dorthin.',
    },
    tips: [
      'Suche zuerst in Blöcken. Drei oder vier Exemplare einer Ziffer lassen oft nur eine Lücke in einem Block.',
      'Nutze Notizen. Eine Ziffer, die innerhalb einer Einheit nur in den Notizen einer Zelle steht, ist ein Versteckter Einzelkandidat.',
    ],
  },
  'naked-pair': {
    name: 'Nacktes Paar',
    summary: 'Zwei Zellen einer Einheit mit denselben zwei Kandidaten.',
    title: 'Nacktes Paar – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Das Nackte Paar (Naked Pair): Zwei Zellen mit denselben zwei Kandidaten erlauben es, diese Ziffern im Rest der Einheit zu streichen.',
    intro: [
      'Ein Nacktes Paar sind zwei Zellen in derselben Zeile, Spalte oder demselben Block, die beide genau dieselben zwei Kandidaten enthalten. Diese zwei Ziffern müssen diese zwei Zellen füllen, also können sie nirgendwo sonst in der Einheit stehen.',
      'Du kannst daher beide Ziffern aus den Notizen aller anderen Zellen dieser Einheit streichen.',
    ],
    steps: [
      'Trage Notizen für eine Zeile, Spalte oder einen Block ein.',
      'Suche zwei Zellen, die beide dieselben zwei Ziffern und sonst nichts enthalten.',
      'Entferne diese zwei Ziffern aus allen anderen Zellen der Einheit.',
      'Prüfe, ob eine Zelle jetzt nur noch einen Kandidaten hat.',
    ],
    example: {
      label: 'Oberste Zeile mit zwei Zellen mit den Kandidaten 2 und 7 und einer dritten Zelle mit 2, 5 und 7',
      caption: 'Zwei Zellen teilen sich die Kandidaten 2 und 7. Die dritte Zelle verliert beide, übrig bleibt eine 5.',
    },
    tips: [
      'Paare fallen am leichtesten in Einheiten mit wenigen leeren Zellen auf.',
      'Dieselbe Idee funktioniert beim Nackten Tripel, das eine eigene Anleitung hat.',
    ],
  },
  'pointing-pair': {
    name: 'Hinweisendes Paar',
    summary: 'Eine Ziffer, die in einem Block auf eine Zeile oder Spalte beschränkt ist.',
    title: 'Hinweisendes Paar – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Hinweisende Paare und Tripel (Pointing Pair): Ist eine Ziffer in einem Block auf eine Linie beschränkt, streichst du sie im Rest dieser Linie.',
    intro: [
      'Ein Hinweisendes Paar entsteht, wenn alle Kandidaten einer Ziffer in einem Block auf einer Zeile oder einer Spalte liegen. Die Ziffer muss im Block auf diese Linie, also kann sie außerhalb des Blocks nicht in derselben Linie stehen.',
      'Dasselbe Muster mit drei Zellen heißt Hinweisendes Tripel und funktioniert genauso.',
    ],
    steps: [
      'Wähle einen Block und eine Ziffer, die darin noch nicht gesetzt ist.',
      'Prüfe, ob alle ihre Kandidaten im Block in derselben Zeile oder Spalte liegen.',
      'Wenn ja, streiche die Ziffer in den übrigen Zellen dieser Zeile oder Spalte außerhalb des Blocks.',
      'Suche nach neu entstandenen Einzelkandidaten.',
    ],
    example: {
      label: 'Block oben links, in dem die Ziffer 6 nur in der obersten Zeile stehen kann, mit durchgestrichener 6 im Rest dieser Zeile',
      caption: 'Im Block passt eine 6 nur in die erste Zeile. Die 6 wird deshalb im Rest dieser Zeile gestrichen.',
    },
    tips: [
      'Achte auf Blöcke, in denen zwei Zeilen von derselben Ziffer blockiert sind.',
      'Die Block-Linien-Reduktion ist das Spiegelbild dieser Technik.',
    ],
  },
  'box-line-reduction': {
    name: 'Block-Linien-Reduktion',
    summary: 'Eine Ziffer in einer Zeile oder Spalte, die auf einen Block beschränkt ist.',
    title: 'Block-Linien-Reduktion – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Block-Linien-Reduktion: Ist eine Ziffer in einer Zeile oder Spalte auf einen Block beschränkt, streichst du sie im Rest dieses Blocks.',
    intro: [
      'Die Block-Linien-Reduktion, auch Claiming genannt, wirkt in die Gegenrichtung zum Hinweisenden Paar. Liegen alle Kandidaten einer Ziffer in einer Zeile oder Spalte in einem einzigen Block, muss die Ziffer in diesem Block stehen, also kannst du sie aus den anderen Zellen des Blocks streichen.',
    ],
    steps: [
      'Wähle eine Zeile oder Spalte und eine Ziffer, die darin noch nicht gesetzt ist.',
      'Prüfe, ob alle ihre Kandidatenzellen in einem einzigen Block liegen.',
      'Wenn ja, streiche die Ziffer in den Zellen des Blocks, die nicht auf der Linie liegen.',
      'Suche nach Einzelkandidaten, die dadurch entstehen.',
    ],
    example: {
      label: 'Oberste Zeile, in der die Ziffer 4 nur im ersten Block stehen kann, mit durchgestrichener 4 in anderen Zellen dieses Blocks',
      caption: 'In der obersten Zeile passt eine 4 nur in den ersten Block. Andere Zellen dieses Blocks können keine 4 sein.',
    },
    tips: [
      'Fast volle Zeilen und Spalten sind die besten Orte zum Suchen.',
      'Hinweisende Paare und die Block-Linien-Reduktion zusammen nennt man Schnittmengen-Techniken.',
    ],
  },
  'hidden-pair': {
    name: 'Verstecktes Paar',
    summary: 'Zwei Ziffern, die in einer Einheit nur in dieselben zwei Zellen passen.',
    title: 'Verstecktes Paar – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Das Versteckte Paar (Hidden Pair): Passen zwei Ziffern nur in zwei Zellen einer Einheit, streichst du alle anderen Kandidaten dieser Zellen.',
    intro: [
      'Ein Verstecktes Paar sind zwei Ziffern, die in einer Einheit nur in dieselben zwei Zellen passen. Diese Zellen müssen die zwei Ziffern aufnehmen, also kannst du alle anderen Kandidaten in ihnen streichen.',
      'Es ist das Spiegelbild des Nackten Paares: Statt zwei Zellen mit zwei Kandidaten versteckt sich das Paar zwischen weiteren Kandidaten.',
    ],
    steps: [
      'Trage Notizen ein und wähle eine Zeile, Spalte oder einen Block.',
      'Finde zwei Ziffern, die jeweils in genau denselben zwei Zellen vorkommen.',
      'Streiche alle anderen Kandidaten aus diesen beiden Zellen.',
      'Prüfe das Ergebnis auf Einzelkandidaten und Paare.',
    ],
    example: {
      label: 'Oberste Zeile, in der die Ziffern 3 und 8 nur in zwei Zellen vorkommen, deren andere Kandidaten durchgestrichen sind',
      caption: 'Die Ziffern 3 und 8 kommen in der Zeile nur in zwei Zellen vor, also behalten diese Zellen nur 3 und 8.',
    },
    tips: [
      'Zähle, wie oft jede Ziffer in einer Einheit vorkommt. Eine Ziffer, die zweimal auftaucht, ist ein Paar-Kandidat.',
      'Ein Verstecktes Paar ist oft leichter zu finden als ein Nacktes Tripel.',
    ],
  },
  'naked-triple': {
    name: 'Nacktes Tripel',
    summary: 'Drei Zellen einer Einheit, deren Kandidaten aus nur drei Ziffern stammen.',
    title: 'Nacktes Tripel – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Das Nackte Tripel (Naked Triple): Drei Zellen, die zusammen nur drei Kandidaten haben, erlauben es, diese Ziffern im Rest der Einheit zu streichen.',
    intro: [
      'Ein Nacktes Tripel sind drei Zellen einer Einheit, deren Kandidaten zusammengenommen nur drei Ziffern ergeben. Nicht jede Zelle muss alle drei enthalten. Die Zellen könnten zum Beispiel 1/5, 5/9 und 1/9 enthalten.',
      'Da drei Zellen die drei Ziffern aufbrauchen, kannst du diese Ziffern aus allen anderen Zellen der Einheit streichen.',
    ],
    steps: [
      'Finde drei Zellen einer Einheit, die jeweils zwei oder drei Kandidaten haben.',
      'Prüfe, dass die Vereinigung ihrer Kandidaten genau drei Ziffern ergibt.',
      'Streiche diese drei Ziffern aus allen anderen Zellen der Einheit.',
      'Suche nach neu entstandenen Einzelkandidaten.',
    ],
    example: {
      label: 'Oberste Zeile mit drei Zellen, die Kombinationen aus 1, 5 und 9 enthalten, und zwei weiteren Zellen, die diese Ziffern verlieren',
      caption: 'Drei Zellen nutzen nur die Ziffern 1, 5 und 9. Diese Ziffern werden aus den anderen Zellen der Zeile gestrichen.',
    },
    tips: [
      'Mengen wie 12, 23 und 13 bilden genauso ein Tripel wie 123, 123 und 123.',
      'Suche immer zuerst nach einem Paar. Tripel sind seltener.',
    ],
  },
  'x-wing': {
    name: 'X-Wing',
    summary: 'Ein Rechteck aus einer Ziffer über zwei Zeilen und zwei Spalten.',
    title: 'X-Wing – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Das X-Wing: Wie eine Ziffer, die in zwei Zeilen auf dieselben zwei Spalten beschränkt ist, im Rest dieser Spalten gestrichen werden kann.',
    intro: [
      'Ein X-Wing betrifft eine Ziffer und vier Zellen, die ein Rechteck bilden. Wenn die Ziffer in zwei Zeilen nur in dieselben zwei Spalten passt, muss sie zwei gegenüberliegende Ecken des Rechtecks besetzen. So oder so bekommt jede dieser Spalten die Ziffer in einer der beiden Zeilen.',
      'Die Ziffer kann daher aus allen anderen Zellen dieser beiden Spalten gestrichen werden. Dieselbe Logik funktioniert mit vertauschten Zeilen und Spalten.',
    ],
    steps: [
      'Wähle eine Ziffer und suche zwei Zeilen, in denen sie genau zwei Kandidatenzellen hat.',
      'Prüfe, dass beide Zeilen dieselben zwei Spalten nutzen.',
      'Streiche die Ziffer in allen anderen Zellen dieser beiden Spalten.',
      'Probiere dasselbe mit Spalten als Basislinien.',
    ],
    example: {
      label: 'Raster mit einem Rechteck aus vier Zellen mit dem Kandidaten 6 und drei weiteren Zellen mit durchgestrichener 6',
      caption: 'Die 6 steht in zwei Zeilen in denselben zwei Spalten und bildet ein X-Wing. Alle anderen 6er in diesen Spalten werden gestrichen.',
    },
    tips: [
      'Trage vor der Suche eine Ziffer in den Notizen im ganzen Raster ein.',
      'Ein X-Wing ist ein Swordfish der Größe zwei. Der Swordfish erweitert die Idee auf drei Zeilen.',
    ],
  },
  'xy-wing': {
    name: 'XY-Wing',
    summary: 'Eine Pivot-Zelle und zwei Zangen-Zellen, die eine gemeinsame Ziffer aus dem Spiel nehmen.',
    title: 'XY-Wing – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Das XY-Wing: ein Dreizellen-Muster mit je zwei Kandidaten, mit dem du eine Ziffer aus Zellen streichst, die beide Zangen sehen.',
    intro: [
      'Ein XY-Wing nutzt drei Zellen mit je genau zwei Kandidaten. Die Pivot-Zelle enthält X und Y. Eine Zange, die den Pivot sieht, enthält X und Z. Die andere Zange, die den Pivot ebenfalls sieht, enthält Y und Z.',
      'Welche Ziffer der Pivot auch annimmt, eine der Zangen wird zu Z. Jede Zelle, die beide Zangen sieht, kann daher nicht Z sein.',
    ],
    steps: [
      'Finde eine Zelle mit genau zwei Kandidaten, X und Y. Das ist der Pivot.',
      'Finde eine Zange, die den Pivot sieht und X sowie eine neue Ziffer Z enthält.',
      'Finde eine zweite Zange, die den Pivot sieht und Y und Z enthält.',
      'Streiche Z in jeder Zelle, die beide Zangen sieht.',
    ],
    example: {
      label: 'Drei markierte Zellen mit je zwei Kandidaten und eine vierte Zelle, in der die Ziffer 3 durchgestrichen ist',
      caption: 'Der Pivot enthält 1 und 2, die Zangen enthalten 1 und 3 sowie 2 und 3. Eine Zelle, die beide Zangen sieht, kann keine 3 sein.',
    },
    tips: [
      'Suche zuerst nach Zellen mit zwei Kandidaten. Nur sie kommen als Pivot und Zangen infrage.',
      'Prüfe genau, dass beide Zangen den Pivot sehen. Das Sehen ist die ganze Logik des Musters.',
    ],
  },
  swordfish: {
    name: 'Swordfish',
    summary: 'Ein X-Wing, erweitert auf drei Zeilen und drei Spalten.',
    title: 'Swordfish – Sudoku-Technik erklärt | Sudoku Haven',
    description: 'Der Swordfish: ein Muster über drei Zeilen für eine Ziffer, mit dem du diese Ziffer im Rest von drei Spalten streichst.',
    intro: [
      'Ein Swordfish erweitert das X-Wing auf drei Linien. Nimm für eine Ziffer drei Zeilen, in denen sie zwei oder drei Kandidaten hat, alle in denselben drei Spalten. Die Ziffer muss in jeder Zeile eine Zelle besetzen und verbraucht damit alle drei Spalten.',
      'Alle anderen Kandidaten dieser Ziffer in diesen Spalten können gestrichen werden. Das Muster funktioniert auch mit vertauschten Zeilen und Spalten.',
    ],
    steps: [
      'Wähle eine Ziffer und finde drei Zeilen, in denen sie zwei oder drei Kandidatenzellen hat.',
      'Prüfe, dass alle diese Zellen in denselben drei Spalten liegen.',
      'Streiche die Ziffer in jeder anderen Zelle dieser drei Spalten.',
      'Wiederhole das mit Spalten als Basislinien.',
    ],
    example: {
      label: 'Raster mit sechs Kandidaten 4 in drei Zeilen und drei Spalten und drei weiteren durchgestrichenen 4ern',
      caption: 'Drei Zeilen enthalten die 4 nur in denselben drei Spalten. Andere 4er in diesen Spalten können gestrichen werden.',
    },
    tips: [
      'Nicht jede Zeile braucht alle drei Spalten. Eine Zeile darf auch nur zwei davon nutzen.',
      'Findest du keinen Swordfish, suche zuerst nach einem X-Wing. Es ist viel häufiger.',
    ],
  },
};
