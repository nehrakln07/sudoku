export const pages = {
  home: {
    title: 'Sudoku online gratis – Senza registrazione | Sudoku Toki',
    description:
      'Sudoku online gratis, con un nuovo schema ogni volta. Note, suggerimenti, Sudoku del giorno e quattro livelli. Senza registrazione, anche offline.',
    h1: 'Giocare a Sudoku online gratis',
    lead: 'Gioca a Sudoku online gratis: uno schema di livello medio è pronto per te. Scegli una cella, inserisci una cifra e scopri fin dove ti porta la logica.',
    sections: [
      {
        heading: 'Un posto tranquillo per giocare a Sudoku',
        paragraphs: [
          'Sudoku Toki ti offre una griglia pulita, una partenza rapida e niente che ti distragga. Lo schema qui sopra è di livello medio, un buon punto d’incontro se conosci le regole ma vuoi ancora ragionare. Quando hai finito, premi Nuovo Sudoku per iniziarne un altro: a ogni livello ce ne sono migliaia.',
          'Ogni schema ha una sola soluzione e si risolve con la sola logica, quindi non devi mai tirare a indovinare. Se ti blocchi, il pulsante Suggerimento compila una cella corretta e ti dice quale tecnica la trova. Così diventa una piccola lezione, non uno spoiler.',
        ],
      },
      {
        heading: 'Pensato per smartphone e tastiera',
        paragraphs: [
          'Tocca una cella e usa il tastierino numerico, che mostra quante cifre di ogni tipo mancano ancora. Dal computer puoi muoverti con le frecce, inserire i numeri con la tastiera e attivare le note a matita con il tasto N. La partita si salva da sola: puoi chiudere la scheda e riprendere più tardi, anche offline.',
        ],
      },
      {
        heading: 'Trova il tuo livello',
        paragraphs: [
          'Sei alle prime armi? Parti dal livello Facile e leggi la guida su come si gioca a Sudoku. Cerchi una sfida? Gli schemi Difficile ed Esperto richiedono schemi come X-wing e XY-wing, spiegati nelle guide alle strategie. Preferisci una sfida condivisa? Il Sudoku del giorno è uguale per tutti.',
        ],
      },
    ],
    faq: [
      {
        question: 'Sudoku Toki è davvero gratis?',
        answer: 'Sì. Non ci sono account, abbonamenti né limiti al numero di schemi che puoi giocare.',
      },
      {
        question: 'Posso giocare senza connessione a internet?',
        answer:
          'Sì. Dopo aver caricato il sito puoi installarlo come un’app e continuare a giocare gli schemi che hai già scaricato.',
      },
      {
        question: 'Gli schemi si risolvono sempre con la logica?',
        answer:
          'Sì. Ogni schema ha un’unica soluzione e il suo livello dipende dalle tecniche necessarie, non da quanti numeri sono già scritti.',
      },
      {
        question: 'Dove vengono salvati i miei progressi?',
        answer: 'Solo nel tuo browser, sul tuo dispositivo. Non viene inviato nulla a un server.',
      },
    ],
  },
  levels: {
    easy: {
      title: 'Sudoku facile – Gratis, per principianti | Sudoku Toki',
      description:
        'Sudoku facile online e gratis: schemi per principianti che richiedono solo i singoli di base, con note, suggerimenti e salvataggio automatico.',
      h1: 'Sudoku facile',
      lead: 'Sudoku facile: schemi tranquilli che richiedono solo le due tecniche di base, singoli nudi e nascosti. Il punto di partenza ideale.',
      sections: [
        {
          heading: 'Cosa rende facile un Sudoku?',
          paragraphs: [
            'Un Sudoku facile si completa usando soltanto singoli nudi e singoli nascosti. Un singolo nudo è una cella in cui entra una sola cifra. Un singolo nascosto è una cifra che in una riga, colonna o riquadro ha un solo posto possibile. Se riconosci questi due schemi, puoi risolvere tutti i Sudoku di questa pagina.',
            'Valutiamo gli schemi in base alle tecniche che richiedono, non al numero di cifre già scritte. Quelli facili partono comunque con molte cifre date, così c’è sempre una prossima mossa ad aspettarti.',
          ],
        },
        {
          heading: 'Consigli per chi inizia',
          paragraphs: [
            'Guarda una cifra alla volta. Cerca dove si trova già un 5 ed escludi il resto della sua riga, colonna e riquadro: gli spazi rimasti indicano spesso una cella precisa. Se vuoi vedere il ragionamento passo dopo passo, premi Suggerimento e leggi il nome della tecnica.',
          ],
        },
      ],
      faq: [
        {
          question: 'I Sudoku facili richiedono mai di tirare a indovinare?',
          answer: 'Mai. Ogni Sudoku facile si completa con singoli nudi e nascosti.',
        },
        {
          question: 'Devo usare le note nei Sudoku facili?',
          answer: 'Non è obbligatorio, ma le note rendono più semplice vedere i singoli nascosti. Attivale con il pulsante Note o con il tasto N.',
        },
        {
          question: 'Quanto ci vuole a risolvere un Sudoku facile?',
          answer: 'La maggior parte dei giocatori impiega da cinque a quindici minuti. Il cronometro e il tuo record restano salvati sul dispositivo.',
        },
      ],
    },
    medium: {
      title: 'Sudoku medio – Schemi online gratis | Sudoku Toki',
      description:
        'Sudoku medio online e gratis: schemi con coppie nude, coppie puntanti e riduzione riquadro-linea, con note, suggerimenti e progressi salvati.',
      h1: 'Sudoku medio',
      lead: 'Sudoku medio: un passo oltre le basi. I singoli non bastano più, quindi le note a matita iniziano a ripagare.',
      sections: [
        {
          heading: 'Cosa aspettarsi',
          paragraphs: [
            'Negli schemi medi arriva un punto in cui i singoli finiscono. Per andare avanti serve una di tre tecniche: coppie nude, coppie puntanti o riduzione riquadro-linea. Ognuna elimina candidati dalle tue note finché non compare di nuovo un singolo.',
            'È il livello in cui le note a matita smettono di essere facoltative. Scrivi i candidati di una regione, cerca due celle con le stesse due cifre e la griglia comincia ad aprirsi.',
          ],
        },
        {
          heading: 'Un buon modo per migliorare',
          paragraphs: [
            'Se un Sudoku medio si blocca, controlla ogni riquadro in cerca di una cifra confinata in una sola riga o colonna. È una coppia puntante, e toglie quella cifra dal resto della linea. Le guide alle strategie mostrano ogni schema con un diagramma.',
            'Non avere fretta di inserire una cifra solo perché sembra probabile. A questo livello un tentativo veloce è di solito l’inizio di un errore, mentre un’eliminazione lenta e attenta è quasi sempre giusta.',
          ],
        },
      ],
      faq: [
        {
          question: 'Quali tecniche usano i Sudoku medi?',
          answer: 'Coppie nude, coppie puntanti e riduzione riquadro-linea, oltre ai singoli di base.',
        },
        {
          question: 'Perché questo schema mi è sembrato più difficile del precedente?',
          answer: 'La difficoltà dipende da quale tecnica serve e da quanto è lungo il ragionamento, quindi c’è una certa variabilità naturale.',
        },
        {
          question: 'Posso avere un suggerimento senza rovinare lo schema?',
          answer: 'Il pulsante Suggerimento compila una cella e indica la tecnica, così la prossima volta riconosci lo schema.',
        },
      ],
    },
    hard: {
      title: 'Sudoku difficile – Schemi impegnativi gratis | Sudoku Toki',
      description:
        'Sudoku difficile online e gratis: schemi con coppie nascoste, triplette nude e X-wing. Note, annulla, suggerimenti e salvataggio automatico.',
      h1: 'Sudoku difficile',
      lead: 'Sudoku difficile: schemi seri per chi conosce già le basi. Aspettati coppie nascoste, triplette e X-wing.',
      sections: [
        {
          heading: 'Le tecniche che ti serviranno',
          paragraphs: [
            'Gli schemi difficili richiedono almeno uno di tre schemi avanzati: coppie nascoste, triplette nude o X-wing. Non si tratta di tirare a indovinare, ma di leggere i candidati con più attenzione di quanto la griglia ti inviti a fare.',
            'L’X-wing è quello che sorprende di più. Quando una cifra può stare solo in due colonne in ciascuna di due righe, deve occupare gli angoli di un rettangolo, e ogni altra cella di quelle colonne può rinunciarvi.',
          ],
        },
        {
          heading: 'Restare ordinati',
          paragraphs: [
            'Lavora con le note complete e aggiornale dopo ogni inserimento. Annulla è lì se uno schema si rivela una svista. Quando sei davvero bloccato, un suggerimento ti costa solo un po’ d’orgoglio e ti mostra quale tecnica applicare.',
            'Gli schemi difficili premiano spesso la pazienza più della velocità. Allontanati un minuto, poi torna e guarda una cifra diversa da quella su cui eri fissato. Occhi riposati trovano un X-wing molto più in fretta di occhi stanchi.',
          ],
        },
      ],
      faq: [
        {
          question: 'Un Sudoku difficile è corretto?',
          answer: 'Sì. Ognuno ha un’unica soluzione raggiungibile con la logica. Non devi mai tirare a indovinare.',
        },
        {
          question: 'Qual è la differenza tra difficile ed esperto?',
          answer: 'Il livello difficile si ferma all’X-wing. Quello esperto richiede Swordfish, XY-wing o qualcosa di ancora più profondo.',
        },
        {
          question: 'Dove posso imparare l’X-wing?',
          answer: 'La sezione strategie ha una guida con diagramma per ogni tecnica usata sul sito, X-wing compreso.',
        },
      ],
    },
    expert: {
      title: 'Sudoku esperto – Gli schemi più duri gratis | Sudoku Toki',
      description:
        'Sudoku esperto online e gratis: gli schemi più duri, costruiti su Swordfish, XY-wing e logica avanzata. Suggerimenti, note e progressi salvati.',
      h1: 'Sudoku esperto',
      lead: 'Sudoku esperto: gli schemi più duri del sito. Swordfish, XY-wing e una logica che va ancora oltre.',
      sections: [
        {
          heading: 'Fatti per solutori pazienti',
          paragraphs: [
            'Gli schemi esperti possono richiedere Swordfish, XY-wing o catene di ragionamento che vanno oltre le tecniche delle nostre guide. Molti hanno solo poche cifre in più del minimo, e una nota sbagliata può portarti fuori strada a lungo.',
            'Mettiti in conto mezz’ora o più. È normale, e il cronometro si ferma ogni volta che ti serve una pausa.',
          ],
        },
        {
          heading: 'Quando arrivi a un muro',
          paragraphs: [
            'Ricontrolla le note sulla griglia prima di cercare qualcosa di esotico, perché la maggior parte degli stalli nasce da un’eliminazione mancata. Se sei ancora bloccato, premi Suggerimento. Nelle posizioni più dure potrebbe comparire Logica avanzata: significa che nessuna tecnica della nostra lista trova la cella successiva.',
            'Finire un Sudoku esperto senza nemmeno un suggerimento è un bel traguardo, quindi non scoraggiarti se ne usi uno o due. Ogni suggerimento ti mostra uno schema da cercare la prossima volta.',
          ],
        },
      ],
      faq: [
        {
          question: 'Gli schemi esperti hanno garantita una sola soluzione?',
          answer: 'Sì. Prima della pubblicazione verifichiamo che ogni schema abbia esattamente una soluzione.',
        },
        {
          question: 'Cosa significa Logica avanzata in un suggerimento?',
          answer: 'Nessuna delle dieci tecniche delle nostre guide trova la mossa successiva, quindi il suggerimento si limita a rivelare una cella corretta.',
        },
        {
          question: 'Posso mettere in pausa una partita da esperto?',
          answer: 'Sì. La pausa ferma il tempo e nasconde la griglia, e se esci la partita resta salvata.',
        },
      ],
    },
  },
  daily: {
    title: 'Sudoku del giorno – Lo schema di oggi | Sudoku Toki',
    description:
      'Il Sudoku del giorno gratis, lo stesso schema per tutti i giocatori. Mantieni la tua serie e sfoglia l’archivio dei Sudoku del giorno passati.',
    h1: 'Sudoku del giorno',
    lead: 'Il Sudoku del giorno è uno schema al giorno, uguale per tutti. Risolvilo entro la giornata per allungare la tua serie.',
    sections: [
      {
        heading: 'Come funziona il Sudoku del giorno',
        paragraphs: [
          'Un nuovo schema compare a mezzanotte UTC. In tutto il mondo ricevono lo stesso, e la difficoltà segue il giorno della settimana: tranquilla il lunedì e il martedì, più impegnativa verso il fine settimana, con il sabato riservato a uno schema esperto.',
          'Risolvilo prima che finisca la giornata UTC e la tua serie giornaliera cresce di uno. Se salti un giorno la serie riparte, ma la serie più lunga resta sempre registrata nelle tue statistiche.',
        ],
      },
      {
        heading: 'Recupera i giorni persi',
        paragraphs: [
          'Tutti gli schemi degli ultimi novanta giorni sono nell’archivio sotto la griglia. Gli schemi d’archivio non cambiano mai, quindi puoi confrontare i tempi con gli amici e vedere chi ha risolto la stessa griglia più in fretta. Non contano per la serie.',
          'Quando vinci puoi copiare il risultato con il pulsante Condividi e mandare il tuo tempo agli amici senza alcun account. Nulla della tua partita viene caricato da nessuna parte.',
        ],
      },
    ],
    faq: [
      {
        question: 'Quando cambia il Sudoku del giorno?',
        answer: 'Alle 00:00 UTC di ogni giorno, nello stesso istante per tutti i giocatori.',
      },
      {
        question: 'L’archivio influisce sulla mia serie?',
        answer: 'No. Solo lo schema del giorno UTC corrente allunga la serie.',
      },
      {
        question: 'Perché la mia serie è sparita?',
        answer: 'La serie si azzera quando passa un giorno intero senza vittorie. La serie più lunga resta comunque salvata sul tuo dispositivo.',
      },
    ],
  },
  archive: {
    title: 'Sudoku del {date} | Sudoku Toki',
    description: 'Gioca il Sudoku del giorno di livello {difficulty}, {date}. Gratis, con note, suggerimenti e progressi salvati.',
    h1: 'Sudoku del giorno, {date}',
    lead: 'Lo schema di livello {difficulty} di {weekday}. Gli schemi d’archivio non cambiano mai.',
    previous: '← Giorno precedente',
    next: 'Giorno successivo →',
    backToToday: 'Torna al Sudoku di oggi',
    nearbyHeading: 'Giorni vicini',
    levelTechniques: {
      easy: 'si risolve con i soli singoli nudi e nascosti',
      medium: 'richiede coppie nude, coppie puntanti o riduzione riquadro-linea',
      hard: 'richiede coppie nascoste, triplette nude o un X-wing',
      expert: 'richiede uno Swordfish, un XY-wing o una logica ancora più profonda',
    },
    levelTips: {
      easy: 'Guarda una cifra alla volta ed escludi la sua riga, colonna e riquadro. Le celle rimaste sono le tue prossime mosse.',
      medium: 'Scrivi le note a matita di un intero riquadro, poi cerca due celle con gli stessi due candidati.',
      hard: 'Tieni le note complete e aggiornale dopo ogni inserimento. Schemi come l’X-wing si vedono solo con candidati puliti.',
      expert: 'Ricontrolla le note sulla griglia prima di cercare qualcosa di esotico: la maggior parte degli stalli nasce da un’eliminazione mancata.',
    },
    sections: [
      {
        heading: 'Informazioni su questo schema',
        paragraphs: [
          'Questo è il Sudoku del giorno di livello {difficulty} per {weekday}, {date}. Tutti i giocatori hanno visto la stessa griglia quel giorno, e non cambia mai: l’archivio è un buon posto per confrontare il tuo tempo con quello degli amici.',
          'Parte con {clues} cifre date e ha esattamente una soluzione. La difficoltà dipende dalle tecniche richieste, non dal numero di cifre iniziali: questo schema {technique}.',
        ],
      },
      {
        heading: 'Come funziona l’archivio del giorno',
        paragraphs: [
          'Qui restano gli ultimi {days} Sudoku del giorno. Completarne uno viene registrato nelle statistiche del suo livello, ma non allunga la serie giornaliera: quello lo fa solo lo schema del giorno UTC corrente.',
          'Usa i link precedente e successivo per scorrere i giorni, oppure torna al Sudoku di oggi per mantenere viva la serie.',
        ],
      },
      {
        heading: 'Un consiglio per questo livello',
        paragraphs: ['{tip} Se sei bloccato, il pulsante Suggerimento compila una cella corretta e indica la tecnica che la trova.'],
      },
    ],
    faq: [
      {
        question: 'È lo stesso schema che hanno avuto tutti il {date}?',
        answer: 'Sì. I Sudoku del giorno sono scelti solo in base alla data, quindi ogni giocatore ha ricevuto esattamente questa griglia.',
      },
      {
        question: 'Completarlo conta per la mia serie?',
        answer: 'No. Solo lo schema del giorno UTC corrente allunga la serie, ma il tuo tempo conta comunque nelle statistiche.',
      },
      {
        question: 'Quanto è difficile questo schema?',
        answer: 'Ha livello {difficulty}: significa che {technique}.',
      },
    ],
  },
  solver: {
    title: 'Risolutore Sudoku – Passo dopo passo | Sudoku Toki',
    description:
      'Inserisci qualsiasi Sudoku e ottieni la soluzione con la spiegazione passo dopo passo di ogni tecnica usata. Gratis, immediato e privato.',
    h1: 'Risolutore di Sudoku',
    lead: 'Risolutore Sudoku: inserisci uno schema qualsiasi e scopri come si risolve, una tecnica alla volta.',
    intro: [
      'Inserisci le cifre che conosci, poi premi Risolvi. Il risolutore prima dimostra che il tuo schema ha una sola soluzione, poi la percorre come farebbe una persona, indicando ogni tecnica che usa.',
      'Se lo schema richiede una logica oltre le nostre dieci tecniche, le celle rimaste vengono completate con una ricerca e indicate chiaramente come tali.',
    ],
    labels: {
      gridLabel: 'Griglia di inserimento',
      cellLabel: 'Riga {row}, colonna {col}',
      solve: 'Risolvi',
      clear: 'Svuota',
      example: 'Carica un esempio',
      importLabel: 'Incolla uno schema di 81 caratteri',
      importButton: 'Importa',
      importError: 'Incolla esattamente 81 caratteri, usando 1–9 per le cifre e 0 o un punto per le celle vuote.',
      invalid: 'Alcune cifre violano le regole: la stessa cifra compare due volte in una riga, colonna o riquadro.',
      noSolution: 'Questo schema non ha soluzione. Controlla le cifre inserite.',
      multiple: 'Questo schema ha più di una soluzione. Qui sotto ne vedi una.',
      solved: 'Risolto. Ecco la soluzione e i passaggi.',
      solutionHeading: 'Soluzione',
      stepsHeading: 'Passaggi',
      searchStep: '{count, plural, one {La cella rimasta è stata compilata} other {Le # celle rimaste sono state compilate}} con una ricerca, perché nessuna tecnica in elenco si applica.',
      stepPlace: '{technique}: riga {row}, colonna {col} = {digit}.',
      stepEliminate: '{technique}: elimina {digits} da {cells}.',
      stepCount: '{count, plural, one {# passaggio} other {# passaggi}}',
      showAll: 'Mostra tutti i passaggi',
      showFewer: 'Mostra meno passaggi',
      given: 'Dato',
      found: 'Risolto',
      cellsList: 'R{row}C{col}',
    },
  },
  printable: {
    title: 'Sudoku da stampare – Schemi gratis in PDF | Sudoku Toki',
    description:
      'Stampa Sudoku gratis di ogni difficoltà. Scegli il livello e quanti schemi per pagina, con le soluzioni su una pagina separata.',
    h1: 'Sudoku da stampare',
    lead: 'Sudoku da stampare in quattro livelli: scegli un livello, decidi quanti schemi vuoi e stampa un foglio pulito.',
    intro: [
      'Ogni foglio è impaginato per carta A4 e US Letter, con griglie grandi e ad alto contrasto. Attiva l’opzione soluzioni per stampare una pagina di risposte dopo gli schemi.',
    ],
    labels: {
      difficulty: 'Difficoltà',
      count: 'Numero di schemi',
      solutions: 'Includi la pagina delle soluzioni',
      generate: 'Crea foglio',
      print: 'Stampa',
      loading: 'Caricamento degli schemi…',
      error: 'Impossibile caricare gli schemi. Controlla la connessione e riprova.',
      puzzleTitle: 'Sudoku {number}',
      solutionsTitle: 'Soluzioni',
      sheetHeading: '{site} · {difficulty}',
      gridLabel: 'Sudoku {number}',
    },
  },
  about: {
    title: 'Chi siamo | Sudoku Toki',
    description: 'Perché esiste Sudoku Toki, come vengono creati e valutati gli schemi e cosa facciamo (e non facciamo) con i tuoi dati.',
    h1: 'Chi siamo',
    sections: [
      {
        heading: 'Cos’è questo sito',
        paragraphs: [
          'Sudoku Toki è un sito di Sudoku veloce e gratuito. Non ha account, pop-up né attese per caricare uno schema. Tutto gira nel tuo browser e le pagine sono semplici file statici.',
        ],
      },
      {
        heading: 'Come vengono creati gli schemi',
        paragraphs: [
          'Ogni schema è stato generato in anticipo da un programma che toglie le cifre da una griglia completa una alla volta e conserva una rimozione solo se lo schema ha ancora una sola soluzione. Poi un secondo programma valuta lo schema risolvendolo come farebbe una persona e registra la tecnica più difficile che gli è servita.',
          'Per questo la difficoltà di uno schema ti dice cosa dovrai saper fare, non solo da quanti numeri parti. La raccolta contiene duemila schemi per ciascuno dei quattro livelli.',
        ],
      },
      {
        heading: 'Lingue e accessibilità',
        paragraphs: [
          'Il sito è disponibile in italiano, inglese, giapponese, tedesco e francese, ognuno scritto per chi lo legge e non tradotto parola per parola. La griglia si può usare interamente da tastiera e ogni cella comunica a chi usa uno screen reader la propria riga, colonna e valore.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Informativa sulla privacy | Sudoku Toki',
    description: 'Come Sudoku Toki tratta i dati: cosa resta sul tuo dispositivo, come funzionano gli annunci Google AdSense e i cookie, e quali scelte hai.',
    h1: 'Informativa sulla privacy',
    updated: 'Ultimo aggiornamento: 1 dicembre 2026',
    sections: [
      {
        heading: 'In breve',
        paragraphs: [
          'Sudoku Toki non ha account e non ti chiede mai informazioni personali, e le tue partite restano nel tuo browser. Per mantenere il sito gratuito mostriamo annunci di Google AdSense e usiamo Google Tag Manager per misurare l’uso in forma anonima. Questi servizi di Google possono usare cookie e tecnologie simili, come spiegato più sotto.',
        ],
      },
      {
        heading: 'Cosa viene salvato sul tuo dispositivo',
        paragraphs: [
          'Per salvare partita e statistiche, il sito usa la memoria locale del tuo browser. Comprende lo schema in corso, le note, il cronometro, i tempi migliori, le vittorie, la serie giornaliera e la scelta del tema. Questi dati non lasciano mai il tuo dispositivo e puoi cancellarli in qualsiasi momento eliminando i dati del sito dal browser.',
          'Se il browser blocca la memoria locale, il gioco funziona comunque, ma i progressi si perdono quando chiudi la pagina.',
        ],
      },
      {
        heading: 'Uso offline',
        paragraphs: [
          'Il sito può essere installato come app. Per questo il browser conserva nella cache una copia delle pagine e dei file degli schemi che hai aperto, così funzionano anche senza connessione.',
        ],
      },
      {
        heading: 'Hosting',
        paragraphs: [
          'Il sito è ospitato su Vercel. Come qualsiasi host web, Vercel elabora dati tecnici delle richieste, come gli indirizzi IP, per fornire e proteggere il sito. Questo è regolato dall’informativa sulla privacy di Vercel, e noi non usiamo quelle informazioni.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Pagina non trovata | Sudoku Toki',
    description: 'La pagina che cercavi non esiste.',
    h1: 'Pagina non trovata',
    text: 'Non abbiamo trovato quella pagina. Potrebbe essere stata spostata, oppure l’indirizzo contiene un errore di battitura.',
    link: 'Gioca a Sudoku',
  },
  strategyIndex: {
    title: 'Strategie per il Sudoku – Tecniche spiegate | Sudoku Toki',
    description:
      'Impara tutte le tecniche del Sudoku, dal singolo nudo allo Swordfish. Guide passo dopo passo con diagrammi, dal livello facile a quello esperto.',
    h1: 'Strategie per il Sudoku',
    lead: 'Dieci tecniche, dalla prima che ogni giocatore impara agli schemi su cui contano gli esperti. Ogni guida ha un diagramma e un esempio svolto.',
    levelHeadings: {
      easy: 'Tecniche facili',
      medium: 'Tecniche medie',
      hard: 'Tecniche difficili',
      expert: 'Tecniche da esperti',
    },
  },
};
