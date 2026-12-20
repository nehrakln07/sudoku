/**
 * Pagine legali e di contatto, più le sezioni su pubblicità e consenso dell’informativa sulla privacy.
 * `{email}` e `{site}` vengono inseriti dalle viste a partire da src/config.ts.
 */
export const legal = {
  /** Sezioni aggiunte all’informativa sulla privacy dopo quelle sul dispositivo. */
  privacy: {
    sections: [
      {
        heading: 'Pubblicità (Google AdSense)',
        paragraphs: [
          'Per mantenere il sito gratuito mostriamo annunci forniti da Google AdSense. Fornitori terzi, tra cui Google, usano i cookie per mostrare annunci in base alle tue visite precedenti a questo sito e ad altri siti web.',
          'L’uso dei cookie pubblicitari da parte di Google, compreso il cookie DoubleClick DART, consente a Google e ai suoi partner di mostrarti annunci in base alla tua visita a questo sito e ad altri siti su internet. Anche altre reti pubblicitarie e fornitori terzi che erogano annunci tramite AdSense possono inserire cookie o leggere identificatori dal tuo browser. Non li controlliamo e valgono le loro informative sulla privacy.',
          'Puoi disattivare la pubblicità personalizzata nelle Impostazioni annunci di Google (adssettings.google.com) oppure su www.aboutads.info. Puoi leggere come Google usa i dati dei siti che utilizzano i suoi servizi su policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Pubblicità (Adsterra)',
        paragraphs: [
          'In alcune pagine mostriamo anche annunci di Adsterra, una rete pubblicitaria. Adsterra e i suoi partner possono impostare cookie o leggere identificatori dal tuo browser per erogare e misurare gli annunci. Non li controlliamo, e si applicano le loro informative sulla privacy (vedi adsterra.com/privacy-policy).',
          'Gli annunci di Adsterra vengono caricati solo per i visitatori fuori dall’Europa; in Europa solo se le impostazioni di consenso del browser lo permettono. La sezione Bambini non li carica mai. Alcune pagine contengono anche un link contrassegnato come «Link sponsorizzato»; apre la pagina di un inserzionista in una nuova scheda solo se ci clicchi.',
        ],
      },
      {
        heading: 'Statistiche (Google Tag Manager)',
        paragraphs: [
          'Usiamo Google Tag Manager per caricare i tag di misurazione. Registrano dati d’uso aggregati, come le pagine visualizzate, il tipo di dispositivo e la regione approssimativa. Questi dati sono trattati da Google secondo la propria informativa sulla privacy e li usiamo solo per migliorare il sito.',
        ],
      },
      {
        heading: 'Le tue scelte sul consenso',
        paragraphs: [
          'Se ti trovi nello Spazio economico europeo, nel Regno Unito o in Svizzera, un messaggio sul consenso ti chiede l’autorizzazione prima che vengano usati annunci personalizzati o cookie non essenziali. Puoi cambiare la tua scelta in qualsiasi momento dall’opzione per le impostazioni della privacy che accompagna quel messaggio, oppure cancellando i cookie di questo sito.',
        ],
      },
      {
        heading: 'Minori',
        paragraphs: [
          'La sezione Bambini del sito non mostra pubblicità e non carica tag di tracciamento. Non raccogliamo consapevolmente dati personali di minori di 13 anni.',
        ],
      },
      {
        heading: 'I tuoi diritti e come contattarci',
        paragraphs: [
          'A seconda del Paese in cui vivi, puoi avere il diritto di chiedere quali dati sono conservati su di te, di farli correggere o cancellare e di opporti al loro uso. Poiché noi non conserviamo dati personali, le richieste sui dati pubblicitari vanno inviate a Google tramite i link qui sopra. Per tutto il resto, scrivi a {email}.',
          'Se questa informativa cambia, la nuova versione viene pubblicata in questa pagina con una nuova data di “Ultimo aggiornamento”.',
        ],
      },
    ],
  },

  terms: {
    title: 'Termini e condizioni | Sudoku Toki',
    description: 'Le regole per usare Sudoku Toki: uso personale, proprietà intellettuale, pubblicità, assenza di garanzie e come contattarci.',
    h1: 'Termini e condizioni',
    updated: 'Ultimo aggiornamento: 1 dicembre 2026',
    sections: [
      {
        heading: 'Accettazione dei termini',
        paragraphs: ['Usando {site} accetti questi termini. Se non sei d’accordo, ti chiediamo di non usare il sito.'],
      },
      {
        heading: 'Uso del sito',
        paragraphs: [
          'Il sito è gratuito per uso personale e non commerciale. Ti chiediamo di non copiare in massa la raccolta di schemi, di non rivenderla, di non sovraccaricare i server e di non cercare di interferire con il funzionamento del sito. Il widget incorporabile può essere usato su altri siti come descritto nella pagina del widget.',
        ],
      },
      {
        heading: 'Proprietà intellettuale',
        paragraphs: [
          'I testi, le guide, i diagrammi, il codice e la raccolta di schemi di questo sito appartengono a {site}. Puoi collegarti a qualsiasi pagina e citare brevi passaggi con un link di rimando. Qualsiasi altro uso richiede il nostro permesso scritto.',
        ],
      },
      {
        heading: 'Pubblicità e terze parti',
        paragraphs: [
          'Il sito mostra pubblicità di Google AdSense e di Adsterra e può rimandare ad altri siti. Non controlliamo i contenuti di terze parti, e un link o un annuncio non è una raccomandazione. Consulta l’Informativa sulla privacy per sapere come funzionano annunci e cookie.',
        ],
      },
      {
        heading: 'Nessuna garanzia',
        paragraphs: [
          'Il sito è fornito “così com’è”. Cerchiamo di mantenerlo accurato e disponibile, ma non promettiamo che funzioni senza interruzioni o senza errori. Le tue partite e statistiche salvate sono nel tuo browser e possono andare perse se ne cancelli i dati.',
        ],
      },
      {
        heading: 'Limitazione di responsabilità',
        paragraphs: [
          'Nei limiti consentiti dalla legge, {site} non è responsabile di alcuna perdita o danno derivante dall’uso del sito o dall’impossibilità di usarlo.',
        ],
      },
      {
        heading: 'Modifiche e contatti',
        paragraphs: [
          'Possiamo aggiornare questi termini di tanto in tanto. La data qui sopra indica la versione più recente e, se continui a usare il sito, significa che la accetti. Puoi inviare domande su questi termini a {email}.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Esclusione di responsabilità | Sudoku Toki',
    description: 'Avvertenze importanti su Sudoku Toki: livelli di difficoltà, precisione di risolutore e suggerimenti, link esterni e pubblicità.',
    h1: 'Esclusione di responsabilità',
    updated: 'Ultimo aggiornamento: 1 dicembre 2026',
    sections: [
      {
        heading: 'Per divertirsi e imparare',
        paragraphs: ['{site} è pensato per divertirsi e imparare il Sudoku. Non costituisce una consulenza professionale di alcun tipo.'],
      },
      {
        heading: 'Livelli di difficoltà, suggerimenti e risolutore',
        paragraphs: [
          'Il livello di uno schema indica le tecniche che richiede, non quanto ti sembrerà difficile. Suggerimenti, spiegazioni e risultati del risolutore sono generati automaticamente. Li controlliamo con cura, ma non possiamo garantire che siano privi di errori.',
        ],
      },
      {
        heading: 'Link esterni',
        paragraphs: [
          'Alcune pagine rimandano ad altri siti. Non siamo responsabili dei loro contenuti né di come trattano i tuoi dati, e un link non significa che li consigliamo.',
        ],
      },
      {
        heading: 'Pubblicità',
        paragraphs: [
          'Gli annunci di questo sito sono forniti da Google, da Adsterra e dai rispettivi partner. La loro presenza non è una raccomandazione di alcun prodotto o servizio, e non siamo noi a scegliere quali annunci vedi.',
        ],
      },
      {
        heading: 'Domande',
        paragraphs: ['Se qualcosa qui non ti è chiaro, scrivi a {email}.'],
      },
    ],
  },

  contact: {
    title: 'Contatta Sudoku Toki | Domande e feedback',
    description: 'Mettiti in contatto con Sudoku Toki: scrivici via email per domande, correzioni, feedback sugli schemi o richieste sulla privacy.',
    h1: 'Contatti',
    lead: 'Domande, correzioni, idee e richieste sulla privacy sono sempre benvenute. {site} è gestito da un piccolo team indipendente e leggiamo ogni messaggio.',
    emailLabel: 'Email',
    sections: [
      {
        heading: 'Di cosa puoi scriverci',
        paragraphs: [
          'Raccontaci di uno schema che ti sembra sbagliato, di un suggerimento che non ha senso, di una traduzione da migliorare o di una funzione che vorresti. Per i problemi del sito, il nome del tuo browser e del tuo dispositivo ci aiuta a trovare la causa.',
        ],
      },
      {
        heading: 'Quando rispondiamo',
        paragraphs: ['Cerchiamo di rispondere entro tre giorni lavorativi.'],
      },
      {
        heading: 'Richieste su privacy e pubblicità',
        paragraphs: [
          'Non gestiamo account né profili personali. Per domande sui tuoi dati o sugli annunci che vedi, leggi prima l’Informativa sulla privacy, poi scrivici se ti serve ancora aiuto.',
        ],
      },
    ],
    issues: 'Preferisci segnalare un problema pubblicamente? Puoi {link} sulla pagina del nostro progetto.',
    issuesLink: 'aprire una segnalazione',
  },
};
