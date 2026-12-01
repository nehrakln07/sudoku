/**
 * Uitgebreide gidsteksten: de strategiehub, de tien techniekgidsen, de pagina’s over de regels en de
 * oplosser, de woordenlijst, de uitleg van de moeilijkheidsniveaus en de extra tekst voor Over ons en andere pagina’s.
 *
 * Getallen staan hier nooit in de tekst. Alles wat wordt geteld (hoeveel puzzels een techniek nodig hebben,
 * hoeveel gegeven cijfers een niveau heeft, de uitgewerkte voorbeeldborden) wordt berekend uit de puzzelbibliotheek
 * en bij het bouwen van de site in de {plaatsaanduidingen} ingevuld.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Laatst bijgewerkt: {date}',
    nav: { glossary: 'Woordenlijst', levels: 'Moeilijkheidsniveaus' },
    whenToUse: 'Wanneer gebruik je deze techniek?',
    howToSpot: 'Zo herken je de techniek',
    whyItWorks: 'Waarom het werkt',
    tips: 'Tips om de techniek sneller te vinden',
    mistakes: 'Veelgemaakte fouten',
    faq: 'Veelgestelde vragen',
    keepLearning: 'Blijf leren',
    compareHeading: '{technique} vergeleken met {other}',
    dataHeading: 'Hoe vaak onze puzzels de techniek nodig hebben',
    exampleHeading: 'Uitgewerkt voorbeeld op een echt bord',
    practiceLink: 'Oefeningen: {technique}',
    lessonLink: 'Naar de les: {technique}',
    hubLink: 'Alle sudokustrategieën',
    solverLink: 'Open de oplosser met uitleg per stap',
    glossaryLink: 'Sudoku-woordenlijst',
    levelsLink: 'Zo werken de moeilijkheidsniveaus',
    relatedHeading: 'Twee verwante technieken',
    stepName: 'Stap {n}',
    table: {
      feature: 'Kenmerk',
      cells: 'Betrokken vakjes',
      level: 'Moeilijkheidsniveau',
      share: 'Onze puzzels die de techniek gebruiken',
      effect: 'Wat de techniek doet',
    },
    example: {
      intro:
        'Dit is een echte stand uit puzzel {puzzle} van onze bibliotheek. Van de 81 vakjes zijn er {filled} ingevuld en {empty} nog leeg.',
      diagramLabel: 'Sudokubord uit puzzel {puzzle} met het patroon van deze techniek',
      caption: 'De gemarkeerde vakjes vormen het patroon. Doorgestreepte kandidaten zijn de kandidaten die de techniek schrapt.',
      cellsLead: 'Kandidaten in de vakjes waar het om draait:',
      cellCandidates: '{cell}: {digits}',
      resultPlace: 'Resultaat: {cell} is {digit}.',
      resultEliminate: 'Resultaat: deze kandidaten worden geschrapt: {list}.',
      eliminated: '{cell} (verliest {digits})',
    },
    data: {
      summary: 'Van de {total} puzzels in onze bibliotheek gebruiken er {used} ({percent}) de techniek {technique} minstens één keer op weg naar de oplossing.',
      hardest: 'Bij {count} daarvan is het de zwaarste techniek die de puzzel nodig heeft.',
      levelColumn: 'Niveau',
      puzzlesColumn: 'Puzzels',
      useColumn: 'Gebruiken de techniek',
      shareColumn: 'Aandeel',
      hardestColumn: 'Als zwaarste nodig',
      note: 'Een techniek telt mee als onze oplosser, die altijd eerst de eenvoudigste beschikbare stap neemt, hem minstens één keer toepast. Een patroon dat op het bord staat maar niet nodig is, telt niet mee. Deze getallen worden bij elke bouw van de site opnieuw berekend uit de puzzelbestanden.',
    },
    techniqueFooter: {
      practiceIntro: 'Probeer het zelf op echte standen:',
      relatedIntro: 'Technieken die er goed bij passen:',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Sudoku Strategieën: 10 Technieken en Tricks Uitgelegd',
    description:
      'Sudoku strategieën van naakte singles tot Swordfish, gerangschikt op moeilijkheid. Elke techniek heeft een uitgewerkt voorbeeld en echte cijfers.',
    h1: 'Sudoku strategieën: de complete gids',
    definition:
      'Sudokustrategie is de verzameling logische technieken waarmee je elk vakje kunt invullen zonder te gokken. Begin met singles, die direct een cijfer plaatsen, ga dan door met eliminatietrucs zoals paren en wijzende paren, en tot slot met patronen als de X-wing, XY-wing en Swordfish. Deze gids rangschikt alle tien technieken op moeilijkheid.',
    whenHeading: 'Welke techniek pak je erbij',
    when: [
      'Een vakje of eenheid is bijna vol: zoek naar naakte singles en verborgen singles.',
      'Je zit vast en hebt notities ingevuld: zoek naar naakte paren, wijzende paren en blok-lijnreductie.',
      'De notities staan erin en het bord zit vol vakjes met twee kandidaten: zoek naar verborgen paren, naakte drietallen en de XY-wing.',
      'Eén cijfer komt steeds in dezelfde rijen of kolommen terug: zoek naar een X-wing en daarna naar een Swordfish.',
    ],
    orderHeading: 'In welke volgorde je werkt',
    order: [
      'Zoek naar naakte en verborgen singles totdat er geen meer zijn.',
      'Zet notities aan, of vul alle kandidaten met de hand in.',
      'Zoek naar wijzende paren en blok-lijnreductie, die steeds maar één cijfer tegelijk nodig hebben.',
      'Zoek naar naakte paren, daarna naar verborgen paren en naakte drietallen.',
      'Zoek pas dan naar X-wings, XY-wings en Swordfish.',
      'Ga na elke eliminatie terug naar stap 1: er kan een single zijn verschenen.',
    ],
    tableHeading: 'Alle tien technieken naast elkaar',
    tableName: 'Techniek',
    tableLevel: 'Niveau',
    tableCells: 'Betrokken vakjes',
    tableShare: 'Onze puzzels die de techniek gebruiken',
    levelIntro: 'Technieken op dit niveau:',
    mistakesHeading: 'Veelgemaakte strategiefouten',
    mistakes: [
      'Gokken in plaats van schrappen. Elke puzzel hier is met alleen logica op te lossen, dus gokken is nooit nodig.',
      'Naar geavanceerde patronen springen voordat de makkelijke ronde klaar is. Een vergeten single kost meer tijd dan welke wing ook.',
      'Notities laten verouderen. Een verouderde kandidaat laat patronen verschijnen die er niet zijn en verbergt patronen die er wel zijn.',
      'De naam van een techniek voor zijn regel aanzien. Controleer of de cijfers en vakjes echt kloppen voordat je iets schrapt.',
    ],
    faqHeading: 'Veelgestelde vragen',
    faq: [
      {
        question: 'Wat is de beste strategie om sudoku op te lossen?',
        answer:
          'Zoek eerst naar singles, voeg notities toe als die op zijn, en zoek dan naar eliminaties: wijzende paren en blok-lijnreductie, dan paren en drietallen, dan wings en fish-patronen. Zoek na elke eliminatie opnieuw naar singles.',
      },
      {
        question: 'Bestaan er sudokutrucs die altijd werken?',
        answer:
          'Geen enkele truc lost elke puzzel op, maar de volgorde doet ertoe. Een snelle ronde per cijfer vindt verborgen singles, en de technieken op deze pagina dekken alles wat onze puzzels nodig hebben, dus gokken is nergens voor nodig.',
      },
      {
        question: 'Welke techniek leer ik na singles?',
        answer:
          'Leer als volgende het wijzende paar. Het heeft maar één cijfer tegelijk nodig, ontsluit veel gemiddelde puzzels en bereidt je voor op blok-lijnreductie en het naakte paar.',
      },
      {
        question: 'Heb ik alle tien technieken nodig om een puzzel op te lossen?',
        answer:
          'Niet voor makkelijke en gemiddelde puzzels. Makkelijke puzzels vragen alleen de twee singles, gemiddelde voegen paren en lijntrucs toe. Moeilijke en expertpuzzels hebben de rest nodig, en de tabel op deze pagina laat zien hoeveel puzzels elke techniek gebruiken.',
      },
    ],
    practiceLink: 'Oefen de technieken',
    learnLink: 'Volg de stapsgewijze lessen',
  },

  rules: {
    title: 'Sudoku Regels: Zo Speel Je Sudoku voor Beginners',
    description:
      'De regels van sudoku in één minuut: hoe je speelt, hoe je je eerste zet vindt en een uitgewerkt voorbeeld op een echt bord met vakjesnamen.',
    h1: 'Hoe speel je sudoku: de regels',
    definition:
      'Sudoku speel je op een raster van 9×9 vakjes, verdeeld in negen blokken van 3×3. De regels zijn eenvoudig: vul elk leeg vakje met een cijfer van 1 tot en met 9, zodat elke rij, elke kolom en elk blok elk cijfer precies één keer bevat. Er is geen rekenwerk nodig, en elke puzzel hier heeft één oplossing.',
    glanceHeading: 'De regels in het kort',
    glance: [
      'Elke rij bevat de cijfers 1 tot en met 9 precies één keer.',
      'Elke kolom bevat de cijfers 1 tot en met 9 precies één keer.',
      'Elk blok van 3×3 bevat de cijfers 1 tot en met 9 precies één keer.',
    ],
    stepsHeading: 'Zo vind je je eerste zet',
    exampleHeading: 'Je eerste zet, op een echt bord',
    levelsHeading: 'Wat elk moeilijkheidsniveau van je vraagt',
    levelsIntro: 'De regels veranderen nooit tussen niveaus. Wat verandert is de techniek die je nodig hebt en hoeveel de puzzel je om mee te beginnen geeft.',
    levelsTable: { level: 'Niveau', techniques: 'Zwaarste techniek die nodig is', givens: 'Cijfers die bij de start gegeven zijn' },
    givensRange: '{min} tot {max}',
    mistakesHeading: 'Veelgemaakte beginnersfouten',
    mistakes: [
      'Gokken. Weet je het niet zeker, zoek dan een vakje of eenheid waar maar één ding mogelijk is, of gebruik de knop Hint.',
      'Een cijfer in een blok herhalen. Spelers controleren rijen en kolommen en vergeten het blok.',
      'Sudoku als rekenen behandelen. De cijfers zijn gewoon symbolen, en sommen doen er nooit toe.',
      'Cijfers invullen zonder notities op een moeilijkere puzzel. Potloodnotities maken latere technieken zichtbaar.',
    ],
    faqExtra: [
      {
        question: 'Heeft elke sudokupuzzel maar één oplossing?',
        answer:
          'Een goed gemaakte puzzel wel. Elke puzzel op deze site heeft precies één oplossing, die we bewijzen als de puzzel wordt gemaakt en opnieuw controleren bij elke bouw van de site.',
      },
      {
        question: 'Moet ik bij sudoku weleens gokken?',
        answer:
          'Hier niet. Elke puzzel op deze site is af te maken met de tien technieken uit onze strategiegidsen, dus proberen is nooit nodig.',
      },
    ],
    practiceLink: 'Speel een makkelijke puzzel',
    strategyLink: 'Leer de technieken achter de hints',
  },

  solver: {
    title: 'Sudoku Oplosser met Uitleg per Stap',
    description:
      'Voer een sudoku in en zie hem techniek voor techniek opgelost worden, met uitleg bij elke stap. Gratis, direct, en niets verlaat je apparaat.',
    h1: 'Sudoku oplossen: oplosser met uitleg per stap',
    definition:
      'Een sudoku-oplosser vindt het antwoord op een puzzel die je invoert. Deze legt ook elke stap uit: hij lost op zoals een mens het zou doen, noemt de techniek achter elke zet, zoals een naakte single of een X-wing, en toont precies welke vakjes erbij horen. Hij draait in je browser, dus je puzzel blijft privé.',
    whenHeading: 'Wanneer gebruik je de oplosser',
    when: [
      'Je zit vast op een puzzel uit een boek of krant en wilt de volgende zet begrijpen, niet alleen het antwoord.',
      'Je wilt controleren of een puzzel die je hebt overgetypt precies één oplossing heeft.',
      'Je leert technieken en wilt zien hoe ze op een echt raster worden toegepast.',
      'Je wilt weten hoe moeilijk een puzzel echt is.',
    ],
    spotHeading: 'Zo gebruik je hem',
    spot: [
      'Typ de cijfers die je kent in het raster, of plak alle 81 tekens met 0 of een punt voor lege vakjes.',
      'Druk op Oplossen. De oplosser controleert eerst of de puzzel precies één oplossing heeft.',
      'Lees de stappen in volgorde. Elke stap noemt de techniek en de vakjes die hij gebruikt.',
      'Heb je maar één zet nodig, stop dan na de eerste stap en speel hem zelf.',
      'Zegt de oplosser dat de puzzel meer nodig heeft dan onze tien technieken, dan worden de overige vakjes met zoeken ingevuld en als zodanig aangegeven.',
    ],
    exampleHeading: 'Zo ziet een stap eruit',
    compareHeading: 'Oplosser met uitleg per stap vergeleken met een oplosser die alleen het antwoord geeft',
    compareTable: {
      feature: 'Vraag',
      ours: 'Deze oplosser',
      plain: 'Oplosser met alleen het antwoord',
      rows: [
        { label: 'Toont het antwoord', ours: 'Ja', plain: 'Ja' },
        { label: 'Legt elke stap uit', ours: 'Ja, in gewone taal', plain: 'Nee' },
        { label: 'Noemt de gebruikte techniek', ours: 'Ja', plain: 'Nee' },
        { label: 'Controleert of de puzzel één oplossing heeft', ours: 'Ja, voor het oplossen', plain: 'Soms' },
        { label: 'Zegt het als logica niet meer volstaat', ours: 'Ja, zoekstappen worden aangegeven', plain: 'Nee' },
      ],
    },
    dataHeading: 'De technieken die de oplosser kan noemen',
    dataIntro:
      'Alle {total} puzzels in onze bibliotheek worden door de oplosser met uitleg per stap opgelost met alleen de technieken hieronder, zonder gokken. De tabel laat zien hoeveel ervan elke techniek minstens één keer gebruiken.',
    dataTable: { technique: 'Techniek', puzzles: 'Puzzels die de techniek gebruiken', share: 'Aandeel van de bibliotheek' },
    mistakesHeading: 'Veelgemaakte fouten bij het invoeren van een puzzel',
    mistakes: [
      'Eén gegeven cijfer verkeerd typen. Eén fout cijfer maakt de puzzel meestal onoplosbaar, en de oplosser meldt dat.',
      'Bij het overnemen uit een krant een cijfer vergeten. Een puzzel met te weinig gegeven cijfers kan veel oplossingen hebben.',
      'Een uniek antwoord verwachten van een puzzel met meerdere oplossingen. De oplosser meldt dat in plaats van er een te kiezen.',
      'Kandidaten als gegeven cijfers invoeren. Alleen vaste cijfers horen in het raster, geen potloodnotities.',
    ],
    faqHeading: 'Veelgestelde vragen',
    faq: [
      {
        question: 'Hoe werkt een sudoku-oplosser met uitleg per stap?',
        answer:
          'Hij zoekt de eenvoudigste logische zet die beschikbaar is, past die toe en herhaalt dat. Elke zet wordt benoemd en uitgelegd, dus je ziet dezelfde redenering als een mens zou gebruiken in plaats van een brute zoekactie.',
      },
      {
        question: 'Wordt mijn puzzel naar een server gestuurd?',
        answer:
          'Nee. De oplosser draait in je browser en niets wat je typt wordt geüpload. De site heeft helemaal geen backend.',
      },
      {
        question: 'Wat gebeurt er als de puzzel geen oplossing of meer dan één heeft?',
        answer:
          'De oplosser controleert dat eerst. Is er geen oplossing, of meer dan één, dan meldt hij dat in plaats van te gokken, want een puzzel met meerdere oplossingen is geen goed gemaakte sudoku.',
      },
      {
        question: 'Kan ik de oplosser gebruiken voor een puzzel van een foto?',
        answer:
          'Ja. De pagina Elke puzzel spelen kan in je browser een foto van een gedrukt raster lezen, laat je elk cijfer verbeteren waar hij niet zeker van is, en laat je de puzzel daarna spelen of er hints bij vragen.',
      },
    ],
    importLink: 'Speel elke puzzel vanaf een foto of link',
    strategyLink: 'Leer de technieken die hij noemt',
  },

  glossary: {
    title: 'Sudoku Woordenlijst: Begrippen voor Elke Puzzelaar',
    description:
      'Heldere uitleg van sudokubegrippen: kandidaat, eenheid, naakte single, X-wing, vakje met twee kandidaten en meer, elk met een link die je kunt delen.',
    h1: 'Sudoku-woordenlijst',
    definition:
      'Deze woordenlijst verklaart de woorden uit sudokugidsen, van het bord zelf (vakje, rij, blok) tot de oplostechnieken (naakte single, X-wing, Swordfish). Elk begrip is een korte alinea met een eigen link, zodat je precies de uitleg kunt delen die je nodig hebt. Begrippen met een volledige gids verwijzen ernaar.',
    jumpLabel: 'Ga naar een begrip',
    readGuide: 'Lees de gids',
    termSetName: 'Sudoku-woordenlijst',
    terms: [
      { id: 'cell', term: 'Vakje', definition: 'Een van de 81 vierkantjes van een sudokuraster. Een vakje bevat een cijfer van 1 tot en met 9 of is leeg. Vakjes worden benoemd met rij en kolom, dus r4k7 is het vakje in rij 4, kolom 7.' },
      { id: 'row', term: 'Rij', definition: 'Een horizontale lijn van negen vakjes. Elke rij moet elk cijfer van 1 tot en met 9 precies één keer bevatten. Rijen zijn van boven naar beneden genummerd van 1 tot en met 9.' },
      { id: 'column', term: 'Kolom', definition: 'Een verticale lijn van negen vakjes. Elke kolom moet elk cijfer van 1 tot en met 9 precies één keer bevatten. Kolommen zijn van links naar rechts genummerd van 1 tot en met 9.' },
      { id: 'box', term: 'Blok', definition: 'Een van de negen vierkanten van 3×3 waaruit het raster bestaat, ook wel regio genoemd. Elk blok moet elk cijfer van 1 tot en met 9 precies één keer bevatten. Blokken zijn van links naar rechts en van boven naar beneden genummerd van 1 tot en met 9.' },
      { id: 'unit', term: 'Eenheid', definition: 'Een rij, een kolom of een blok. Elke eenheid heeft negen vakjes en moet elk cijfer één keer bevatten, en daarom worden de meeste technieken beschreven als werkend binnen een eenheid. Een raster heeft 27 eenheden.' },
      { id: 'peers', term: 'Buren', definition: 'De vakjes die een rij, kolom of blok delen met een bepaald vakje. Elk vakje heeft 20 buren. Een cijfer dat in een vakje wordt geplaatst, valt af voor al zijn buren.' },
      { id: 'given', term: 'Gegeven cijfer', definition: 'Een cijfer dat al op het bord staat als de puzzel begint, ook wel aanwijzing genoemd. Gegeven cijfers kun je niet veranderen. Makkelijkere puzzels beginnen meestal met meer gegeven cijfers, maar de moeilijkheid komt van de technieken die nodig zijn.' },
      { id: 'candidate', term: 'Kandidaat', definition: 'Een cijfer dat nog volgens de regels in een leeg vakje kan staan, gegeven de cijfers die al in de rij, kolom en het blok staan. Technieken werken door kandidaten te schrappen totdat er maar één overblijft.' },
      { id: 'notes', term: 'Notities', definition: 'Kleine cijfers die in een vakje worden geschreven om de resterende kandidaten bij te houden, ook wel potloodnotities genoemd. Notities maken eliminatietechnieken zoals paren en fish-patronen zichtbaar. Automatische notities vult ze voor je in.' },
      { id: 'placement', term: 'Plaatsen', definition: 'Een definitief cijfer in een vakje schrijven. Singles leiden tot plaatsingen, terwijl de meeste andere technieken leiden tot eliminaties die een latere plaatsing voorbereiden.' },
      { id: 'elimination', term: 'Schrappen', definition: 'Een kandidaat uit een vakje halen omdat het cijfer daar niet kan staan, ook eliminatie genoemd. De meeste geavanceerde technieken plaatsen niet direct een cijfer. Ze schrappen kandidaten totdat er een single verschijnt.' },
      { id: 'naked-single', term: 'Naakte single', definition: 'Een leeg vakje met nog maar één kandidaat. Het cijfer moet daar komen. Het is de meest basale techniek, en je vindt hem door naar één vakje en zijn buren te kijken.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Verborgen single', definition: 'Een cijfer dat in een rij, kolom of blok maar één mogelijk vakje heeft. Het vakje kan nog andere kandidaten tonen, maar het cijfer kan in die eenheid nergens anders heen.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Naakt paar', definition: 'Twee vakjes in één eenheid met precies dezelfde twee kandidaten. Die cijfers horen in die twee vakjes, dus ze worden uit de andere vakjes van de eenheid geschrapt.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Naakt drietal', definition: 'Drie vakjes in één eenheid waarvan de kandidaten samen maar drie cijfers zijn. De drie cijfers horen in die vakjes, dus ze worden uit de rest van de eenheid geschrapt.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Verborgen paar', definition: 'Twee cijfers die in een eenheid alleen in dezelfde twee vakjes kunnen staan. Die vakjes kunnen niets anders bevatten, dus hun andere kandidaten worden geschrapt.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Wijzend paar', definition: 'Een cijfer waarvan de kandidaten in een blok allemaal op één rij of kolom liggen. Het cijfer wordt geschrapt uit de rest van die lijn buiten het blok. Bij drie vakjes heet het een wijzend drietal.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Blok-lijnreductie', definition: 'Een cijfer waarvan de kandidaten in een rij of kolom allemaal in één blok liggen. Het cijfer wordt geschrapt uit de rest van dat blok. Het is het spiegelbeeld van een wijzend paar.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Vergrendelde kandidaten', definition: 'De gangbare naam (in het Engels “locked candidates”) voor wijzende paren en blok-lijnreductie samen. Een kandidaat is vergrendeld als een blok en een lijn elkaar zo overlappen dat het cijfer in de overlap moet staan.' },
      { id: 'x-wing', term: 'X-wing', definition: 'Een rechthoek van één cijfer over twee rijen en twee kolommen. Heeft het cijfer in elk van twee rijen maar twee vakjes, en delen die twee kolommen, dan wordt het cijfer uit de rest van die kolommen geschrapt.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Swordfish', definition: 'Een fish-patroon voor één cijfer over drie rijen en drie kolommen. Hebben drie rijen het cijfer alleen in dezelfde drie kolommen, dan wordt het uit de rest van die kolommen geschrapt.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Fish-patroon', definition: 'De familie van patronen met de X-wing (maat twee), Swordfish (maat drie) en jellyfish (maat vier). Een fish-patroon gebruikt één cijfer, een aantal basislijnen en evenveel dekkingslijnen.' },
      { id: 'xy-wing', term: 'XY-wing', definition: 'Drie vakjes met twee kandidaten: een draaipunt met X en Y, en twee tangen met X en Z en met Y en Z. Z wordt geschrapt uit elk vakje dat beide tangen ziet.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-wing', definition: 'Een variant van de XY-wing waarin het draaipunt drie kandidaten heeft, X, Y en Z. Z wordt geschrapt uit vakjes die het draaipunt en beide tangen zien. De oplosser op deze site heeft hem niet nodig.' },
      { id: 'bivalue-cell', term: 'Vakje met twee kandidaten', definition: 'Een leeg vakje met precies twee kandidaten, in het Engels “bivalue cell”. Zulke vakjes zijn de bouwstenen van de XY-wing en goede plekken om te beginnen met zoeken naar wings.' },
      { id: 'pivot', term: 'Draaipunt', definition: 'Het middelste vakje van een XY-wing, dat de twee cijfers X en Y bevat. De twee tangen delen elk een van die cijfers met het draaipunt.' },
      { id: 'pincer', term: 'Tang', definition: 'Een van de twee buitenste vakjes van een XY-wing. Elke tang ziet het draaipunt en bevat een van de cijfers van het draaipunt plus het gedeelde cijfer Z.' },
      { id: 'base-line', term: 'Basislijn', definition: 'In een fish-patroon een van de rijen (of kolommen) die het cijfer op een beperkt aantal plekken heeft. De basislijnen bepalen tot welke dekkingslijnen het cijfer beperkt is.' },
      { id: 'cover-line', term: 'Dekkingslijn', definition: 'In een fish-patroon een van de kolommen (of rijen) waarin de kandidaten van de basislijnen vallen. Het cijfer wordt geschrapt uit de dekkingslijnen buiten de basislijnen.' },
      { id: 'house', term: 'Huis (house)', definition: 'Een ander woord voor eenheid: een rij, een kolom of een blok. Sommige Engelstalige sudokuschrijvers gebruiken “house”, anderen “unit” of “region”. In het Nederlands zeg je meestal eenheid of regio.' },
      { id: 'unique-solution', term: 'Unieke oplossing', definition: 'Een goed gemaakte sudoku heeft precies één geldige invulling. Van elke puzzel op deze site is bewezen dat hij er een heeft, en de oplossing wordt bij elke bouw opnieuw gecontroleerd.' },
      { id: 'guessing', term: 'Gokken', definition: 'Een cijfer proberen zonder logische reden om te zien wat er gebeurt, ook wel proberen of trial and error genoemd. Onze puzzels zijn zo gemaakt dat gokken nooit nodig is.' },
      { id: 'backtracking', term: 'Backtracking-methode', definition: 'Een computermethode die cijfers op volgorde probeert en ze terugdraait als ze mislukken. Ze vindt altijd het antwoord, maar legt het niet uit in menselijke termen. Wij gebruiken haar alleen om te bewijzen dat een puzzel één oplossing heeft.' },
      { id: 'human-solver', term: 'Menselijke oplosser', definition: 'Een oplosser die de technieken toepast die een mens zou gebruiken en altijd de eenvoudigste beschikbare stap neemt. Wij gebruiken hem om puzzels te beoordelen en voor de hints en de oplosser met uitleg per stap.' },
      { id: 'difficulty-rating', term: 'Moeilijkheidsbeoordeling', definition: 'De zwaarste techniek die een puzzel nodig heeft. Op deze site vraagt makkelijk om singles, voegt gemiddeld paren en lijntrucs toe, voegt moeilijk verborgen paren, drietallen en de X-wing toe, en voegt expert de XY-wing en Swordfish toe.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Aantal gegeven cijfers', definition: 'Het aantal cijfers waarmee een puzzel begint, in het Engels “clue count”. Het zegt weinig over de moeilijkheid, want een puzzel met weinig gegeven cijfers kan nog steeds met eenvoudige technieken worden opgelost.' },
      { id: 'daily-puzzle', term: 'Dagelijkse sudoku', definition: 'Eén puzzel per dag, voor elke speler dezelfde. De moeilijkheid volgt de dag van de week, en winnen op de dag zelf verlengt je dagreeks.', link: '/daily/' },
      { id: 'streak', term: 'Dagreeks', definition: 'Het aantal opeenvolgende dagen waarop je de dagelijkse sudoku hebt opgelost. Hij wordt alleen op je eigen apparaat bewaard.' },
      { id: 'auto-notes', term: 'Automatische notities', definition: 'Een spelinstelling die alle kandidaten invult en tijdens het spelen bijhoudt. Het bespaart je het administratiewerk, zodat je je kunt richten op het zien van patronen.' },
    ],
  },

  levels: {
    title: 'Sudoku Moeilijkheidsniveaus: Zo Beoordelen We Puzzels',
    description:
      'Hoe Sudoku Toki puzzels beoordeelt: makkelijk, gemiddeld, moeilijk en expert hangen af van de technieken die nodig zijn, niet van het aantal cijfers.',
    h1: 'Sudoku-moeilijkheidsniveaus uitgelegd',
    definition:
      'Sudoku-moeilijkheidsniveaus beschrijven hoe moeilijk een puzzel met logica op te lossen is. Op deze site is het niveau de zwaarste techniek die nodig is: makkelijk vraagt alleen singles, gemiddeld voegt paren en lijntrucs toe, moeilijk voegt verborgen paren, drietallen en de X-wing toe, en expert de XY-wing en Swordfish. Het niveau hangt nooit af van het aantal gegeven cijfers.',
    howHeading: 'Hoe een puzzel zijn beoordeling krijgt',
    how: [
      'Een programma bouwt een volledig raster en haalt cijfers één voor één weg, en behoudt een verwijdering alleen als de puzzel daarna nog precies één oplossing heeft.',
      'Een tweede programma lost de puzzel vervolgens op zoals een mens dat zou doen en neemt steeds de eenvoudigste beschikbare techniek. Het legt elke techniek vast die het gebruikt.',
      'De zwaarste techniek op die lijst bepaalt het niveau. Een puzzel die alleen singles nodig heeft is makkelijk. Een puzzel die een X-wing nodig heeft is moeilijk. Een puzzel die een Swordfish of een XY-wing nodig heeft is expert.',
      'Puzzels die de oplosser met onze tien technieken niet kan afmaken worden afgewezen, dus geen enkele puzzel vraagt ooit om gokken.',
    ],
    tableHeading: 'De vier niveaus in één oogopslag',
    table: {
      level: 'Niveau',
      techniques: 'Vereiste technieken',
      givens: 'Cijfers die bij de start gegeven zijn',
      puzzles: 'Puzzels in de bibliotheek',
    },
    perLevel: {
      easy: 'Naakte singles en verborgen singles',
      medium: 'Voegt naakte paren, wijzende paren en blok-lijnreductie toe',
      hard: 'Voegt verborgen paren, naakte drietallen en de X-wing toe',
      expert: 'Voegt de XY-wing en Swordfish toe',
    },
    givensRange: '{min} tot {max}',
    whoHeading: 'Welk niveau past bij jou',
    who: [
      'Makkelijk: je bent nieuw met sudoku, of je wilt een ontspannen puzzel die geen potloodnotities nodig heeft.',
      'Gemiddeld: je kent de regels en de twee singles, en wilt notities en eliminaties gaan gebruiken.',
      'Moeilijk: je bent vertrouwd met paren en wilt kennismaken met verborgen paren, drietallen en X-wings.',
      'Expert: je houdt van lange redeneerketens en zoekt graag naar wings en fish-patronen.',
    ],
    notHeading: 'Wat het niveau niet bepaalt',
    not: [
      'Alleen het aantal gegeven cijfers. Onze makkelijkere puzzels beginnen gemiddeld wel met meer cijfers, maar een niveau komt van de technieken die een puzzel nodig heeft, niet van hoe vol het raster eruitziet.',
      'Hoe lang het oplossen duurt. De tijd hangt net zozeer van jou af als van de puzzel.',
      'Symmetrie of uiterlijk. Een netjes ogend raster is niet makkelijker.',
    ],
    faqHeading: 'Veelgestelde vragen',
    faq: [
      {
        question: 'Hoe bepaalt Sudoku Toki of een puzzel makkelijk of moeilijk is?',
        answer:
          'Een oplosser die zich gedraagt als een mens lost elke puzzel op en legt de zwaarste techniek vast die hij nodig heeft. Die techniek bepaalt het niveau, dus de beoordeling van een puzzel vertelt je wat je moet kunnen, niet hoeveel cijfers er staan.',
      },
      {
        question: 'Heeft een moeilijke puzzel ooit gokken nodig?',
        answer:
          'Nee. Puzzels die de oplosser niet met onze tien benoemde technieken kan afmaken worden bij het maken afgewezen, en die controle wordt bij elke bouw van de site herhaald.',
      },
      {
        question: 'Waarom beoordelen jullie niet op het aantal gegeven cijfers?',
        answer:
          'Het aantal gegeven cijfers is over het algemeen een zwakke voorspeller: puzzels met evenveel gegeven cijfers kunnen sterk verschillen in de technieken die ze nodig hebben. Beoordelen op techniek is een eerlijker maat voor hoe het oplossen aanvoelt.',
      },
      {
        question: 'Kan ik zien welke technieken een puzzel nodig heeft?',
        answer:
          'Ja. Elke spelpagina heeft een ingeklapte lijst “Technieken die deze puzzel nodig heeft”. Die is standaard ingeklapt omdat het een spoiler is.',
      },
    ],
    strategyLink: 'Leer de technieken achter elk niveau',
  },

  about: {
    whoHeading: 'Wie deze site maakt',
    who: [
      'Sudoku Toki is een onafhankelijk project. Het wordt niet beheerd door een uitgever of een advertentienetwerk, en de gidsen, de puzzelgenerator en de site zelf worden samen in één project gebouwd.',
      'De site heeft geen accounts en je spellen blijven in je browser. Hij is gratis te gebruiken en wordt betaald met advertenties van Google AdSense, die nooit in het speelbord of in het onderdeel Kinderen verschijnen.',
    ],
    guaranteeHeading: 'De garantie dat gokken niet nodig is',
    guarantee: [
      'Elke puzzel is af te maken met alleen de tien benoemde technieken uit onze strategiegidsen, dus geen enkele puzzel vraagt om proberen. Een oplosser die die technieken toepast, draait bij elke bouw van de site over de hele bibliotheek, en de bouw stopt als zelfs maar één puzzel faalt.',
      'Bij de laatste telling omvatte die controle {total} puzzels, en alle {solved} werden met alleen logica afgemaakt.',
    ],
    contactHeading: 'Contact opnemen',
    contact: 'Vragen, correcties en ideeën zijn welkom. Gebruik onze {link} om ons te bereiken.',
    contactLinkText: 'contactpagina',
    contactLabel: 'Neem contact op',
  },

  extras: {
    kids: [
      {
        heading: 'Waarom sudoku goed werkt voor kinderen',
        paragraphs: [
          'Sudoku voor kinderen is een vriendelijke kennismaking met logisch denken. Het bord van 4×4 heeft maar vier cijfers en vier kleine blokken, dus een kind overziet de hele puzzel in één keer. Het bord van 6×6 heeft iets meer om in gedachten te houden en is een goede volgende stap.',
          'Lezen of rekenen is niet nodig. Kinderen plaatsen elk cijfer zo dat het nooit dubbel in een rij, kolom of blok staat. Past een cijfer niet, dan legt het spel in gewone woorden uit waarom, in plaats van het fout te rekenen.',
        ],
      },
      {
        heading: 'Tips voor ouders en leerkrachten',
        paragraphs: [
          'Laat je kind beginnen met het bord van 4×4 en een vakje zoeken waar maar één cijfer past. Vraag hoe het dat weet, want de reden hardop zeggen is waar het leren gebeurt. Er is geen timer, dus niemand hoeft zich te haasten.',
          'Gaan de borden van 4×4 makkelijk, ga dan naar 6×6. Vindt je kind het leuk, dan begint het volledige spel van 9×9 met het niveau Makkelijk en de uitleg over hoe je sudoku speelt.',
        ],
      },
    ],
    printable: [
      {
        heading: 'Zo werken de sudoku’s om te printen',
        paragraphs: [
          'Sudoku’s om te printen zijn gemaakt om duidelijk te zijn op papier: grote cijfers, dikke blokranden en veel ruimte voor potloodnotities. Je kiest zelf hoeveel puzzels er op elke pagina komen, van één grote puzzel tot zes kleine, en print de oplossingen apart.',
          'Elk niveau heeft een weekpakket van twaalf puzzels dat elke week verandert, en de pagina hier maakt een eigen blad met willekeurige puzzels wanneer je maar wilt. Elke puzzel heeft precies één oplossing en vraagt nooit om gokken, net als de puzzels die je op het scherm speelt.',
        ],
      },
      {
        heading: 'Tips voor het printen',
        paragraphs: [
          'Gebruik het printvenster van je browser en kies “Aanpassen aan pagina” of een schaal van 100%. Zet kop- en voetteksten uit voor een schoon blad. Zwart-wit printen werkt prima, want de opmaak hangt niet van kleur af.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: 'Is “sudoko” hetzelfde spel als sudoku?',
      answer:
        'Ja. Het is hetzelfde spel, alleen met een veelgemaakte typefout in de naam, en je vindt dezelfde puzzel. Het is de getallenpuzzel op een raster van 9×9 waarin elke rij, kolom en elk blok de cijfers 1 tot en met 9 één keer bevat.',
    },
  },
};
