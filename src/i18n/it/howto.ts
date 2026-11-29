export const howTo = {
  title: 'Come si gioca a Sudoku – Regole ed esempi | Sudoku Haven',
  description:
    'Scopri come si gioca a Sudoku in pochi minuti. Le regole, esempi illustrati e un metodo semplice per trovare le prime mosse, con consigli per chi inizia.',
  h1: 'Come si gioca a Sudoku',
  lead: 'Il Sudoku ha una sola regola e nessun calcolo. Ecco tutto ciò che ti serve per iniziare a risolverlo.',
  howToName: 'Come risolvere un Sudoku',
  steps: [
    {
      name: 'Osserva la griglia',
      text: 'Una griglia di Sudoku ha 81 celle disposte in nove righe, nove colonne e nove riquadri 3×3. Alcune celle contengono già delle cifre: sono le cifre date e non cambiano mai.',
    },
    {
      name: 'Ricorda l’unica regola',
      text: 'Ogni riga, ogni colonna e ogni riquadro deve contenere ciascuna cifra da 1 a 9 una sola volta.',
    },
    {
      name: 'Trova una cella con una sola possibilità',
      text: 'Scegli una cella vuota e guarda le cifre già presenti nella sua riga, colonna e riquadro. Se ne manca una sola in tutte e tre, quella cifra va nella cella.',
    },
    {
      name: 'Trova una cifra con un solo posto',
      text: 'Scegli una cifra e una riga, colonna o riquadro. Se ogni altra cella vuota è bloccata da una copia di quella cifra, la cifra va nell’unica cella rimasta.',
    },
    {
      name: 'Usa le note a matita quando le mosse facili finiscono',
      text: 'Scrivi come note le cifre possibili in ogni cella vuota. Gli schemi nelle note ti permettono di eliminare candidati finché non ne resta uno solo.',
    },
    {
      name: 'Controlla e concludi',
      text: 'Vai avanti finché ogni cella è piena. Se senti il bisogno di tirare a indovinare, probabilmente hai trascurato un candidato prima: ricontrolla le note.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'L’obiettivo',
      paragraphs: [
        'Riempi tutta la griglia in modo che ogni riga, colonna e riquadro 3×3 contenga le cifre da 1 a 9 una volta sola. Le cifre sono solo etichette, quindi non serve alcun calcolo. È un puro rompicapo di logica, e ogni schema di questo sito ha una sola soluzione.',
      ],
    },
  ],
  rulesHeading: 'Le tre regole, illustrate',
  rules: [
    {
      heading: 'Righe',
      text: 'Ognuna delle nove righe contiene le cifre da 1 a 9 una volta. La riga evidenziata contiene già 5, 3 e 7, quindi nessuna di queste può comparire di nuovo nelle sue celle vuote.',
      label: 'Griglia di Sudoku con la riga in alto evidenziata',
    },
    {
      heading: 'Colonne',
      text: 'Lo stesso vale per ogni colonna. La colonna evidenziata contiene 5, 6, 8, 4 e 7, il che esclude quelle cifre dalle sue altre celle.',
      label: 'Griglia di Sudoku con la colonna a sinistra evidenziata',
    },
    {
      heading: 'Riquadri',
      text: 'Anche ogni riquadro 3×3 deve contenere ogni cifra una volta. Il riquadro evidenziato ha già 5, 3, 6, 9 e 8.',
      label: 'Griglia di Sudoku con il riquadro in alto a sinistra evidenziato',
    },
  ],
  sectionsAfter: [
    {
      heading: 'La tua prima mossa',
      paragraphs: [
        'Guarda la cella centrale nel diagramma qui sotto. La sua riga, la sua colonna e il suo riquadro contengono insieme 1, 2, 3, 4, 6, 7, 8 e 9. Manca solo il 5, quindi il 5 va lì. Questo è un singolo nudo, la prima tecnica che ogni giocatore impara.',
      ],
    },
  ],
  firstMove: {
    label: 'Griglia di Sudoku con la cella centrale evidenziata e la sua riga, colonna e riquadro ombreggiati',
    caption: 'Nella cella evidenziata entra solo un 5.',
  },
  tipsSection: {
    heading: 'Consigli per chi inizia',
    paragraphs: [
      'Parti dalla cifra che compare più spesso sulla griglia, perché blocca più celle. Passa in rassegna le cifre una a una e riempi ciò che i blocchi rivelano.',
      'Non tirare a indovinare. Ogni schema si risolve con la logica, e il pulsante Suggerimento indica la tecnica che trova la cella successiva ogni volta che vuoi impararne una. Quando sei pronto a fare di più, le guide alle strategie coprono dieci tecniche dal livello facile a quello esperto.',
    ],
  },
  faq: [
    {
      question: 'Devo essere bravo in matematica per giocare a Sudoku?',
      answer: 'No. Le cifre potrebbero essere lettere o colori. Il Sudoku riguarda la logica e l’eliminazione, non l’aritmetica.',
    },
    {
      question: 'Si può tirare a indovinare?',
      answer: 'Non è mai necessario. Uno schema ben fatto ha una soluzione raggiungibile con il solo ragionamento, e un tentativo a caso porta di solito a una contraddizione più avanti.',
    },
    {
      question: 'Cosa sono le note a matita?',
      answer: 'Piccoli appunti in una cella con le cifre che ci possono ancora andare. Attivale con il pulsante Note o con il tasto N.',
    },
    {
      question: 'Quale livello devo scegliere per primo?',
      answer: 'Parti da Facile. Quando i singoli ti vengono naturali, passa a Medio, dove incontrerai coppie e trucchi sulle linee.',
    },
  ],
};
