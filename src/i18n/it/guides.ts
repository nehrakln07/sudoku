/**
 * Guide lunghe: l’hub delle strategie, le dieci guide alle tecniche, le pagine delle regole e del
 * risolutore, il glossario, la spiegazione dei livelli di difficoltà e i testi extra di Chi siamo e delle pagine.
 *
 * I numeri non sono mai scritti qui. Tutto ciò che si conta (quanti schemi richiedono una tecnica,
 * quante cifre date ha un livello, le griglie degli esempi svolti) viene calcolato dalla raccolta di schemi
 * da scripts/technique-stats.ts e inserito nei {segnaposto} in fase di build.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Ultimo aggiornamento: {date}',
    nav: { glossary: 'Glossario', levels: 'Livelli di difficoltà' },
    whenToUse: 'Quando usare questa tecnica',
    howToSpot: 'Come riconoscerla sulla griglia',
    whyItWorks: 'Perché funziona',
    tips: 'Consigli per trovarla più in fretta',
    mistakes: 'Errori comuni',
    faq: 'Domande frequenti',
    keepLearning: 'Continua a imparare',
    compareHeading: '{technique} a confronto con {other}',
    dataHeading: 'Quanto spesso serve nei nostri schemi',
    exampleHeading: 'Esempio svolto su una griglia reale',
    practiceLink: 'Esercizi sulla tecnica {technique}',
    lessonLink: 'Segui la lezione sulla tecnica {technique}',
    hubLink: 'Tutte le strategie del Sudoku',
    solverLink: 'Apri il risolutore passo dopo passo',
    glossaryLink: 'Glossario del Sudoku',
    levelsLink: 'Come funzionano i livelli di difficoltà',
    relatedHeading: 'Due tecniche collegate',
    stepName: 'Passaggio {n}',
    table: {
      feature: 'Caratteristica',
      cells: 'Celle coinvolte',
      level: 'Livello di difficoltà',
      share: 'Quota dei nostri schemi che la usano',
      effect: 'Cosa fa',
    },
    example: {
      intro:
        'Questa è una posizione reale dello schema {puzzle} della nostra raccolta. {filled} celle su 81 sono compilate e {empty} sono ancora vuote.',
      diagramLabel: 'Griglia di Sudoku dallo schema {puzzle} che mostra lo schema di questa tecnica',
      caption: 'Le celle evidenziate formano lo schema. I candidati barrati sono quelli che la tecnica elimina.',
      cellsLead: 'Candidati nelle celle che contano:',
      cellCandidates: '{cell}: {digits}',
      resultPlace: 'Risultato: la cella {cell} è {digit}.',
      resultEliminate: 'Risultato: questi candidati vengono eliminati: {list}.',
      eliminated: '{cell} (perde {digits})',
    },
    data: {
      summary: 'Su {total} schemi della nostra raccolta, {used} ({percent}) usano la tecnica {technique} almeno una volta lungo la strada verso la soluzione.',
      hardest: 'In {count} di questi è la tecnica più difficile di cui lo schema ha bisogno.',
      levelColumn: 'Livello',
      puzzlesColumn: 'Schemi',
      useColumn: 'La usano',
      shareColumn: 'Quota',
      hardestColumn: 'La richiedono come la più difficile',
      note: 'Una tecnica viene conteggiata quando il nostro risolutore, che sceglie sempre per primo il passo più semplice disponibile, la applica almeno una volta. Uno schema presente sulla griglia ma non necessario non viene contato. Questi numeri vengono ricalcolati dai file degli schemi a ogni build del sito.',
    },
    techniqueFooter: {
      practiceIntro: 'Mettiti alla prova su posizioni reali:',
      relatedIntro: 'Tecniche che funzionano bene insieme a questa:',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Strategie Sudoku: 10 tecniche e trucchi spiegati',
    description:
      'Strategie Sudoku dal singolo nudo allo Swordfish, ordinate per difficoltà. Ogni tecnica ha un esempio svolto, un confronto e dati reali.',
    h1: 'Guida alle strategie del Sudoku',
    definition:
      'La strategia nel Sudoku è l’insieme delle tecniche logiche che permettono di riempire ogni cella senza tirare a indovinare. Si parte dai singoli, che inseriscono una cifra direttamente, poi si passa ai trucchi di eliminazione come coppie e coppie puntanti, e infine a schemi come X-wing, XY-wing e Swordfish. Questa guida le ordina per difficoltà.',
    whenHeading: 'Quale tecnica scegliere',
    when: [
      'Una cella o un’unità è quasi piena: cerca singoli nudi e singoli nascosti.',
      'Sei bloccato e hai scritto le note: cerca coppie nude, coppie puntanti e riduzione riquadro-linea.',
      'Le note sono scritte e la griglia è piena di celle con due candidati: cerca coppie nascoste, triplette nude e XY-wing.',
      'Una cifra si ripete nelle stesse righe o colonne: cerca un X-wing, poi uno Swordfish.',
    ],
    orderHeading: 'L’ordine in cui procedere',
    order: [
      'Cerca singoli nudi e nascosti finché non ne restano.',
      'Attiva le note, oppure scrivi a mano tutti i candidati.',
      'Cerca coppie puntanti e riduzione riquadro-linea, che richiedono una sola cifra alla volta.',
      'Cerca le coppie nude, poi le coppie nascoste e le triplette nude.',
      'Solo allora cerca X-wing, XY-wing e Swordfish.',
      'Dopo ogni eliminazione, torna al punto 1: potrebbe essere comparso un singolo.',
    ],
    tableHeading: 'Tutte e dieci le tecniche a confronto',
    tableName: 'Tecnica',
    tableLevel: 'Livello',
    tableCells: 'Celle coinvolte',
    tableShare: 'Quota dei nostri schemi che la usano',
    levelIntro: 'Tecniche di questo livello:',
    mistakesHeading: 'Errori comuni nella strategia',
    mistakes: [
      'Tirare a indovinare invece di eliminare. Ogni schema qui si risolve con la sola logica, quindi tentare a caso non serve mai.',
      'Passare agli schemi avanzati prima di aver finito la scansione facile. Un singolo dimenticato costa più tempo di qualsiasi wing.',
      'Lasciare che le note diventino obsolete. Un candidato non aggiornato fa comparire schemi che non ci sono e ne nasconde altri che ci sono.',
      'Prendere il nome di una tecnica per la sua regola. Controlla che cifre e celle corrispondano davvero prima di eliminare qualcosa.',
    ],
    faqHeading: 'Domande frequenti',
    faq: [
      {
        question: 'Qual è la migliore strategia per risolvere il Sudoku?',
        answer:
          'Cerca prima i singoli, aggiungi le note quando finiscono, poi cerca le eliminazioni: coppie puntanti e riduzione riquadro-linea, poi coppie e triplette, poi wing e fish. Dopo ogni eliminazione, riesamina sempre la griglia in cerca di singoli.',
      },
      {
        question: 'Esistono trucchi per il Sudoku che funzionano sempre?',
        answer:
          'Nessun trucco da solo risolve ogni schema, ma l’ordine conta. Una scansione rapida cifra per cifra trova i singoli nascosti, e le tecniche di questa pagina coprono tutto ciò che servono i nostri schemi, quindi nessuno richiede di tirare a indovinare.',
      },
      {
        question: 'Quale tecnica dovrei imparare dopo i singoli?',
        answer:
          'Impara subito la coppia puntante. Richiede una cifra alla volta, sblocca molti schemi medi e ti prepara alla riduzione riquadro-linea e alla coppia nuda.',
      },
      {
        question: 'Servono tutte e dieci le tecniche per risolvere uno schema?',
        answer:
          'Non per gli schemi facili e medi. Quelli facili richiedono solo i due singoli, e quelli medi aggiungono coppie e trucchi sulle linee. Gli schemi difficili ed esperti richiedono le altre, e la tabella dei dati in questa pagina mostra quanti schemi usano ciascuna.',
      },
    ],
    practiceLink: 'Esercizi sulle tecniche',
    learnLink: 'Segui le lezioni guidate',
  },

  rules: {
    title: 'Regole del Sudoku: come si gioca per principianti',
    description:
      'Le regole del Sudoku in un minuto: come si gioca, come trovare la prima mossa e un esempio svolto su una griglia reale con i riferimenti alle celle.',
    h1: 'Regole del Sudoku: come si gioca',
    definition:
      'Il Sudoku si gioca su una griglia 9×9 divisa in nove riquadri 3×3. Le regole del Sudoku sono semplici: riempi ogni cella vuota con una cifra da 1 a 9 in modo che ogni riga, ogni colonna e ogni riquadro contenga ciascuna cifra una volta sola. Non serve nessun calcolo, e ogni schema qui ha un’unica soluzione.',
    glanceHeading: 'Le regole in breve',
    glance: [
      'Ogni riga contiene le cifre da 1 a 9 una volta sola.',
      'Ogni colonna contiene le cifre da 1 a 9 una volta sola.',
      'Ogni riquadro 3×3 contiene le cifre da 1 a 9 una volta sola.',
    ],
    stepsHeading: 'Come trovare la prima mossa',
    exampleHeading: 'La tua prima mossa, su una griglia reale',
    levelsHeading: 'Cosa richiede ciascun livello di difficoltà',
    levelsIntro: 'Le regole non cambiano mai da un livello all’altro. Cambiano la tecnica che serve e quanto lo schema ti dà all’inizio.',
    levelsTable: { level: 'Livello', techniques: 'Tecnica più difficile richiesta', givens: 'Cifre date all’inizio' },
    givensRange: 'da {min} a {max}',
    mistakesHeading: 'Errori comuni dei principianti',
    mistakes: [
      'Tirare a indovinare. Se non sei sicuro, cerca una cella o un’unità in cui è possibile una sola cosa, oppure usa il pulsante Suggerimento.',
      'Ripetere una cifra in un riquadro. Si controllano righe e colonne e ci si dimentica del riquadro.',
      'Trattare il Sudoku come aritmetica. Le cifre sono solo simboli, e le somme non contano mai.',
      'Inserire cifre senza note in uno schema più difficile. Le note a matita rendono visibili le tecniche successive.',
    ],
    faqExtra: [
      {
        question: 'Ogni Sudoku ha una sola soluzione?',
        answer:
          'Uno schema ben formato sì. Ogni schema di questo sito ha esattamente una soluzione, che dimostriamo quando lo schema viene generato e ricontrolliamo a ogni build del sito.',
      },
      {
        question: 'Nel Sudoku devo mai tirare a indovinare?',
        answer:
          'Non qui. Ogni schema di questo sito si completa con le dieci tecniche delle nostre guide alle strategie, quindi non servono mai tentativi a caso.',
      },
    ],
    practiceLink: 'Gioca a un Sudoku facile',
    strategyLink: 'Scopri le tecniche dietro i suggerimenti',
  },

  solver: {
    title: 'Risolutore Sudoku con spiegazione passo dopo passo',
    description:
      'Inserisci un Sudoku qualsiasi e guardalo risolvere una tecnica alla volta, con ogni passaggio spiegato. Gratis, immediato e senza inviare nulla.',
    h1: 'Risolutore Sudoku con spiegazione passo dopo passo',
    definition:
      'Un risolutore di Sudoku trova la soluzione dello schema che inserisci. Questo spiega anche ogni passaggio: risolve come farebbe una persona, indicando la tecnica dietro ogni mossa, come un singolo nudo o un X-wing, e mostrando esattamente quali celle sono coinvolte. Funziona nel tuo browser, quindi il tuo schema resta privato.',
    whenHeading: 'Quando usare il risolutore',
    when: [
      'Sei bloccato su uno schema di un libro o di un giornale e vuoi capire la mossa successiva, non solo la soluzione.',
      'Vuoi verificare che uno schema che hai inserito abbia esattamente una soluzione.',
      'Stai imparando le tecniche e vuoi vederle applicate a una griglia reale.',
      'Vuoi scoprire quanto è davvero difficile uno schema.',
    ],
    spotHeading: 'Come si usa',
    spot: [
      'Scrivi nella griglia le cifre che conosci, oppure incolla tutti gli 81 caratteri usando 0 o un punto per le celle vuote.',
      'Premi Risolvi. Il risolutore controlla prima che lo schema abbia esattamente una soluzione.',
      'Leggi i passaggi in ordine. Ognuno indica la tecnica e le celle che usa.',
      'Se ti serve una sola mossa, fermati dopo il primo passaggio e giocala tu.',
      'Se il risolutore dice che lo schema richiede più delle nostre dieci tecniche, le celle rimaste vengono completate con una ricerca e indicate come tali.',
    ],
    exampleHeading: 'Com’è fatto un passaggio',
    compareHeading: 'Risolutore passo dopo passo a confronto con uno che dà solo la soluzione',
    compareTable: {
      feature: 'Domanda',
      ours: 'Questo risolutore',
      plain: 'Risolutore che dà solo la soluzione',
      rows: [
        { label: 'Mostra la soluzione', ours: 'Sì', plain: 'Sì' },
        { label: 'Spiega ogni passaggio', ours: 'Sì, in parole semplici', plain: 'No' },
        { label: 'Indica la tecnica usata', ours: 'Sì', plain: 'No' },
        { label: 'Verifica che lo schema abbia una sola soluzione', ours: 'Sì, prima di risolvere', plain: 'A volte' },
        { label: 'Ti dice quando la logica finisce', ours: 'Sì, i passaggi di ricerca sono indicati', plain: 'No' },
      ],
    },
    dataHeading: 'Le tecniche che il risolutore sa indicare',
    dataIntro:
      'Tutti i {total} schemi della nostra raccolta vengono risolti dal risolutore passo dopo passo usando solo le tecniche qui sotto, senza tirare a indovinare. La tabella mostra quanti ne usano ciascuna almeno una volta.',
    dataTable: { technique: 'Tecnica', puzzles: 'Schemi che la usano', share: 'Quota della raccolta' },
    mistakesHeading: 'Errori comuni quando inserisci uno schema',
    mistakes: [
      'Sbagliare a digitare una cifra data. Una sola cifra sbagliata di solito rende lo schema irrisolvibile, e il risolutore te lo dice.',
      'Dimenticare una cifra mentre copi da un giornale. Uno schema con troppe poche cifre date può avere molte soluzioni.',
      'Aspettarsi una risposta unica da uno schema con più soluzioni. Il risolutore lo segnala invece di sceglierne una.',
      'Inserire i candidati come cifre date. Nella griglia vanno solo le cifre fisse, non le note a matita.',
    ],
    faqHeading: 'Domande frequenti',
    faq: [
      {
        question: 'Come funziona un risolutore di Sudoku passo dopo passo?',
        answer:
          'Cerca la mossa logica più semplice disponibile, la applica e ripete. Ogni mossa viene indicata e spiegata, quindi vedi lo stesso ragionamento che userebbe una persona invece di una ricerca a forza bruta.',
      },
      {
        question: 'Il mio schema viene inviato a un server?',
        answer:
          'No. Il risolutore funziona nel tuo browser e nulla di ciò che scrivi viene caricato. Il sito non ha nessun backend.',
      },
      {
        question: 'Cosa succede se lo schema non ha soluzione o ne ha più di una?',
        answer:
          'Il risolutore lo verifica per prima cosa. Se non c’è nessuna soluzione, o ce n’è più di una, te lo dice invece di tirare a indovinare, perché uno schema con più soluzioni non è un Sudoku ben formato.',
      },
      {
        question: 'Posso usare il risolutore per uno schema da una foto?',
        answer:
          'Sì. La pagina Gioca a qualsiasi Sudoku può leggere nel tuo browser la foto di una griglia stampata, lasciarti correggere ogni cifra di cui non è sicura e poi farti giocare lo schema o chiedere suggerimenti.',
      },
    ],
    importLink: 'Gioca a qualsiasi schema da una foto o da un link',
    strategyLink: 'Scopri le tecniche che indica',
  },

  glossary: {
    title: 'Glossario del Sudoku: i termini da conoscere',
    description:
      'Definizioni chiare dei termini del Sudoku: candidato, unità, singolo nudo, X-wing, cella bivalore e altri, ognuna con un link da condividere.',
    h1: 'Glossario del Sudoku',
    definition:
      'Questo glossario definisce le parole usate nelle guide al Sudoku, dalla griglia stessa (cella, riga, riquadro) alle tecniche di risoluzione (singolo nudo, X-wing, Swordfish). Ogni voce è un breve paragrafo con un proprio link, così puoi condividere la definizione esatta che ti serve. I termini che hanno una guida completa rimandano a essa.',
    jumpLabel: 'Vai a un termine',
    readGuide: 'Leggi la guida',
    termSetName: 'Glossario del Sudoku',
    terms: [
      { id: 'cell', term: 'Cella', definition: 'Uno degli 81 quadratini di una griglia di Sudoku. Una cella contiene una cifra da 1 a 9 oppure è vuota. Le celle si indicano con riga e colonna, quindi R4C7 è la cella in riga 4, colonna 7.' },
      { id: 'row', term: 'Riga', definition: 'Una linea orizzontale di nove celle. Ogni riga deve contenere ciascuna cifra da 1 a 9 una volta sola. Le righe sono numerate da 1 a 9 dall’alto in basso.' },
      { id: 'column', term: 'Colonna', definition: 'Una linea verticale di nove celle. Ogni colonna deve contenere ciascuna cifra da 1 a 9 una volta sola. Le colonne sono numerate da 1 a 9 da sinistra a destra.' },
      { id: 'box', term: 'Riquadro', definition: 'Uno dei nove quadrati 3×3 che compongono la griglia, detto anche blocco o regione. Ogni riquadro deve contenere ciascuna cifra da 1 a 9 una volta sola. I riquadri sono numerati da 1 a 9 da sinistra a destra e dall’alto in basso.' },
      { id: 'unit', term: 'Unità', definition: 'Una riga, una colonna o un riquadro. Ogni unità ha nove celle e deve contenere ciascuna cifra una volta, ed è per questo che la maggior parte delle tecniche si descrive come un lavoro dentro un’unità. Una griglia ha 27 unità.' },
      { id: 'peers', term: 'Celle collegate', definition: 'Le celle che condividono una riga, una colonna o un riquadro con una data cella. Ogni cella ha 20 celle collegate. Una cifra inserita in una cella è esclusa in tutte le sue celle collegate.' },
      { id: 'given', term: 'Cifra data', definition: 'Una cifra stampata sulla griglia all’inizio dello schema, detta anche dato o indizio. Le cifre date non si possono cambiare. Gli schemi più facili tendono a partire con più cifre date, ma la difficoltà dipende dalle tecniche richieste.' },
      { id: 'candidate', term: 'Candidato', definition: 'Una cifra che potrebbe ancora andare legittimamente in una cella vuota, date le cifre già inserite nella sua riga, colonna e riquadro. Le tecniche funzionano eliminando candidati finché ne resta uno solo.' },
      { id: 'notes', term: 'Note', definition: 'Piccole cifre scritte in una cella per ricordarne i candidati rimasti, dette anche note a matita. Le note rendono visibili le tecniche di eliminazione come coppie e fish. Le note automatiche le compilano al posto tuo.' },
      { id: 'placement', term: 'Inserimento', definition: 'Scrivere una cifra definitiva in una cella. I singoli portano a inserimenti, mentre la maggior parte delle altre tecniche porta a eliminazioni che preparano un inserimento successivo.' },
      { id: 'elimination', term: 'Eliminazione', definition: 'Togliere un candidato da una cella perché la cifra non può andare lì. La maggior parte delle tecniche avanzate non inserisce cifre direttamente: elimina candidati finché compare un singolo.' },
      { id: 'naked-single', term: 'Singolo nudo', definition: 'Una cella vuota con un solo candidato rimasto. La cifra deve andare lì. È la tecnica più elementare e si trova guardando una sola cella e le sue celle collegate.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Singolo nascosto', definition: 'Una cifra che ha una sola cella possibile in una riga, colonna o riquadro. La cella può elencare ancora altri candidati, ma la cifra non ha nessun altro posto in quell’unità.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Coppia nuda', definition: 'Due celle di un’unità che contengono esattamente gli stessi due candidati. Quelle cifre appartengono a quelle due celle, quindi si eliminano dalle altre celle dell’unità.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Tripletta nuda', definition: 'Tre celle di un’unità i cui candidati, messi insieme, sono solo tre cifre. Le tre cifre appartengono a quelle celle, quindi si eliminano dal resto dell’unità.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Coppia nascosta', definition: 'Due cifre che possono andare solo nelle stesse due celle di un’unità. Quelle celle non possono contenere altro, quindi i loro altri candidati si eliminano.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Coppia puntante', definition: 'Una cifra i cui candidati in un riquadro stanno tutti su una riga o una colonna. La cifra si elimina dal resto di quella linea fuori dal riquadro. Con tre celle si parla di tripletta puntante.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Riduzione riquadro-linea', definition: 'Una cifra i cui candidati in una riga o colonna stanno tutti in un riquadro. La cifra si elimina dal resto di quel riquadro. È l’immagine speculare di una coppia puntante.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Candidati bloccati', definition: 'Il nome comune per coppie puntanti e riduzione riquadro-linea insieme. Un candidato è bloccato quando un riquadro e una linea si sovrappongono in modo che la cifra debba stare nella sovrapposizione.' },
      { id: 'x-wing', term: 'X-wing', definition: 'Un rettangolo di una cifra su due righe e due colonne. Se la cifra ha solo due celle in ciascuna di due righe, e condividono due colonne, la cifra si elimina dal resto di quelle colonne.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Swordfish', definition: 'Un fish su una cifra che coinvolge tre righe e tre colonne. Se tre righe hanno la cifra solo nelle stesse tre colonne, si elimina dal resto di quelle colonne. In italiano si dice anche pesce spada.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Fish', definition: 'La famiglia di schemi che comprende l’X-wing (dimensione due), lo Swordfish (dimensione tre) e lo jellyfish (dimensione quattro). Un fish usa una cifra, un insieme di linee di base e lo stesso numero di linee di copertura.' },
      { id: 'xy-wing', term: 'XY-wing', definition: 'Tre celle a due candidati: un perno con X e Y, e due pinze con X e Z e con Y e Z. Z si elimina da ogni cella che vede entrambe le pinze.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-wing', definition: 'Una variante dell’XY-wing in cui il perno ha tre candidati, X, Y e Z. Z si elimina dalle celle che vedono il perno e entrambe le pinze. Il risolutore di questo sito non ne ha bisogno.' },
      { id: 'bivalue-cell', term: 'Cella bivalore', definition: 'Una cella vuota con esattamente due candidati. Le celle bivalore sono i mattoni dell’XY-wing e sono un buon punto di partenza per cercare i wing.' },
      { id: 'pivot', term: 'Perno', definition: 'La cella centrale di un XY-wing, che contiene le due cifre X e Y. Ciascuna delle due pinze condivide con il perno una di quelle cifre.' },
      { id: 'pincer', term: 'Pinza', definition: 'Una delle due celle esterne di un XY-wing. Ogni pinza vede il perno e contiene una delle cifre del perno più la cifra condivisa Z.' },
      { id: 'base-line', term: 'Linea di base', definition: 'In un fish, una delle righe (o colonne) che contengono la cifra in un numero limitato di posizioni. Le linee di base decidono in quali linee di copertura è confinata la cifra.' },
      { id: 'cover-line', term: 'Linea di copertura', definition: 'In un fish, una delle colonne (o righe) in cui cadono i candidati delle linee di base. La cifra si elimina dalle linee di copertura fuori dalle linee di base.' },
      { id: 'house', term: 'Regione', definition: 'Un altro nome per un’unità: una riga, una colonna o un riquadro. Alcuni autori di Sudoku scrivono regione o house, altri unità.' },
      { id: 'unique-solution', term: 'Soluzione unica', definition: 'Un Sudoku ben formato ha esattamente un completamento valido. Per ogni schema di questo sito è dimostrato che ne ha uno, e la soluzione viene ricontrollata a ogni build.' },
      { id: 'guessing', term: 'Tirare a indovinare', definition: 'Provare una cifra senza un motivo logico per vedere cosa succede, detto anche per tentativi o biforcazione. I nostri schemi sono costruiti in modo che tirare a indovinare non serva mai.' },
      { id: 'backtracking', term: 'Backtracking', definition: 'Un metodo informatico che prova le cifre in ordine e le annulla quando falliscono. Trova sempre la soluzione ma non la spiega in termini umani. Lo usiamo solo per dimostrare che uno schema ha una soluzione.' },
      { id: 'human-solver', term: 'Risolutore in stile umano', definition: 'Un risolutore che applica le tecniche che userebbe una persona, scegliendo sempre per primo il passo più semplice disponibile. Lo usiamo per valutare gli schemi e per alimentare i suggerimenti e il risolutore passo dopo passo.' },
      { id: 'difficulty-rating', term: 'Valutazione della difficoltà', definition: 'La tecnica più difficile che uno schema richiede. Su questo sito il livello facile richiede singoli, il medio aggiunge coppie e trucchi sulle linee, il difficile aggiunge coppie nascoste, triplette e X-wing, l’esperto aggiunge XY-wing e Swordfish.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Numero di cifre date', definition: 'Quante cifre date ha uno schema all’inizio. È una guida debole alla difficoltà, perché uno schema con poche cifre date può comunque risolversi con tecniche semplici.' },
      { id: 'daily-puzzle', term: 'Sudoku del giorno', definition: 'Uno schema al giorno, uguale per tutti i giocatori. La difficoltà segue il giorno della settimana, e vincere nella giornata allunga la tua serie.', link: '/daily/' },
      { id: 'streak', term: 'Serie', definition: 'Il numero di giorni consecutivi in cui hai completato il Sudoku del giorno. Viene salvata solo sul tuo dispositivo.' },
      { id: 'auto-notes', term: 'Note automatiche', definition: 'Un’opzione di gioco che compila ogni candidato e lo mantiene aggiornato mentre giochi. Ti evita la contabilità così puoi concentrarti sul riconoscere gli schemi.' },
    ],
  },

  levels: {
    title: 'Livelli di difficoltà del Sudoku: come li valutiamo',
    description:
      'Come Sudoku Toki valuta gli schemi: facile, medio, difficile ed esperto dipendono dalle tecniche richieste, non da quante cifre sono date.',
    h1: 'Livelli di difficoltà del Sudoku',
    definition:
      'I livelli di difficoltà del Sudoku descrivono quanto è difficile risolvere uno schema con la logica. Su questo sito il livello è la tecnica più difficile che lo schema richiede: il facile solo singoli, il medio aggiunge coppie e trucchi sulle linee, il difficile coppie nascoste, triplette e X-wing, l’esperto XY-wing e Swordfish. Mai dal numero di cifre date.',
    howHeading: 'Come uno schema ottiene la sua valutazione',
    how: [
      'Un programma costruisce una griglia completa e toglie le cifre una alla volta, conservando una rimozione solo se lo schema ha ancora esattamente una soluzione.',
      'Un secondo programma risolve poi lo schema come farebbe una persona, scegliendo sempre la tecnica più semplice disponibile. Registra ogni tecnica che usa.',
      'La tecnica più difficile di quell’elenco decide il livello. Uno schema che richiede solo singoli è facile. Uno che richiede un X-wing è difficile. Uno che richiede uno Swordfish o un XY-wing è esperto.',
      'Gli schemi che il risolutore non riesce a finire con le nostre dieci tecniche vengono scartati, quindi nessuno schema richiede mai di tirare a indovinare.',
    ],
    tableHeading: 'I quattro livelli in sintesi',
    table: {
      level: 'Livello',
      techniques: 'Tecniche richieste',
      givens: 'Cifre date all’inizio',
      puzzles: 'Schemi nella raccolta',
    },
    perLevel: {
      easy: 'Singoli nudi e singoli nascosti',
      medium: 'Aggiunge coppie nude, coppie puntanti e riduzione riquadro-linea',
      hard: 'Aggiunge coppie nascoste, triplette nude e X-wing',
      expert: 'Aggiunge XY-wing e Swordfish',
    },
    givensRange: 'da {min} a {max}',
    whoHeading: 'Quale livello fa per te',
    who: [
      'Facile: sei nuovo del Sudoku, oppure vuoi uno schema rilassante che non richiede note a matita.',
      'Medio: conosci le regole e i due singoli, e vuoi iniziare a usare note ed eliminazioni.',
      'Difficile: ti senti a tuo agio con le coppie e vuoi incontrare coppie nascoste, triplette e X-wing.',
      'Esperto: ti piacciono le lunghe catene di logica e cerchi volentieri wing e fish.',
    ],
    notHeading: 'Cosa non decide il livello',
    not: [
      'Il solo numero di cifre date. I nostri schemi più facili partono in media con più cifre, ma un livello dipende dalle tecniche richieste, non da quanto sembra piena la griglia.',
      'Il tempo che serve per risolvere. Il tempo dipende da te quanto dallo schema.',
      'La simmetria o l’aspetto. Una griglia dall’aria ordinata non è una griglia più facile.',
    ],
    faqHeading: 'Domande frequenti',
    faq: [
      {
        question: 'Come decide Sudoku Toki se uno schema è facile o difficile?',
        answer:
          'Un risolutore che si comporta come una persona risolve ogni schema e registra la tecnica più difficile di cui ha bisogno. Quella tecnica decide il livello, quindi la valutazione di uno schema ti dice cosa dovrai saper fare, non quanti numeri sono stampati.',
      },
      {
        question: 'Uno schema difficile richiede mai di tirare a indovinare?',
        answer:
          'No. Gli schemi che il risolutore non riesce a finire con le nostre dieci tecniche vengono scartati durante la generazione, e il controllo viene ripetuto a ogni build del sito.',
      },
      {
        question: 'Perché non valutate in base al numero di cifre date?',
        answer:
          'In generale il numero di cifre date è un indicatore debole: schemi con lo stesso numero di cifre date possono differire molto per le tecniche che richiedono. Valutare per tecnica è una guida più onesta a ciò che si prova risolvendo.',
      },
      {
        question: 'Posso vedere quali tecniche richiede uno schema?',
        answer:
          'Sì. Ogni pagina di gioco ha un elenco chiuso “Tecniche richieste da questo schema”. È chiuso per impostazione predefinita perché è uno spoiler.',
      },
    ],
    strategyLink: 'Scopri le tecniche dietro ogni livello',
  },

  about: {
    whoHeading: 'Chi realizza questo sito',
    who: [
      'Sudoku Toki è un progetto indipendente. Non è gestito da un editore né da una rete pubblicitaria, e le guide, il generatore di schemi e il sito stesso sono costruiti insieme in un unico progetto.',
      'Il sito non ha account e le tue partite restano nel tuo browser. È gratuito e si sostiene con gli annunci di Google AdSense, che non compaiono mai dentro la griglia di gioco né nella sezione Bambini.',
    ],
    guaranteeHeading: 'La nostra garanzia: niente tentativi a caso',
    guarantee: [
      'Ogni schema si può finire usando solo le dieci tecniche delle nostre guide alle strategie, quindi nessuno richiede tentativi a caso. Un risolutore che applica quelle tecniche viene eseguito sull’intera raccolta a ogni build del sito, e la build si ferma se anche uno solo schema non riesce.',
      'All’ultimo conteggio, il controllo ha riguardato {total} schemi, e quelli risolti con la sola logica sono {solved}.',
    ],
    contactHeading: 'Contatti',
    contact: 'Domande, correzioni e idee sono benvenute. Per scriverci, vai alla pagina {link}.',
    contactLinkText: 'contatti',
    contactLabel: 'Contatti',
  },

  extras: {
    kids: [
      {
        heading: 'Perché il Sudoku funziona con i bambini',
        paragraphs: [
          'Il Sudoku per bambini è un’introduzione gentile al pensiero logico. La griglia 4×4 ha solo quattro cifre e quattro piccoli riquadri, quindi un bambino vede l’intero schema in un colpo d’occhio. La griglia 6×6 aggiunge qualcosa da tenere a mente ed è un buon passo successivo.',
          'Non servono né lettura né calcoli. I bambini mettono ogni numero in modo che non si ripeta in una riga, colonna o riquadro. Quando un numero non ci sta, il gioco spiega perché con parole semplici invece di segnarlo come sbagliato.',
        ],
      },
      {
        heading: 'Consigli per genitori e insegnanti',
        paragraphs: [
          'Lascia che tuo figlio inizi dalla griglia 4×4 e trovi una cella in cui ci sta un solo numero. Chiedigli di spiegare come lo sa, perché dire il motivo ad alta voce è il momento in cui si impara. Non c’è cronometro, quindi non c’è nessuna pressione a fare in fretta.',
          'Quando le griglie 4×4 diventano facili, passa alla 6×6. Se al bambino piace, il gioco completo 9×9 parte dal livello facile e dalla guida su come si gioca.',
        ],
      },
    ],
    printable: [
      {
        heading: 'Come funzionano i Sudoku da stampare',
        paragraphs: [
          'I fogli di Sudoku da stampare sono fatti per essere chiari su carta: cifre grandi, linee dei riquadri marcate e molto spazio per le note a matita. Puoi scegliere quanti schemi mettere in ogni pagina, da uno grande a sei piccoli, e stampare le soluzioni a parte.',
          'Ogni livello ha un pacchetto settimanale di dodici schemi che cambia ogni settimana, e la pagina qui crea un foglio personalizzato di schemi casuali quando vuoi. Ogni schema ha esattamente una soluzione e non richiede di tirare a indovinare, come gli schemi che giochi a schermo.',
        ],
      },
      {
        heading: 'Consigli per la stampa',
        paragraphs: [
          'Usa la finestra di stampa del browser e scegli “Adatta alla pagina” oppure la scala al 100%. Disattiva intestazioni e piè di pagina per un foglio pulito. La stampa in bianco e nero funziona bene, perché l’impaginazione non dipende dal colore.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: 'Cercare “sodoku” è la stessa cosa che cercare Sudoku?',
      answer:
        'Sì. Molti scrivono “sodoku” quando intendono Sudoku, e trovano lo stesso gioco. È il rompicapo numerico 9×9 in cui ogni riga, colonna e riquadro contiene una volta sola le cifre da 1 a 9.',
    },
  },
};
