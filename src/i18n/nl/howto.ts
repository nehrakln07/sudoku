export const howTo = {
  title: 'Hoe Speel Je Sudoku – Regels en Voorbeelden | Sudoku Haven',
  description:
    'Leer in een paar minuten hoe je sudoku speelt. De regels, voorbeelden met plaatjes en een simpele methode voor je eerste zetten, met tips voor beginners.',
  h1: 'Hoe Speel Je Sudoku',
  lead: 'Sudoku heeft één regel en vraagt geen rekenwerk. Dit is alles wat je nodig hebt om te beginnen.',
  howToName: 'Hoe los je een sudoku op',
  steps: [
    {
      name: 'Bekijk het raster',
      text: 'Een sudokuraster heeft 81 vakjes, verdeeld over negen rijen, negen kolommen en negen blokken van 3×3. In sommige vakjes staat al een cijfer. Dat zijn de gegeven cijfers en die veranderen nooit.',
    },
    {
      name: 'Onthoud de ene regel',
      text: 'Elke rij, elke kolom en elk blok moet elk cijfer van 1 tot en met 9 precies één keer bevatten.',
    },
    {
      name: 'Zoek een vakje met maar één mogelijkheid',
      text: 'Kies een leeg vakje en kijk welke cijfers er al in de rij, kolom en het blok staan. Ontbreekt er van alle drie maar één cijfer, dan hoort dat cijfer in het vakje.',
    },
    {
      name: 'Zoek een cijfer met maar één plek',
      text: 'Kies een cijfer en een rij, kolom of blok. Is elk ander leeg vakje geblokkeerd door een kopie van dat cijfer, dan moet het in het ene vakje dat overblijft.',
    },
    {
      name: 'Gebruik notities als de makkelijke zetten op zijn',
      text: 'Schrijf de mogelijke cijfers van elk leeg vakje als notitie op. Met patronen in de notities kun je kandidaten schrappen totdat er één overblijft.',
    },
    {
      name: 'Controleer en maak af',
      text: 'Ga door tot elk vakje is ingevuld. Heb je het gevoel dat je moet gokken, dan heb je waarschijnlijk eerder een kandidaat gemist, dus controleer je notities nog eens.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'Het doel',
      paragraphs: [
        'Vul het hele raster zo in dat elke rij, kolom en elk blok van 3×3 de cijfers 1 tot en met 9 één keer bevat. De cijfers zijn alleen labels, dus er komt geen rekenwerk aan te pas. Het is een pure logicapuzzel, en elke puzzel op deze site heeft precies één antwoord.',
      ],
    },
  ],
  rulesHeading: 'De drie regels in beeld',
  rules: [
    {
      heading: 'Rijen',
      text: 'Elk van de negen rijen bevat 1 tot en met 9 één keer. De gemarkeerde rij bevat al 5, 3 en 7, dus geen van die cijfers kan nog eens in de lege vakjes ervan staan.',
      label: 'Sudokuraster met de bovenste rij gemarkeerd',
    },
    {
      heading: 'Kolommen',
      text: 'Hetzelfde geldt voor elke kolom. De gemarkeerde kolom bevat 5, 6, 8, 4 en 7, waardoor die cijfers in de andere vakjes van de kolom zijn uitgesloten.',
      label: 'Sudokuraster met de linkerkolom gemarkeerd',
    },
    {
      heading: 'Blokken',
      text: 'Elk blok van 3×3 moet ook elk cijfer één keer bevatten. In het gemarkeerde blok staan al 5, 3, 6, 9 en 8.',
      label: 'Sudokuraster met het blok linksboven gemarkeerd',
    },
  ],
  sectionsAfter: [
    {
      heading: 'Je eerste zet',
      paragraphs: [
        'Kijk naar het middelste vakje in het diagram hieronder. Zijn rij, kolom en blok bevatten samen al 1, 2, 3, 4, 6, 7, 8 en 9. Alleen de 5 ontbreekt, dus de 5 komt daar. Dit is een naakte single, de eerste techniek die elke speler leert.',
      ],
    },
  ],
  firstMove: {
    label: 'Sudokuraster met het middelste vakje gemarkeerd en de rij, kolom en het blok ervan gearceerd',
    caption: 'In het gemarkeerde vakje past alleen een 5.',
  },
  tipsSection: {
    heading: 'Tips voor beginners',
    paragraphs: [
      'Begin met het cijfer dat het vaakst op het bord staat, want dat blokkeert de meeste vakjes. Loop de cijfers een voor een langs en vul in wat de blokkades laten zien.',
      'Gok niet. Elke puzzel is met logica op te lossen, en de knop Hint noemt de techniek die het volgende vakje vindt zodra je er een wilt leren. Ben je klaar voor meer, dan behandelen de strategiegidsen tien technieken van makkelijk tot expert.',
    ],
  },
  faq: [
    {
      question: 'Moet ik goed zijn in rekenen om sudoku te spelen?',
      answer: 'Nee. De cijfers hadden ook letters of kleuren kunnen zijn. Sudoku draait om logica en schrappen, niet om rekenen.',
    },
    {
      question: 'Mag je gokken?',
      answer: 'Het is nooit nodig. Een goede puzzel heeft één oplossing die je alleen door na te denken bereikt, en een gok leidt later meestal tot een tegenstrijdigheid.',
    },
    {
      question: 'Wat zijn notities?',
      answer: 'Kleine aantekeningen in een vakje met de cijfers die daar nog kunnen staan. Zet ze aan met de knop Notities of de toets N.',
    },
    {
      question: 'Welk niveau kies ik als eerste?',
      answer: 'Begin met Makkelijk. Gaan singles vanzelf, ga dan door naar Gemiddeld, waar je paren en lijntrucs tegenkomt.',
    },
  ],
};
