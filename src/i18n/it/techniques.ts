export const techniques = {
  'naked-single': {
    name: 'Singolo nudo',
    summary: 'Una cella in cui entra una sola cifra.',
    title: 'Singolo nudo – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri il singolo nudo (candidato unico), la prima tecnica del Sudoku: come riconoscere una cella con una sola cifra possibile, con diagramma e consigli.',
    intro: [
      'Un singolo nudo, detto anche candidato unico, è una cella vuota con un solo candidato rimasto. Tutte le altre cifre sono già usate nella riga, nella colonna o nel riquadro della cella, quindi la cifra che resta deve andare lì.',
      'È la tecnica più elementare del Sudoku e quella che userai più di ogni altra.',
    ],
    steps: [
      'Scegli una cella vuota ed elenca le cifre già presenti nella sua riga, colonna e riquadro.',
      'Escludi queste cifre dall’insieme da 1 a 9.',
      'Se ne sopravvive esattamente una, scrivila.',
      'Se preferisci, scrivi prima le note: una cella con una sola nota è un singolo nudo.',
    ],
    example: {
      label: 'Griglia di Sudoku in cui la cella centrale vede tutte le cifre tranne il 7',
      caption: 'La cella evidenziata vede 1, 2, 8 nella riga, 3 e 4 nella colonna e 5, 6, 9 nel riquadro. Resta solo il 7.',
    },
    tips: [
      'Parti dalle celle in cui riga, colonna e riquadro sono quasi pieni.',
      'Dopo ogni inserimento controlla le celle collegate: ognuna potrebbe essere appena diventata un singolo nudo.',
    ],
  },
  'hidden-single': {
    name: 'Singolo nascosto',
    summary: 'Una cifra che in una riga, colonna o riquadro ha una sola cella possibile.',
    title: 'Singolo nascosto – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri il singolo nascosto: come trovare l’unica cella in cui una cifra può andare in una riga, colonna o riquadro, con diagramma e consigli.',
    intro: [
      'Un singolo nascosto è una cifra che entra in una sola cella di una riga, colonna o riquadro, anche se quella cella può avere ancora vari candidati. La cifra è nascosta tra le altre note.',
      'I singoli nascosti sono la seconda tecnica di base e sbloccano la maggior parte dei Sudoku facili.',
    ],
    steps: [
      'Scegli una cifra e osserva un riquadro, una riga o una colonna che non la contiene ancora.',
      'Escludi ogni cella che vede già quella cifra nella propria riga o colonna.',
      'Se resta una sola cella vuota, la cifra va lì.',
      'Ripeti per le altre cifre e le altre unità.',
    ],
    example: {
      label: 'Griglia di Sudoku in cui solo la cella in basso a destra del riquadro in alto a sinistra può contenere un 5',
      caption: 'Quattro 5 bloccano tutte le celle del riquadro in alto a sinistra tranne quella evidenziata, quindi il 5 deve andare lì.',
    },
    tips: [
      'Controlla prima i riquadri. Tre o quattro copie di una cifra lasciano spesso un solo spazio in un riquadro.',
      'Usa le note. Una cifra che compare nelle note di una sola cella di un’unità è un singolo nascosto.',
    ],
  },
  'naked-pair': {
    name: 'Coppia nuda',
    summary: 'Due celle di un’unità con gli stessi due candidati.',
    title: 'Coppia nuda – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri la coppia nuda: come due celle con gli stessi due candidati permettono di eliminare quelle cifre dal resto dell’unità.',
    intro: [
      'Una coppia nuda sono due celle della stessa riga, colonna o riquadro che contengono esattamente gli stessi due candidati. Quelle due cifre devono occupare quelle due celle, quindi non possono andare altrove nell’unità.',
      'Puoi dunque cancellare entrambe le cifre dalle note di tutte le altre celle di quell’unità.',
    ],
    steps: [
      'Scrivi le note per una riga, colonna o riquadro.',
      'Cerca due celle che contengono le stesse due cifre e nient’altro.',
      'Elimina quelle due cifre da tutte le altre celle dell’unità.',
      'Controlla se qualche cella ha ora un solo candidato.',
    ],
    example: {
      label: 'Riga in alto con due celle con i candidati 2 e 7 e una terza cella con 2, 5 e 7',
      caption: 'Due celle condividono i candidati 2 e 7. La terza perde entrambi e le resta il 5.',
    },
    tips: [
      'Le coppie si vedono meglio nelle unità con poche celle vuote.',
      'La stessa idea vale per la tripletta nuda, trattata in una guida a parte.',
    ],
  },
  'pointing-pair': {
    name: 'Coppia puntante',
    summary: 'Una cifra confinata in una riga o colonna dentro un riquadro.',
    title: 'Coppia puntante – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri coppie e triplette puntanti: se in un riquadro una cifra è limitata a una linea, puoi eliminarla dal resto di quella linea.',
    intro: [
      'Una coppia puntante compare quando i candidati di una cifra dentro un riquadro stanno tutti su una riga o su una colonna. La cifra deve cadere su quella linea dentro il riquadro, quindi non può comparire nella stessa linea fuori dal riquadro.',
      'Lo stesso schema con tre celle si chiama tripletta puntante e funziona allo stesso modo.',
    ],
    steps: [
      'Scegli un riquadro e una cifra che non vi è ancora inserita.',
      'Controlla se tutti i suoi candidati nel riquadro stanno sulla stessa riga o colonna.',
      'In tal caso, elimina quella cifra dalle altre celle di quella riga o colonna fuori dal riquadro.',
      'Cerca i singoli appena comparsi.',
    ],
    example: {
      label: 'Riquadro in alto a sinistra in cui il 6 può andare solo nella riga in alto, con il 6 cancellato altrove in quella riga',
      caption: 'Nel riquadro, un 6 entra solo nella prima riga. Il 6 viene quindi eliminato dal resto di quella riga.',
    },
    tips: [
      'Guarda i riquadri in cui due righe sono bloccate dalla stessa cifra.',
      'La riduzione riquadro-linea è l’immagine speculare di questa tecnica.',
    ],
  },
  'box-line-reduction': {
    name: 'Riduzione riquadro-linea',
    summary: 'Una cifra di una riga o colonna confinata in un solo riquadro.',
    title: 'Riduzione riquadro-linea – Tecnica del Sudoku | Sudoku Haven',
    description: 'Scopri la riduzione riquadro-linea: se in una riga o colonna una cifra è limitata a un riquadro, eliminala dal resto di quel riquadro.',
    intro: [
      'La riduzione riquadro-linea, in inglese anche “claiming”, funziona nel verso opposto alla coppia puntante. Se tutti i candidati di una cifra in una riga o colonna stanno dentro un riquadro, quella cifra deve stare in quel riquadro, quindi si può eliminare dalle altre celle del riquadro.',
    ],
    steps: [
      'Scegli una riga o una colonna e una cifra che non vi è ancora inserita.',
      'Controlla se tutte le sue celle candidate stanno in un unico riquadro.',
      'In tal caso, cancella quella cifra dalle celle del riquadro che sono fuori dalla linea.',
      'Cerca i singoli che compaiono di conseguenza.',
    ],
    example: {
      label: 'Riga in alto in cui il 4 può andare solo nel primo riquadro, con il 4 cancellato nelle altre celle di quel riquadro',
      caption: 'Nella riga in alto un 4 entra solo nel primo riquadro. Le altre celle di quel riquadro non possono essere un 4.',
    },
    tips: [
      'Le righe e colonne quasi piene sono i posti migliori in cui cercare.',
      'Insieme, coppie puntanti e riduzione riquadro-linea si chiamano tecniche di intersezione.',
    ],
  },
  'hidden-pair': {
    name: 'Coppia nascosta',
    summary: 'Due cifre che entrano solo nelle stesse due celle di un’unità.',
    title: 'Coppia nascosta – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri la coppia nascosta: due cifre presenti in sole due celle di un’unità permettono di eliminare tutti gli altri candidati da quelle celle.',
    intro: [
      'Una coppia nascosta sono due cifre che, in una stessa unità, possono andare solo nelle stesse due celle. Quelle celle devono contenere quelle due cifre, quindi ogni altro candidato al loro interno si può eliminare.',
      'È l’immagine speculare della coppia nuda: invece di due celle con due candidati, la coppia si nasconde tra candidati in più.',
    ],
    steps: [
      'Scrivi le note e scegli una riga, colonna o riquadro.',
      'Trova due cifre che compaiono ciascuna esattamente nelle stesse due celle.',
      'Cancella tutti gli altri candidati da quelle due celle.',
      'Controlla il risultato in cerca di singoli e coppie.',
    ],
    example: {
      label: 'Riga in alto in cui le cifre 3 e 8 compaiono solo in due celle, i cui altri candidati sono cancellati',
      caption: 'Le cifre 3 e 8 compaiono solo in due celle della riga, quindi quelle celle conservano solo 3 e 8.',
    },
    tips: [
      'Conta quante volte compare ogni cifra in un’unità. Una cifra che compare due volte è un candidato per la coppia.',
      'Una coppia nascosta è spesso più facile da trovare di una tripletta nuda.',
    ],
  },
  'naked-triple': {
    name: 'Tripletta nuda',
    summary: 'Tre celle di un’unità i cui candidati vengono da sole tre cifre.',
    title: 'Tripletta nuda – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri la tripletta nuda: tre celle che condividono tre candidati permettono di eliminare quelle cifre dal resto dell’unità.',
    intro: [
      'Una tripletta nuda sono tre celle di una stessa unità i cui candidati, messi insieme, sono solo tre cifre. Non serve che ogni cella le abbia tutte e tre: per esempio le celle potrebbero contenere 1/5, 5/9 e 1/9.',
      'Poiché tre celle esauriscono le tre cifre, quelle cifre si possono eliminare da tutte le altre celle dell’unità.',
    ],
    steps: [
      'Trova tre celle di un’unità che hanno ciascuna due o tre candidati.',
      'Controlla che l’unione dei loro candidati sia esattamente di tre cifre.',
      'Elimina quelle tre cifre da tutte le altre celle dell’unità.',
      'Cerca i singoli appena formati.',
    ],
    example: {
      label: 'Riga in alto con tre celle che contengono combinazioni di 1, 5 e 9 e altre due celle che perdono quelle cifre',
      caption: 'Tre celle usano solo le cifre 1, 5 e 9. Quelle cifre vengono eliminate dalle altre celle della riga.',
    },
    tips: [
      'Insiemi come 12, 23 e 13 formano una tripletta proprio come 123, 123 e 123.',
      'Cerca sempre prima una coppia. Le triplette sono più rare.',
    ],
  },
  'x-wing': {
    name: 'X-wing',
    summary: 'Un rettangolo di una cifra su due righe e due colonne.',
    title: 'X-wing – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri l’X-wing: come una cifra confinata nelle stesse due colonne in due righe permette di eliminarla dal resto di quelle colonne.',
    intro: [
      'L’X-wing (in italiano si potrebbe dire “ala a X”, ma tutti usano il nome inglese) riguarda una cifra e quattro celle che formano un rettangolo. Se in due righe la cifra può andare solo nelle stesse due colonne, deve occupare due angoli opposti del rettangolo. In ogni caso, ciascuna di quelle colonne riceve la cifra in una delle due righe.',
      'Quindi la cifra si può eliminare da tutte le altre celle di quelle due colonne. La stessa logica vale scambiando righe e colonne.',
    ],
    steps: [
      'Scegli una cifra e cerca due righe in cui ha esattamente due celle candidate.',
      'Controlla che entrambe le righe usino le stesse due colonne.',
      'Elimina la cifra da tutte le altre celle di quelle due colonne.',
      'Prova lo stesso con le colonne come linee di base.',
    ],
    example: {
      label: 'Griglia con un rettangolo di quattro celle con candidato 6 e altre tre celle con il 6 cancellato',
      caption: 'Il 6 occupa le stesse due colonne in due righe, formando un X-wing. Tutti gli altri 6 in quelle colonne vengono eliminati.',
    },
    tips: [
      'Segna una sola cifra nelle note su tutta la griglia prima di cercare.',
      'L’X-wing è uno Swordfish di dimensione due. Lo Swordfish estende l’idea a tre righe.',
    ],
  },
  'xy-wing': {
    name: 'XY-wing',
    summary: 'Una cella perno e due celle pinza che fanno sparire una cifra comune.',
    title: 'XY-wing – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri l’XY-wing: uno schema di tre celle con due candidati ciascuna che permette di eliminare una cifra dalle celle che vedono entrambe le pinze.',
    intro: [
      'L’XY-wing usa tre celle che hanno ciascuna esattamente due candidati. Il perno contiene X e Y. Una pinza, che vede il perno, contiene X e Z. L’altra pinza, che vede anch’essa il perno, contiene Y e Z. Il nome inglese è quello che si usa anche in Italia.',
      'Qualunque cifra prenda il perno, una delle pinze diventa Z. Perciò qualsiasi cella che vede entrambe le pinze non può essere Z.',
    ],
    steps: [
      'Trova una cella con esattamente due candidati, X e Y. È il perno.',
      'Trova una pinza che vede il perno e contiene X e una nuova cifra Z.',
      'Trova una seconda pinza che vede il perno e contiene Y e Z.',
      'Elimina Z da ogni cella che vede entrambe le pinze.',
    ],
    example: {
      label: 'Tre celle evidenziate con due candidati ciascuna e una quarta cella in cui la cifra 3 è cancellata',
      caption: 'Il perno contiene 1 e 2, e le pinze contengono 1 e 3 e 2 e 3. Una cella che vede entrambe le pinze non può essere 3.',
    },
    tips: [
      'Cerca prima le celle con due candidati. Sono le uniche possibili come perno e pinze.',
      'Controlla con attenzione che entrambe le pinze vedano il perno. Tutta la logica dello schema sta in quel “vedere”.',
    ],
  },
  swordfish: {
    name: 'Swordfish',
    summary: 'Un X-wing esteso a tre righe e tre colonne.',
    title: 'Swordfish – La tecnica del Sudoku spiegata | Sudoku Haven',
    description: 'Scopri lo Swordfish (pesce spada): uno schema su tre righe per una cifra che la elimina dal resto di tre colonne.',
    intro: [
      'Lo Swordfish, o “pesce spada”, estende l’X-wing a tre linee. Per una cifra, prendi tre righe in cui la cifra ha due o tre candidati, tutti nelle stesse tre colonne. La cifra deve occupare una cella in ciascuna riga, quindi userà tutte e tre le colonne.',
      'Ogni altro candidato di quella cifra in quelle colonne si può eliminare. Lo schema funziona anche scambiando righe e colonne.',
    ],
    steps: [
      'Scegli una cifra e trova tre righe in cui ha due o tre celle candidate.',
      'Controlla che tutte quelle celle stiano nelle stesse tre colonne.',
      'Elimina la cifra da ogni altra cella di quelle tre colonne.',
      'Ripeti con le colonne come linee di base.',
    ],
    example: {
      label: 'Griglia con sei 4 candidati su tre righe e tre colonne e altri tre 4 cancellati',
      caption: 'Tre righe contengono il 4 solo nelle stesse tre colonne. Gli altri 4 in quelle colonne si possono eliminare.',
    },
    tips: [
      'Non serve che ogni riga usi tutte e tre le colonne. Una riga può usarne solo due.',
      'Se non trovi uno Swordfish, cerca prima un X-wing. È molto più frequente.',
    ],
  },
};
