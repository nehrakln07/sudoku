/**
 * Guide lunghe, una per tecnica. Ogni fatto qui riguarda il funzionamento della tecnica;
 * ogni numero della pagina (quanto spesso servono i nostri schemi, l’esempio svolto) viene
 * calcolato in fase di build dalla raccolta di schemi e non è mai scritto a mano.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Singolo nudo nel Sudoku: come riconoscerlo',
    description: 'Cos’è un singolo nudo nel Sudoku, come trovarlo in pochi secondi, un esempio svolto con i riferimenti alle celle e gli errori da evitare.',
    h1: 'Singolo nudo nel Sudoku',
    definition:
      'Un singolo nudo è una cella vuota del Sudoku con un solo candidato rimasto, perché tutte le altre cifre compaiono già nella sua riga, colonna o riquadro. Quell’ultima cifra deve andare nella cella. Molti giocatori lo chiamano anche candidato unico. È la tecnica più elementare del Sudoku e quella che si usa più spesso per riempire una griglia.',
    whenToUse: [
      'La griglia è quasi piena attorno a una cella, con una riga, una colonna e un riquadro che contengono già parecchie cifre.',
      'Hai appena inserito una cifra e vuoi controllare quali celle vicine ne sono state influenzate.',
      'Usi le note e una cella è rimasta con una sola nota a matita.',
      'Sei bloccato su uno schema più difficile e da un po’ non ricontrolli le tecniche di base.',
    ],
    spot: [
      'Scegli una cella vuota, meglio se la sua riga, colonna e riquadro sono già affollati.',
      'Elenca le cifre già presenti nella riga della cella, poi aggiungi quelle della colonna e del riquadro.',
      'Escludi queste cifre dall’insieme da 1 a 9.',
      'Se ne resta esattamente una, scrivila. Se ne restano due o più, passa a un’altra cella.',
      'Dopo aver scritto la cifra, guarda le 20 celle che condividono con lei una riga, una colonna o un riquadro. Ognuna può aver perso un candidato ed essere diventata un singolo nudo.',
    ],
    why: [
      'Il Sudoku vuole ogni cifra una volta sola in ogni riga, colonna e riquadro. Una cella vede altre 20 celle: otto nella sua riga, otto nella sua colonna e altre quattro nel suo riquadro che non stanno già nella riga o nella colonna. Ogni cifra presente tra queste 20 è esclusa per la cella.',
      'Quando otto cifre diverse sono escluse, la nona è l’unico valore possibile. Non c’è niente da confrontare né da tirare a indovinare: la cella è obbligata da ciò che c’è già sulla griglia.',
      'I singoli nudi non richiedono nessuna preparazione: puoi applicarli con la sola griglia davanti. Nella nostra scala di difficoltà stanno proprio in fondo, perché uno schema facile non richiede mai niente di più difficile di un singolo nudo o nascosto.',
      'Quando sai individuare in fretta i singoli nudi, la competenza successiva è accorgerti di quando non ce ne sono più. È il momento di attivare le note e cercare i singoli nascosti, e poi le eliminazioni come le coppie.',
    ],
    facts: { cells: '1 cella', effect: 'Inserisce una cifra' },
    compare:
      'Il singolo nudo guarda una cella e chiede quali cifre può ancora contenere. Il singolo nascosto guarda un’unità e chiede quale cella può ancora contenere una cifra. Le due viste trovano lo stesso tipo di mossa obbligata da direzioni opposte, ed è per questo che i giocatori più forti alternano le due.',
    mistakes: [
      'Dimenticare una cifra nel riquadro. Si controllano con cura riga e colonna e ci si scorda che anche il riquadro esclude cifre.',
      'Contare una cifra che è solo una nota a matita. Escludono le altre cifre soltanto i numeri inseriti, mai le note.',
      'Scrivere una cifra senza ricontrollare dopo una lunga scansione. Se la griglia contiene un errore precedente, un “singolo nudo” può essere sbagliato.',
      'Fermarsi dopo un solo inserimento. Ogni nuova cifra può creare il singolo nudo successivo in una cella vicina.',
    ],
    tips: [
      'Parti dalle celle del riquadro più pieno. Più cifre ha già un riquadro, meno candidati può avere ciascuna delle sue celle vuote.',
      'Guarda cifra per cifra oltre che cella per cella. Chiedersi dove può ancora andare un 7 in un riquadro è la vista del singolo nascosto, e trova mosse che la vista per celle non vede.',
      'Dopo aver inserito una cifra, ricontrolla subito le sue 20 celle collegate invece di ricominciare la scansione dall’inizio. I singoli nudi arrivano spesso a catena.',
    ],
    faq: [
      {
        question: 'Qual è la differenza tra un singolo nudo e un singolo nascosto?',
        answer:
          'Un singolo nudo è una cella con un solo candidato rimasto. Un singolo nascosto è una cifra che ha una sola cella possibile in una riga, colonna o riquadro, anche se quella cella ha ancora altri candidati. Entrambi fanno inserire una cifra, ma si trovano guardando cose diverse: una cella per il singolo nudo, un’unità per il singolo nascosto.',
      },
      {
        question: 'Servono le note a matita per trovare i singoli nudi?',
        answer:
          'No. Puoi trovarli scorrendo a mente la riga, la colonna e il riquadro di una cella. Le note aiutano, perché una cella con una sola nota rimasta è un singolo nudo a colpo d’occhio, e l’opzione note automatiche del gioco le compila per te.',
      },
      {
        question: 'Si può risolvere un intero Sudoku con i soli singoli nudi?',
        answer:
          'Alcuni schemi molto facili sì. La maggior parte richiede anche i singoli nascosti, e quelli più difficili richiedono tecniche di eliminazione come le coppie. I nostri schemi facili sono costruiti in modo che i singoli bastino sempre.',
      },
      {
        question: 'Perché il risolutore prova prima i singoli nudi?',
        answer:
          'Sono la mossa più semplice e non richiedono mai le note. Un risolutore che sceglie sempre il passo più semplice disponibile valuta uno schema in base alla tecnica più difficile che gli serve davvero, ed è così che assegniamo i livelli di difficoltà.',
      },
    ],
  },
  'hidden-single': {
    title: 'Singolo nascosto nel Sudoku: la tecnica spiegata',
    description: 'Come trovare un singolo nascosto nel Sudoku: l’unica cella in cui una cifra può ancora andare in una riga, colonna o riquadro, con un esempio.',
    h1: 'Singolo nascosto nel Sudoku',
    definition:
      'Un singolo nascosto è una cifra che può andare in una sola cella di una riga, colonna o riquadro, anche se quella cella può avere ancora vari candidati. Poiché la cifra deve comparire da qualche parte nell’unità, va per forza in quella cella. I singoli nascosti sbloccano la maggior parte dei Sudoku facili e molti di livello medio.',
    whenToUse: [
      'In un riquadro, una riga o una colonna manca una cifra e altre copie della stessa cifra stanno già altrove sulla griglia.',
      'La scansione dei singoli nudi non trova più mosse.',
      'Hai attivato le note e una cifra compare nelle note di una sola cella all’interno di un’unità.',
      'Vuoi una scansione veloce: scegli una cifra e controlla in tutti e nove i riquadri dove può andare.',
    ],
    spot: [
      'Scegli una cifra, per esempio il 5, e un riquadro che non la contiene ancora.',
      'Trova ogni 5 presente altrove sulla griglia che condivide una riga o una colonna con il riquadro. Escludi quelle righe e colonne dentro il riquadro.',
      'Escludi anche le celle del riquadro già compilate.',
      'Se resta esattamente una cella vuota, il 5 va lì. Se ne restano due o più, prova con un altro riquadro o un’altra cifra.',
      'Ripeti la stessa scansione per righe e colonne, che trova i singoli nascosti sfuggiti ai riquadri.',
    ],
    why: [
      'Ogni unità deve contenere ciascuna cifra una volta sola. Se una cifra è bloccata in tutte le celle di un’unità tranne una, resta un solo modo per dare all’unità la sua copia di quella cifra.',
      'La cella può sembrare ancora affollata di altri candidati, ed è per questo che il singolo è “nascosto”. Quegli altri candidati sono irrilevanti: una volta che la cifra è obbligata lì, la cella è quella cifra.',
      'I singoli nascosti sono il motivo principale per cui gli schemi facili sembrano lineari. Alcuni schemi facili di questa raccolta non si risolvono con i soli singoli nudi, ma singoli nudi e nascosti insieme risolvono tutti.',
      'La tecnica funziona anche con le note: un singolo nascosto compare come una cifra presente nelle note di una sola cella all’interno di un’unità, e puoi cercarlo in modo sistematico, senza tirare a indovinare.',
    ],
    facts: { cells: '1 cella in una riga, colonna o riquadro', effect: 'Inserisce una cifra' },
    compare:
      'Il singolo nudo parte da una cella e scopre che ci entra una sola cifra. Il singolo nascosto parte da un’unità e scopre che una cifra ha una sola cella. Una cella può essere un singolo nascosto pur contenendo cinque candidati, cosa che una scansione dei singoli nudi non segnalerebbe mai.',
    mistakes: [
      'Scansionare solo i riquadri. Righe e colonne nascondono singoli che la vista per riquadri non vede.',
      'Dimenticare che una cifra inserita blocca l’intera riga e colonna dentro il riquadro, non solo la propria cella.',
      'Considerare finita la scansione dopo una cifra. Cifre diverse si nascondono in unità diverse, quindi controllale tutte e nove.',
      'Confondere le note. Un singolo nascosto richiede che la cifra manchi dai candidati di ogni altra cella dell’unità, non solo dalle tue note.',
    ],
    tips: [
      'Scansiona prima i riquadri. Un riquadro che ha attorno tre o quattro copie di una cifra ha di solito un solo spazio libero per quella cifra.',
      'Prendi una cifra alla volta e passa in rassegna tutti e nove i riquadri prima di passare alla successiva. Le cifre già molto presenti sulla griglia sono le più produttive.',
      'Se in una riga o colonna resta una sola cella libera per una cifra, anche quello è un singolo nascosto. Controlla le linee quando la scansione dei riquadri non dà più frutti.',
    ],
    faq: [
      {
        question: 'Perché si chiama singolo nascosto?',
        answer:
          'La cella vincente ha ancora vari candidati, quindi la cifra giusta è nascosta tra gli altri. La vedi solo controllando l’unità nel suo insieme e notando che nessun’altra cella può ospitare quella cifra.',
      },
      {
        question: 'Cosa si trova più facilmente, un singolo nudo o uno nascosto?',
        answer:
          'La maggior parte dei giocatori trova prima i singoli nudi, perché riguardano una sola cella. I singoli nascosti richiedono un po’ più di scansione ma sono altrettanto affidabili. I solutori esperti cercano prima i singoli nascosti nei riquadri, perché un riquadro con tre o quattro righe e colonne bloccate ha spesso un solo spazio rimasto.',
      },
      {
        question: 'I singoli nascosti compaiono negli schemi difficili?',
        answer:
          'Sì. Tutti i livelli li usano, perché sono il modo più economico per avanzare quando la griglia comincia a riempirsi. Nella nostra raccolta, la quota di schemi che li richiedono è indicata livello per livello nella tabella di questa pagina.',
      },
      {
        question: 'Un singolo nascosto può essere sbagliato?',
        answer:
          'Non se la griglia è corretta. La tecnica si limita a ripetere una regola del Sudoku. Se un singolo nascosto contraddice qualcos’altro, una cifra inserita prima era sbagliata, e la contraddizione è il segnale per tornare indietro a controllare.',
      },
    ],
  },
  'naked-pair': {
    title: 'Coppia nuda nel Sudoku: guida passo dopo passo',
    description: 'Impara la coppia nuda nel Sudoku: due celle con gli stessi due candidati. Come riconoscerla, un esempio svolto e gli errori più comuni.',
    h1: 'Coppia nuda nel Sudoku',
    definition:
      'Una coppia nuda sono due celle della stessa riga, colonna o riquadro che contengono esattamente gli stessi due candidati e nient’altro. Quelle due cifre devono riempire quelle due celle, quindi si possono eliminare da tutte le altre celle dell’unità. Le coppie nude sono la prima tecnica di eliminazione che la maggior parte dei giocatori impara.',
    whenToUse: [
      'I singoli non funzionano più e hai scritto le note a matita su tutta la griglia.',
      'Una riga, colonna o riquadro ha diverse celle vuote e la maggior parte ha solo due o tre candidati.',
      'Due celle di un’unità mostrano le stesse due cifre e nient’altro.',
      'Un’unità con poche celle vuote rimaste, dove le coppie si vedono più facilmente.',
    ],
    spot: [
      'Scrivi tutti i candidati delle celle vuote, oppure attiva le note automatiche.',
      'Scegli una riga, colonna o riquadro e cerca le celle che hanno esattamente due candidati.',
      'Trova due di queste celle nella stessa unità con le stesse due cifre, per esempio 3 e 8.',
      'Elimina quelle due cifre dalle note di tutte le altre celle dell’unità.',
      'Controlla se qualche cella è rimasta con un solo candidato e cerca una nuova coppia nelle unità vicine.',
    ],
    why: [
      'Due celle che possono contenere solo le cifre 3 e 8 esauriranno entrambe le cifre tra loro. Una cella sarà un 3 e l’altra un 8, anche se non sai ancora in quale ordine.',
      'L’unità ha bisogno di un 3 e di un 8, e la coppia li ha già reclamati. Nessun’altra cella dell’unità può essere un 3 o un 8, quindi quei candidati si possono cancellare senza rischi.',
      'La coppia nuda è la prima tecnica che toglie candidati invece di inserire una cifra. Il cambio di mentalità conta: da qui in avanti progredire significa di solito rendere le note più piccole finché compare un singolo.',
      'Introduce anche l’idea alla base di ogni tecnica dei sottoinsiemi. Se n celle di un’unità possono contenere solo n cifre tra tutte, quelle cifre appartengono a quelle celle. La tripletta nuda e i sottoinsiemi nascosti sono la stessa idea in dimensioni diverse.',
    ],
    facts: { cells: '2 celle in una riga, colonna o riquadro', effect: 'Elimina 2 cifre dal resto dell’unità' },
    compare:
      'Una coppia nuda si vede nelle note: due celle mostrano le stesse due cifre e nient’altro. Una coppia nascosta è l’immagine speculare: due cifre compaiono in sole due celle, ma quelle celle hanno anche altri candidati. La coppia nuda elimina cifre dalle altre celle; la coppia nascosta elimina cifre dalle celle della coppia stessa.',
    mistakes: [
      'Chiamare coppia due celle che condividono una sola cifra. Entrambe le celle devono contenere esattamente gli stessi due candidati.',
      'Includere una cella con tre candidati. Una cella della coppia ne ha due e non di più, altrimenti fa parte di un altro schema.',
      'Eliminare le cifre dalle celle della coppia stessa. L’eliminazione riguarda solo le altre celle dell’unità.',
      'Applicare la coppia a due unità che sembrano soltanto allineate. Le celle devono condividere una riga, una colonna o un riquadro.',
    ],
    tips: [
      'Cerca prima nelle unità con meno celle vuote. Le coppie si vedono meglio quando ne restano solo quattro o cinque.',
      'Cerca prima di tutto le celle con due candidati e confronta ciascuna con le altre celle a due candidati della sua riga, colonna e riquadro.',
      'Dopo ogni coppia, controlla le celle che hai modificato. Una coppia nuda lascia spesso un singolo nella stessa unità.',
    ],
    faq: [
      {
        question: 'Cos’è una coppia nuda nel Sudoku?',
        answer:
          'Sono due celle di una riga, colonna o riquadro i cui unici candidati sono le stesse due cifre. Insieme devono esaurire entrambe le cifre, quindi puoi cancellare quelle cifre dalle altre celle dell’unità.',
      },
      {
        question: 'Una coppia nuda può stare in un riquadro e in una riga allo stesso tempo?',
        answer:
          'Sì. Se entrambe le celle stanno nello stesso riquadro e nella stessa riga, la coppia funziona in entrambe le unità, e puoi eliminare le due cifre dal resto della riga e dal resto del riquadro.',
      },
      {
        question: 'Qual è la differenza tra una coppia nuda e una coppia puntante?',
        answer:
          'Una coppia nuda sono due celle con candidati identici in un’unità. Una coppia puntante è una sola cifra confinata in una linea dentro un riquadro. I nomi sono simili ma la logica è diversa: una riguarda due cifre in due celle, l’altra una cifra su una linea.',
      },
      {
        question: 'Servono le note per usare le coppie nude?',
        answer:
          'In pratica sì. Le coppie sono difficili da vedere senza i candidati scritti. Attiva le note o le note automatiche prima di cominciare a cercarle.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Coppia puntante nel Sudoku: la tecnica spiegata',
    description: 'Coppie e triplette puntanti nel Sudoku: se in un riquadro una cifra sta su una sola linea, eliminala dal resto della linea. Esempio svolto.',
    h1: 'Coppia puntante nel Sudoku',
    definition:
      'Una coppia puntante è una cifra i cui unici candidati dentro un riquadro stanno su una sola riga o colonna. Poiché il riquadro deve contenere quella cifra su quella linea, la cifra si può eliminare dal resto della linea fuori dal riquadro. Con tre celle allineate lo stesso schema si chiama tripletta puntante.',
    whenToUse: [
      'I singoli sono finiti e hai le note sulla griglia.',
      'In un riquadro c’è una cifra i cui candidati stanno tutti su una riga o su una colonna di quel riquadro.',
      'Una riga o colonna che attraversa un riquadro ha la stessa cifra come candidato in molte celle, e sospetti che il riquadro ne sia la causa.',
      'Vuoi un’eliminazione che non richieda nessuna coppia di celle identiche.',
    ],
    spot: [
      'Scegli un riquadro e una cifra che non vi è ancora inserita.',
      'Segna ogni cella del riquadro in cui quella cifra è ancora un candidato.',
      'Controlla se tutte quelle celle stanno sulla stessa riga o sulla stessa colonna.',
      'In tal caso, scorri quella linea fuori dal riquadro ed elimina la cifra da tutte le altre celle.',
      'Cerca nuovi singoli nelle celle modificate e ripeti con le altre cifre del riquadro.',
    ],
    why: [
      'Il riquadro deve contenere la cifra da qualche parte, e ogni posto possibile sta su una sola linea. Quindi, qualunque cella finisca per avere la cifra, è su quella linea.',
      'Anche la linea ha bisogno di una sola copia della cifra, e sarà il riquadro a fornirla. Qualsiasi altra cella della stessa linea fuori dal riquadro darebbe alla linea una seconda copia, quindi lì la cifra è impossibile.',
      'Coppie puntanti e riduzione riquadro-linea si chiamano tecniche di intersezione perché funzionano dove un riquadro e una linea si incrociano. Non servono coppie di celle identiche, ma solo una cifra schiacciata in una sovrapposizione.',
      'Molti schemi medi si fermano proprio qui: le note sono piene, i singoli sono finiti e non esiste nessuna coppia, ma una cifra sta su una sola linea dentro un riquadro. Notarlo è spesso la mossa che sblocca il resto dello schema.',
    ],
    facts: { cells: '2–3 celle in un riquadro, su una linea', effect: 'Elimina 1 cifra dal resto di quella linea' },
    compare:
      'Coppia puntante e riduzione riquadro-linea sono le due direzioni della stessa idea. Nella coppia puntante il riquadro confina una cifra in una linea e l’eliminazione avviene lungo la linea, fuori dal riquadro. Nella riduzione riquadro-linea la linea confina una cifra in un riquadro e l’eliminazione avviene nel riquadro, fuori dalla linea.',
    mistakes: [
      'Eliminare la cifra dentro il riquadro. L’eliminazione avviene sulla linea, fuori dal riquadro, perché la cifra appartiene ancora a qualche cella del riquadro.',
      'Ritenere valido lo schema quando i candidati stanno su due linee diverse. Tutte le celle del riquadro devono condividere la linea.',
      'Trascurare una terza cella. Se anche una terza cella del riquadro ha la cifra, deve stare sulla stessa linea, altrimenti lo schema non esiste.',
      'Usarla con una cifra già inserita nel riquadro. Una cifra inserita non lascia candidati su cui ragionare.',
    ],
    tips: [
      'Lavora riquadro per riquadro, una cifra alla volta. Per ogni cifra segna le sue celle rimaste nel riquadro e guarda se sono allineate.',
      'Un riquadro con solo due o tre celle rimaste per una cifra è il posto migliore in cui cercare.',
      'Quando una riga o colonna è piena delle note di una stessa cifra, controlla quale riquadro attraversa. La causa è spesso una coppia puntante in quel riquadro.',
    ],
    faq: [
      {
        question: 'Perché si chiama coppia puntante?',
        answer:
          'Le due celle candidate nel riquadro “puntano” lungo la riga o la colonna che condividono. La linea verso cui puntano è dove avviene l’eliminazione, fuori dal riquadro.',
      },
      {
        question: 'Una tripletta puntante è diversa da una coppia puntante?',
        answer:
          'Solo per il numero di celle. Se tre celle del riquadro condividono una linea, la logica è esattamente la stessa. Le consideriamo una sola tecnica e la chiamiamo coppia puntante.',
      },
      {
        question: 'Che rapporto c’è tra coppie puntanti e riduzione riquadro-linea?',
        answer:
          'Sono immagini speculari. La coppia puntante parte da un riquadro ed elimina lungo una linea. La riduzione riquadro-linea parte da una linea ed elimina dentro un riquadro. Insieme sono spesso chiamate eliminazione per intersezione o candidati bloccati.',
      },
      {
        question: 'Servono le note per trovare una coppia puntante?',
        answer:
          'Le note aiutano molto. Senza di esse dovresti tenere a mente tutti i candidati di una cifra in un riquadro. Con le note vedi la cifra schierata su una sola linea.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Riduzione riquadro-linea nel Sudoku: la tecnica',
    description: 'Riduzione riquadro-linea nel Sudoku: se in una riga o colonna una cifra sta in un solo riquadro, eliminala dal resto del riquadro. Esempio svolto.',
    h1: 'Riduzione riquadro-linea nel Sudoku',
    definition:
      'La riduzione riquadro-linea si applica quando gli unici candidati di una cifra in una riga o colonna stanno tutti dentro un riquadro. La linea deve mettere la sua copia della cifra in quel riquadro, quindi la cifra si può eliminare dalle altre celle del riquadro. È l’immagine speculare della coppia puntante, e in inglese si chiama anche claiming.',
    whenToUse: [
      'Hai le note sulla griglia e singoli e coppie puntanti non producono più mosse.',
      'Un riquadro ha molti candidati per una cifra e sospetti che una riga o colonna la stia reclamando.',
      'Una riga o colonna ha solo due o tre celle rimaste per una cifra, tutte dentro un riquadro.',
      'Vuoi ripulire un riquadro affollato senza trovare una coppia di celle uguali.',
    ],
    spot: [
      'Scegli una riga o una colonna e una cifra che non vi è ancora inserita.',
      'Segna le celle di quella linea in cui la cifra è ancora un candidato.',
      'Controlla se tutte quelle celle stanno dentro lo stesso riquadro.',
      'In tal caso, elimina la cifra da ogni cella di quel riquadro che non sta sulla linea.',
      'Cerca nuovi singoli nelle celle modificate, poi ripeti con le altre cifre e linee.',
    ],
    why: [
      'La linea ha bisogno di una copia della cifra, e ogni cella in cui può andare sta dentro un solo riquadro. Quindi la copia della cifra per la linea sarà dentro quel riquadro.',
      'Un riquadro contiene ogni cifra una volta sola. Se la copia della linea sta già nel riquadro, nessun’altra cella del riquadro può contenere la stessa cifra. Quei candidati nel resto del riquadro si possono cancellare.',
      'La riduzione riquadro-linea è la tecnica che la maggior parte dei giocatori impara per seconda delle due, perché guarda la griglia dal punto di vista della linea. È comune quanto la coppia puntante, e insieme sbloccano molti schemi medi in stallo.',
      'Una buona abitudine è trattare le due come un’unica ricerca. Per ogni cifra controlla se è confinata in una linea dentro un riquadro o in un riquadro dentro una linea, e applica quella che trovi.',
    ],
    facts: { cells: '2–3 celle in una riga o colonna, dentro un riquadro', effect: 'Elimina 1 cifra dal resto del riquadro' },
    compare:
      'Entrambe le tecniche riguardano una cifra confinata in una sovrapposizione tra un riquadro e una linea. La riduzione riquadro-linea parte dalla linea e ripulisce il riquadro. La coppia puntante parte dal riquadro e ripulisce la linea. Se conosci una delle due, puoi notare l’altra cambiando l’unità che esamini per prima.',
    mistakes: [
      'Ripulire la linea invece del riquadro. L’eliminazione è nel riquadro, nelle celle che non stanno sulla linea.',
      'Non notare che tutti i candidati della linea devono stare in un solo riquadro. Se si estendono a due riquadri, non ne segue nulla.',
      'Leggere lo schema sulla cifra sbagliata. Ogni cifra si controlla da sola, una alla volta.',
      'Saltare lo schema perché le celle non sono adiacenti. La riduzione riquadro-linea funziona sia che le celle si tocchino sia che no.',
    ],
    tips: [
      'Scegli una riga o colonna e una cifra, e chiediti quante celle della linea possono ancora contenerla. Due o tre celle sono il caso ideale.',
      'Se quelle celle stanno tutte in un riquadro, lo schema c’è. Segna quali celle del riquadro non stanno sulla linea.',
      'Controlla le linee che attraversano un riquadro pieno di note. Un riquadro affollato ha spesso una linea che lo riduce.',
    ],
    faq: [
      {
        question: 'Cos’è la riduzione riquadro-linea nel Sudoku?',
        answer:
          'È una tecnica in cui i candidati di una cifra in una riga o colonna stanno tutti in un riquadro. Il riquadro è allora l’unico posto in cui la linea può mettere la cifra, quindi la cifra si elimina dal resto del riquadro.',
      },
      {
        question: 'La riduzione riquadro-linea è la stessa cosa di una coppia puntante?',
        answer:
          'No, ma sono strettamente collegate. Una coppia puntante elimina una cifra da una linea fuori da un riquadro. La riduzione riquadro-linea elimina una cifra da un riquadro fuori da una linea. Alcune guide le chiamano entrambe “candidati bloccati”.',
      },
      {
        question: 'Come ricordo in che verso funziona?',
        answer:
          'Chiediti quale unità confina la cifra. Se un riquadro la confina in una linea, ripulisci il resto della linea. Se una linea la confina in un riquadro, ripulisci il resto del riquadro.',
      },
      {
        question: 'Perché questa tecnica compare negli schemi medi?',
        answer:
          'Richiede note e un po’ di scansione, ma una cifra alla volta e nessuna coppia di celle uguali. Questo la colloca un gradino sopra i singoli e un gradino sotto le coppie di celle con candidati identici, ed è dove la mettiamo nella nostra scala di difficoltà.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Coppia nascosta nel Sudoku: come funziona',
    description: 'Come trovare una coppia nascosta nel Sudoku: due cifre che entrano solo in due celle di un’unità. Con esempio svolto e errori comuni.',
    h1: 'Coppia nascosta nel Sudoku',
    definition:
      'Una coppia nascosta sono due cifre che possono andare solo nelle stesse due celle di una riga, colonna o riquadro. Quelle due celle devono contenere quelle due cifre, quindi ogni altro candidato al loro interno si può eliminare. Si dice nascosta perché la coppia è sepolta tra altri candidati nelle due celle.',
    whenToUse: [
      'Hai le note sulla griglia e non restano singoli, coppie puntanti né coppie nude.',
      'Due cifre compaiono nelle note di sole due celle di un’unità, mentre quelle celle elencano anche altre cifre.',
      'Un’unità ha una manciata di celle vuote e un paio di cifre che sembrano ripresentarsi negli stessi posti.',
      'Sospetti che ci sia una coppia nuda ma non trovi celle identiche.',
    ],
    spot: [
      'Scegli una riga, colonna o riquadro con diverse celle vuote e scrivi tutti i candidati.',
      'Per ogni cifra mancante nell’unità, conta le celle dell’unità che la elencano ancora come candidato.',
      'Cerca due cifre che compaiono ciascuna in esattamente due celle, e che sono le stesse due celle.',
      'In quelle due celle, cancella ogni candidato tranne le due cifre della coppia.',
      'Controlla se nelle celle che ora hanno meno candidati compaiono nuovi singoli o coppie.',
    ],
    why: [
      'L’unità ha bisogno di una copia di ciascuna delle due cifre, e ogni cifra ha solo le stesse due celle in cui andare. Una cella prenderà una delle cifre e l’altra cella prenderà l’altra.',
      'Entrambe le celle sono quindi già impegnate. Qualunque altra cosa elenchino non potrà mai essere inserita lì, quindi quei candidati in più si possono eliminare.',
      'Le coppie nascoste rispecchiano le coppie nude, e in un’unità con poche celle vuote le due viste sono complementari. Se l’unità ha sei celle vuote, una coppia nascosta tra loro corrisponde a un quartetto nudo nelle altre quattro, ed è per questo che la forma nascosta è spesso più facile da vedere in un’unità affollata.',
      'I nostri schemi difficili sono i primi a richiedere questa tecnica, perché servono note complete e un conteggio deliberato. Esercitarti sulle posizioni degli esercizi è il modo più rapido per imparare che aspetto ha una coppia nascosta nelle note reali.',
    ],
    facts: { cells: '2 celle in una riga, colonna o riquadro', effect: 'Elimina gli altri candidati da quelle 2 celle' },
    compare:
      'Una coppia nuda elimina le sue due cifre dalle altre celle dell’unità. Una coppia nascosta fa l’opposto: elimina tutto tranne la coppia dalle sue due celle. Una coppia nuda è facile da vedere quando le note sono scritte; una coppia nascosta richiede di contare in quante celle compare ogni cifra.',
    mistakes: [
      'Confondere una coppia nascosta con una nuda. Controlla quali celle hanno candidati in più prima di decidere dove eliminare cifre.',
      'Accettare due cifre che condividono una sola cella. Entrambe le cifre devono essere confinate nelle stesse due celle.',
      'Eliminare le cifre della coppia dal resto dell’unità. L’eliminazione avviene dentro le due celle della coppia.',
      'Contare le celle da note non aggiornate. Un solo candidato obsoleto può rompere lo schema o inventarne uno falso.',
    ],
    tips: [
      'Conta, non scorrere. Per ogni cifra mancante in un’unità, conta le celle che la elencano ancora e cerca le cifre che compaiono in esattamente due celle.',
      'Due di queste cifre che condividono le stesse due celle formano la coppia. Scrivile prima di iniziare a cancellare.',
      'Se ti blocchi, rovescia il problema: una coppia nuda nelle altre celle dell’unità significa spesso una coppia nascosta nelle celle della coppia stessa.',
    ],
    faq: [
      {
        question: 'In cosa una coppia nascosta è diversa da una coppia nuda?',
        answer:
          'In una coppia nuda le due celle mostrano solo due candidati, e le due cifre si eliminano altrove. In una coppia nascosta le due celle mostrano anche candidati in più, e sono questi a essere eliminati. La coppia nascosta è la vista rovesciata della stessa logica.',
      },
      {
        question: 'Esistono singolo, coppia e tripletta nascosti?',
        answer:
          'Sì. I sottoinsiemi nascosti esistono di dimensione uno, due, tre e quattro. Il singolo nascosto è il caso di dimensione uno, e una coppia nascosta richiede due cifre confinate in due celle. Le nostre guide trattano il singolo nascosto e la coppia nascosta, e il singolo, la coppia e la tripletta nudi.',
      },
      {
        question: 'Perché una coppia nascosta è più difficile di una coppia nuda?',
        answer:
          'Le celle di una coppia nuda sembrano identiche a colpo d’occhio. Le celle di una coppia nascosta hanno altre cifre, quindi devi contare dove può andare ciascuna cifra. Questo conteggio in più è il motivo per cui la valutiamo un gradino più in alto.',
      },
      {
        question: 'Una coppia nascosta può comparire in un riquadro, in una riga e in una colonna?',
        answer:
          'Vive nell’unità che contiene entrambe le celle. Se le due celle condividono una riga e un riquadro, lo schema vale in entrambe le unità, e una qualsiasi delle due viste lo trova.',
      },
    ],
  },
  'naked-triple': {
    title: 'Tripletta nuda nel Sudoku: la tecnica spiegata',
    description: 'Cos’è una tripletta nuda nel Sudoku: tre celle che condividono tre candidati. Come riconoscerla, con un esempio svolto.',
    h1: 'Tripletta nuda nel Sudoku',
    definition:
      'Una tripletta nuda sono tre celle della stessa riga, colonna o riquadro i cui candidati, messi insieme, sono solo tre cifre. Quelle tre cifre devono riempire quelle tre celle, quindi si possono eliminare da tutte le altre celle dell’unità. Non serve che ogni cella abbia tutte e tre le cifre.',
    whenToUse: [
      'Hai le note complete sulla griglia e le coppie non funzionano più.',
      'Un’unità contiene diverse celle con due o tre candidati ciascuna, presi da un piccolo gruppo di cifre.',
      'Tre celle di un’unità, in tutte le loro note, nominano insieme solo tre cifre diverse.',
      'Ti serve un’eliminazione in un’unità affollata con poche celle vuote.',
    ],
    spot: [
      'Scegli un’unità con almeno cinque celle vuote e scrivi tutti i candidati.',
      'Elenca le celle che hanno due o tre candidati.',
      'Cerca tre di queste celle i cui candidati, messi insieme, sono solo tre cifre diverse, per esempio 1/4, 4/7 e 1/4/7.',
      'Elimina quelle tre cifre da ogni altra cella dell’unità.',
      'Controlla se le celle modificate contengono singoli o altri schemi.',
    ],
    why: [
      'Tre celle che tra loro possono contenere solo tre cifre le useranno tutte e tre. Non c’è nessuna cifra di scorta da prendere, quindi ogni cifra finisce in una delle tre celle.',
      'L’unità ha bisogno di una copia di ciascuna di quelle cifre, e la tripletta le ha reclamate tutte e tre. Le altre celle dell’unità non possono contenerne nessuna.',
      'La tripletta nuda è il punto in cui gli schemi delle note a matita smettono di essere ovvi. Non puoi più cercare due celle identiche: devi confrontare più celle e vedere che le loro note vengono da un piccolo gruppo comune.',
      'È anche la meno frequente delle tecniche sui sottoinsiemi nella nostra raccolta. La maggior parte degli schemi che richiedono eliminazioni usa coppie e intersezioni, e la tripletta compare solo quando uno schema è costruito per richiederla.',
    ],
    facts: { cells: '3 celle in una riga, colonna o riquadro', effect: 'Elimina 3 cifre dal resto dell’unità' },
    compare:
      'Una tripletta nuda è la versione a tre celle di una coppia nuda. È più difficile perché le celle non devono essere uguali: 1/4, 4/7 e 1/4/7 formano una tripletta anche se nessuna coppia di celle è identica. È questa forma più libera a renderla facile da perdere.',
    mistakes: [
      'Pretendere che ogni cella abbia tutte e tre le cifre. Una tripletta valida richiede solo che i candidati messi insieme siano tre cifre.',
      'Accettare quattro cifre nelle tre celle. L’unione deve essere esattamente di tre cifre.',
      'Dimenticare le celle dell’unità che stanno fuori dalla tripletta. L’eliminazione vale per tutte.',
      'Cercare in un’unità quasi vuota. Le triplette sono pratiche quando diverse celle hanno già pochi candidati.',
    ],
    tips: [
      'Cerca celle con due o tre candidati e raggruppa quelle che attingono alle stesse tre cifre.',
      'Scrivi le tre cifre su carta se serve. Una tripletta è facile da perdere di vista a mente.',
      'Controlla le unità con cinque o più celle vuote. In un’unità con quattro celle vuote si nasconderebbe piuttosto una coppia o un singolo.',
    ],
    faq: [
      {
        question: 'Ogni cella di una tripletta nuda deve avere tre candidati?',
        answer:
          'No. Una cella può avere due o tre candidati, purché le tre celle insieme usino solo tre cifre diverse. Per esempio, celle con 2/5, 5/9 e 2/9 formano una tripletta valida.',
      },
      {
        question: 'Quanto sono comuni le triplette nude?',
        answer:
          'Nella nostra raccolta sono rare rispetto a coppie e singoli. La quota esatta di schemi che ne usano una è indicata nella tabella di questa pagina.',
      },
      {
        question: 'Qual è la differenza tra una tripletta nuda e una nascosta?',
        answer:
          'Una tripletta nuda si vede nei candidati di tre celle. Una tripletta nascosta sono tre cifre confinate in tre celle che hanno anche altri candidati. Noi trattiamo la versione nuda; la coppia nascosta è la versione nascosta a due celle.',
      },
      {
        question: 'Posso trovare una tripletta nuda senza note?',
        answer:
          'In pratica no. Lo schema richiede i candidati di più celle insieme, quindi scrivili o usa le note automatiche.',
      },
    ],
  },
  'x-wing': {
    title: 'X-wing nel Sudoku: regole ed esempio',
    description: 'Come funziona l’X-wing nel Sudoku: un rettangolo di una cifra su due righe e due colonne. Esempio svolto, confronto con lo Swordfish e FAQ.',
    h1: 'X-wing nel Sudoku',
    definition:
      'Un X-wing è uno schema su una cifra che coinvolge quattro celle disposte a rettangolo. Se la cifra ha solo due celle possibili in ciascuna di due righe, e condividono le stesse due colonne, la cifra deve occupare angoli opposti. Si può allora eliminare dal resto di entrambe le colonne.',
    whenToUse: [
      'Hai le note attive e le tecniche più semplici non trovano più mosse.',
      'Una cifra compare in sole due celle in ciascuna di due righe, o in due colonne.',
      'Le due celle di una riga sono allineate nelle stesse colonne delle due celle di un’altra riga.',
      'Sei bloccato su uno schema difficile e vuoi un’eliminazione che non si basi su coppie di celle.',
    ],
    spot: [
      'Scegli una cifra e osserva i suoi candidati riga per riga.',
      'Trova una riga in cui la cifra ha esattamente due celle candidate. Annota le loro colonne.',
      'Trova una seconda riga in cui la cifra ha esattamente due candidati in quelle stesse due colonne.',
      'Le quattro celle formano un rettangolo. Elimina la cifra da ogni altra cella di quelle due colonne.',
      'Ripeti con le colonne come linee di base, e la cifra si elimina dal resto delle due righe.',
    ],
    why: [
      'Ciascuna delle due righe di base ha bisogno di una copia della cifra, in una delle sue due celle. Ci sono solo due modi per farlo senza mettere due copie nella stessa colonna: la cifra sta su una diagonale del rettangolo o sull’altra.',
      'In entrambi i casi, le due colonne ricevono la loro copia della cifra dal rettangolo. Nessun’altra cella di quelle colonne può contenerla, quindi quei candidati si eliminano.',
      'L’X-wing è la prima tecnica che lavora su tutta la griglia invece che dentro una sola unità. Le due righe possono essere lontane e le celle non devono toccarsi, ed è per questo che è difficile da vedere guardando la griglia e facile da trovare elencando i candidati.',
      'È anche la porta d’ingresso alla famiglia dei fish. Una volta che l’X-wing ha senso, lo Swordfish è la stessa idea con tre linee, e lo jellyfish con quattro.',
    ],
    facts: { cells: '4 celle in 2 righe e 2 colonne', effect: 'Elimina 1 cifra dal resto di 2 linee' },
    compare:
      'Un X-wing è uno Swordfish di dimensione due. Uno Swordfish usa tre righe e tre colonne invece di due, e le sue righe possono avere due o tre candidati ciascuna. Quando si applica elimina più candidati, ma è molto più difficile da vedere e compare molto più di rado.',
    mistakes: [
      'Usare righe con tre candidati. Ogni riga di base deve avere esattamente due candidati per la cifra.',
      'Usare colonne che non coincidono. Entrambe le righe devono avere i loro due candidati nelle stesse due colonne.',
      'Eliminare la cifra dalle celle del rettangolo stesso. L’eliminazione riguarda le altre celle delle due colonne.',
      'Dimenticare la versione trasposta. Lo stesso schema funziona con le colonne come linee di base e le righe come linee di copertura.',
    ],
    tips: [
      'Scegli la cifra con meno candidati rimasti sulla griglia. I fish si vedono meglio per le cifre quasi del tutto inserite.',
      'Elenca, per quella cifra, le righe in cui ha esattamente due candidati. Se due di quelle righe usano le stesse due colonne, hai un X-wing.',
      'Fai lo stesso con le colonne. Lo schema è simmetrico, quindi vale la pena controllare entrambe le direzioni.',
    ],
    faq: [
      {
        question: 'Cos’è un X-wing nel Sudoku?',
        answer:
          'Un X-wing è un rettangolo di quattro celle in cui una cifra può andare solo in due celle in ciascuna di due righe, e quelle celle condividono le stesse due colonne. La cifra deve stare in angoli opposti, quindi si elimina dal resto di entrambe le colonne.',
      },
      {
        question: 'Perché si chiama X-wing?',
        answer:
          'Il nome inglese è quello che si usa anche in Italia, a volte tradotto “ala a X”. Se unisci le due possibili diagonali del rettangolo, formano una X. La cifra sta esattamente su una delle due diagonali.',
      },
      {
        question: 'L’X-wing funziona anche con le colonne al posto delle righe?',
        answer:
          'Sì. Se la cifra ha due candidati in ciascuna di due colonne e condividono due righe, la cifra si elimina dal resto di quelle due righe.',
      },
      {
        question: 'Qual è la differenza tra un X-wing e uno Swordfish?',
        answer:
          'Un X-wing usa due righe e due colonne. Uno Swordfish usa tre righe e tre colonne. Hanno la stessa logica, ma lo Swordfish è più raro e più difficile da notare.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-wing nel Sudoku: come trovarlo',
    description: 'Come funziona l’XY-wing nel Sudoku: una cella perno e due pinze che fanno sparire una cifra comune. Esempio svolto con riferimenti alle celle.',
    h1: 'XY-wing nel Sudoku',
    definition:
      'Un XY-wing usa tre celle con esattamente due candidati ciascuna: un perno con le cifre X e Y, e due pinze che vedono il perno e contengono X con Z e Y con Z. Una delle pinze deve essere Z, quindi Z si può eliminare da ogni cella che vede entrambe le pinze.',
    whenToUse: [
      'Hai le note complete e molte celle con esattamente due candidati.',
      'Singoli, coppie e fish non funzionano più.',
      'Una cella a due candidati vede altre due celle a due candidati, ciascuna con una cifra in comune con lei.',
      'Vuoi un’eliminazione che funzioni tra unità diverse invece che dentro una sola riga, colonna o riquadro.',
    ],
    spot: [
      'Elenca le celle che hanno esattamente due candidati, dette celle bivalore.',
      'Scegline una come perno, con candidati X e Y.',
      'Trova una cella che vede il perno e contiene X e Z, e un’altra che vede il perno e contiene Y e Z, con la stessa Z.',
      'Cerca le celle che vedono entrambe le pinze e hanno Z come candidato.',
      'Elimina Z da quelle celle. Se non ce ne sono, prova con un altro perno.',
    ],
    why: [
      'Il perno è X oppure Y. Se è X, la pinza con X e Z non può essere X, quindi diventa Z. Se è Y, l’altra pinza non può essere Y, quindi diventa Z.',
      'In entrambi i casi una delle pinze è Z. Una cella che vede entrambe le pinze vedrebbe quella Z comunque vada il perno, quindi non può essere Z.',
      'L’XY-wing è una catena di ragionamento con tre anelli: il perno è una cifra o l’altra, e in ogni caso la scelta costringe la stessa cifra in una delle pinze. È lo schema più semplice in cui devi ragionare su ciò che deve essere vero in ogni ramo.',
      'Nella nostra raccolta, l’XY-wing è la tecnica che separa di più gli schemi esperti da quelli difficili. Imparare a trovare in fretta le celle bivalore rende ben oltre questo singolo schema.',
    ],
    facts: { cells: '3 celle: un perno e 2 pinze', effect: 'Elimina 1 cifra dalle celle che vedono entrambe le pinze' },
    compare:
      'Un X-wing nasce da una sola cifra ripetuta su un rettangolo. Un XY-wing nasce da tre cifre diverse in tre celle, che non devono formare un rettangolo né condividere un’unità. Richiede solo celle bivalore, e con le note complete è più facile da trovare di un fish.',
    mistakes: [
      'Scegliere pinze che non vedono il perno. Ogni pinza deve condividere una riga, colonna o riquadro con il perno.',
      'Usare pinze con cifre Z diverse. Entrambe le pinze devono condividere la stessa terza cifra.',
      'Eliminare Z da celle che vedono una sola pinza. Una cella deve vedere entrambe le pinze per perdere Z.',
      'Usare come perno o pinza una cella con tre candidati. Tutte e tre le celle devono avere due candidati.',
    ],
    tips: [
      'Segna ogni cella con esattamente due candidati. Con le note automatiche sono le celle che mostrano due cifre piccole.',
      'Per ciascuna di queste celle, guarda le celle a due candidati che vede. Un buon perno ne vede due che condividono ciascuna una cifra con lui e hanno la stessa terza cifra.',
      'Controlla le celle che vedono entrambe le pinze. Solo quelle perdono la cifra condivisa.',
    ],
    faq: [
      {
        question: 'Cos’è un XY-wing nel Sudoku?',
        answer:
          'È uno schema di tre celle con un perno a due candidati e due pinze a due candidati. Il perno contiene X e Y, una pinza contiene X e Z, l’altra contiene Y e Z. Una delle pinze deve essere Z, quindi Z si elimina dalle celle che le vedono entrambe.',
      },
      {
        question: 'Cos’è un XYZ-wing?',
        answer:
          'Un XYZ-wing è una variante in cui il perno ha tre candidati, X, Y e Z, e le pinze hanno X con Z e Y con Z. Z si elimina dalle celle che vedono il perno e entrambe le pinze. I nostri suggerimenti e le valutazioni degli schemi usano solo l’XY-wing, e ogni schema qui si risolve senza XYZ-wing.',
      },
      {
        question: 'L’XY-wing deve formare un rettangolo?',
        answer:
          'No. Le tre celle devono solo vedersi secondo lo schema perno-pinza. Possono stare in righe, colonne e riquadri diversi.',
      },
      {
        question: 'Perché l’XY-wing è una tecnica da esperti?',
        answer:
          'Richiede di seguire tre cifre diverse in tre celle di unità diverse. Non segue una sola riga o colonna, quindi è più difficile da notare. I nostri schemi esperti sono quelli che la richiedono.',
      },
    ],
  },
  swordfish: {
    title: 'Swordfish nel Sudoku: regole ed esempio',
    description: 'Lo Swordfish nel Sudoku spiegato: una cifra su tre righe e tre colonne. Esempio svolto, confronto con l’X-wing e FAQ.',
    h1: 'Swordfish nel Sudoku',
    definition:
      'Uno Swordfish, o pesce spada, è uno schema su una cifra che coinvolge tre righe e tre colonne. Se la cifra ha solo due o tre celle possibili in ciascuna di tre righe, e tutte quelle celle cadono nelle stesse tre colonne, la cifra si può eliminare dal resto di quelle colonne. Estende l’X-wing da due linee a tre.',
    whenToUse: [
      'Hai le note sulla griglia e la ricerca di un X-wing non ha trovato niente.',
      'Una cifra ha due o tre celle candidate in ciascuna di tre righe.',
      'Le celle candidate di quelle tre righe cadono, insieme, in sole tre colonne.',
      'Lavori su uno schema esperto e ogni tecnica più semplice si è fermata.',
    ],
    spot: [
      'Scegli una cifra ed elenca, per ogni riga, le colonne dei suoi candidati.',
      'Seleziona le righe in cui la cifra ha due o tre candidati.',
      'Trova tre di queste righe i cui candidati, messi insieme, cadono in sole tre colonne.',
      'Elimina la cifra da ogni altra cella di quelle tre colonne.',
      'Ripeti con le colonne come linee di base, e la cifra si elimina dal resto delle tre righe.',
    ],
    why: [
      'Ciascuna delle tre righe ha bisogno di una copia della cifra, e gli unici posti rimasti sono in tre colonne. Tre righe devono usare tutte e tre le colonne una volta sola, senza condividere una colonna, perché una colonna può contenere una sola copia della cifra.',
      'Quindi le tre colonne ricevono le loro copie della cifra da queste tre righe. Nessun’altra cella di quelle colonne può contenere la cifra.',
      'Lo Swordfish è raro nella pratica: nella nostra raccolta è la meno frequente delle dieci tecniche, e solo gli schemi esperti lo usano.',
      'Il ragionamento è lo stesso dell’X-wing: le linee di base esauriscono le linee di copertura, quindi nient’altro nelle linee di copertura può contenere la cifra. Se questo ti è chiaro, la dimensione maggiore è solo più contabilità.',
    ],
    facts: { cells: '6–9 celle in 3 righe e 3 colonne', effect: 'Elimina 1 cifra dal resto di 3 linee' },
    compare:
      'Uno Swordfish è la versione a tre linee di un X-wing. La logica è identica, ma le righe possono avere due o tre candidati ciascuna e non formano un rettangolo ordinato, quindi lo schema è molto più difficile da vedere. Compare molto più di rado e, quando c’è, può eliminare diversi candidati in un colpo solo.',
    mistakes: [
      'Pretendere che ogni riga abbia tre candidati. Vanno bene sia righe con due sia con tre candidati, purché l’unione delle colonne sia di tre.',
      'Contare quattro colonne. Se i candidati si distribuiscono su quattro colonne, non c’è nessuno Swordfish.',
      'Eliminare la cifra dalle celle dello schema stesso. L’eliminazione riguarda le altre celle delle tre colonne.',
      'Cercarlo prima di aver controllato gli X-wing, che sono più facili e più frequenti.',
    ],
    tips: [
      'Controlla prima un X-wing. Molte posizioni che sembrano uno Swordfish contengono un fish più piccolo, più facile da applicare.',
      'Per una cifra, elenca le colonne dei candidati di ogni riga e cerca tre righe le cui colonne insieme ne coprono solo tre.',
      'Ricorda che le righe possono avere due o tre candidati ciascuna. Uno Swordfish non deve usare tutte e nove le celle.',
    ],
    faq: [
      {
        question: 'Cos’è uno Swordfish nel Sudoku?',
        answer:
          'Uno Swordfish è un fish su una cifra. Quando tre righe hanno la cifra solo nelle stesse tre colonne, la cifra si può eliminare dal resto di quelle colonne. Lo stesso schema funziona con le colonne come base e le righe come copertura.',
      },
      {
        question: 'In cosa uno Swordfish è diverso da un X-wing?',
        answer:
          'Un X-wing usa due righe e due colonne. Uno Swordfish usa tre righe e tre colonne. La logica è la stessa, ma lo Swordfish è più grande, più raro e più difficile da vedere.',
      },
      {
        question: 'Perché si chiama Swordfish?',
        answer:
          'Il nome viene dalla famiglia dei fish nella teoria del Sudoku. Lo schema di dimensione due è l’X-wing, quello di dimensione tre è lo Swordfish e quello di dimensione quattro è lo jellyfish.',
      },
      {
        question: 'Quanto è raro lo Swordfish nei nostri schemi?',
        answer:
          'È la più rara delle nostre dieci tecniche. La tabella di questa pagina mostra esattamente quanti schemi di ciascun livello la usano, contati dalla raccolta di schemi.',
      },
    ],
  },
};
