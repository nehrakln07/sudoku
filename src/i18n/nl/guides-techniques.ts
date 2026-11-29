/**
 * Uitgebreide gidsen, één per techniek. Elk feit hier gaat over hoe de techniek werkt;
 * elk getal op de pagina (hoe vaak onze puzzels de techniek nodig hebben, het uitgewerkte voorbeeld)
 * wordt bij het bouwen van de site berekend uit de puzzelbibliotheek en nooit met de hand geschreven.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Naakte Single Sudoku: Zo Herken Je Hem',
    description: 'Wat een naakte single in sudoku is, hoe je er in seconden een vindt, een uitgewerkt voorbeeld met vakjesnamen en de fouten die je kunt vermijden.',
    h1: 'Naakte single in sudoku',
    definition:
      'Een naakte single is een leeg sudokuvakje met nog precies één kandidaat, omdat elk ander cijfer al in de rij, kolom of het blok van het vakje staat. Dat laatste cijfer moet in het vakje komen. Het is de meest basale sudokutechniek en de techniek die spelers het vaakst gebruiken om een raster te vullen.',
    whenToUse: [
      'Het raster is rond een vakje bijna vol, met een rij, een kolom en een blok die elk al meerdere cijfers bevatten.',
      'Je hebt net een cijfer geplaatst en wilt nagaan welke buren daardoor zijn veranderd.',
      'Je werkt met notities en een vakje heeft nog maar één notitie over.',
      'Je zit vast op een moeilijker patroon en hebt de basis al een tijdje niet meer opnieuw doorgelopen.',
    ],
    spot: [
      'Kies een leeg vakje, bij voorkeur een vakje waarvan de rij, kolom en het blok al vol zitten.',
      'Maak een lijstje van de cijfers die al in de rij van dat vakje staan en voeg die uit de kolom en het blok toe.',
      'Streep die cijfers weg uit 1 tot en met 9.',
      'Blijft er precies één cijfer over, schrijf het dan in. Blijven er twee of meer over, ga dan naar een ander vakje.',
      'Kijk na het invullen naar de 20 vakjes die een rij, kolom of blok met het vakje delen. Elk daarvan kan nu een kandidaat kwijt zijn en een naakte single zijn geworden.',
    ],
    why: [
      'Sudoku vraagt om elk cijfer precies één keer in elke rij, kolom en elk blok. Een vakje ziet 20 andere vakjes: acht in zijn rij, acht in zijn kolom en nog vier in zijn blok die niet al in de rij of kolom liggen. Elk cijfer dat bij die 20 voorkomt, valt voor het vakje af.',
      'Zijn er acht verschillende cijfers afgevallen, dan is het negende de enige toegestane waarde. Er valt niets te vergelijken of te gokken: het vakje ligt vast door wat er al op het bord staat.',
      'Naakte singles vragen geen voorbereiding: je kunt ze toepassen met alleen het bord voor je. In onze moeilijkheidsladder staan ze helemaal onderaan, omdat een makkelijke puzzel nooit iets zwaarders nodig heeft dan een naakte of verborgen single.',
      'Zie je naakte singles snel, dan is de volgende vaardigheid merken wanneer er geen meer zijn. Dat is het moment om notities aan te zetten en te zoeken naar verborgen singles, en daarna naar eliminaties zoals paren.',
    ],
    facts: { cells: '1 vakje', effect: 'Plaatst één cijfer' },
    compare:
      'Een naakte single kijkt naar één vakje en vraagt welke cijfers er nog in kunnen. Een verborgen single kijkt naar één eenheid en vraagt welk vakje een cijfer nog kan hebben. Beide zien hetzelfde soort dwingende zet vanuit tegenovergestelde richtingen, en daarom wisselen sterke spelers tussen die twee af.',
    mistakes: [
      'Een cijfer in het blok missen. Mensen lopen de rij en kolom zorgvuldig na en vergeten dat ook het blok cijfers uitsluit.',
      'Een cijfer meetellen dat alleen een notitie is. Alleen geplaatste cijfers sluiten andere cijfers uit, nooit notities.',
      'Een cijfer invullen zonder na een lange zoektocht opnieuw te controleren. Zit er eerder een fout op het bord, dan kan een “naakte single” fout zijn.',
      'Na één cijfer stoppen. Elk nieuw cijfer kan de volgende naakte single in een naburig vakje opleveren.',
    ],
    tips: [
      'Begin bij de vakjes in het volste blok. Hoe meer cijfers een blok al heeft, hoe minder kandidaten elk leeg vakje erin kan hebben.',
      'Kijk zowel per cijfer als per vakje. Vragen waar een 7 in een blok nog kan staan is de blik van de verborgen single, en die vindt zetten die de blik per vakje mist.',
      'Controleer na het plaatsen van een cijfer meteen zijn 20 buren, in plaats van de zoektocht bovenaan opnieuw te beginnen. Naakte singles komen vaak in een ketting.',
    ],
    faq: [
      {
        question: 'Wat is het verschil tussen een naakte single en een verborgen single?',
        answer:
          'Een naakte single is een vakje met nog maar één kandidaat. Een verborgen single is een cijfer dat in een rij, kolom of blok maar één mogelijk vakje heeft, ook als dat vakje nog andere kandidaten heeft. Allebei plaatsen ze een cijfer, maar je vindt ze door naar iets anders te kijken: een vakje bij een naakte single, een eenheid bij een verborgen single.',
      },
      {
        question: 'Heb ik notities nodig om naakte singles te vinden?',
        answer:
          'Nee. Je kunt ze vinden door de rij, kolom en het blok van een vakje in je hoofd na te lopen. Notities maken het makkelijker, want een vakje met één notitie is in één oogopslag een naakte single, en de optie Automatische notities in het spel vult ze voor je in.',
      },
      {
        question: 'Kan een hele puzzel met alleen naakte singles worden opgelost?',
        answer:
          'Sommige heel makkelijke puzzels wel. De meeste puzzels hebben ook verborgen singles nodig, en moeilijkere vragen om eliminatietechnieken zoals paren. Onze makkelijke puzzels zijn zo gemaakt dat singles altijd genoeg zijn.',
      },
      {
        question: 'Waarom probeert de oplosser eerst naakte singles?',
        answer:
          'Het is de eenvoudigste zet en er zijn nooit notities voor nodig. Een oplosser die steeds de eenvoudigste beschikbare stap neemt, beoordeelt een puzzel op de zwaarste techniek die hij echt nodig heeft, en zo bepalen wij de moeilijkheidsniveaus.',
      },
    ],
  },
  'hidden-single': {
    title: 'Verborgen Single Sudoku Uitgelegd',
    description: 'Zo vind je een verborgen single in sudoku: het ene vakje waar een cijfer in een rij, kolom of blok nog kan staan, met een uitgewerkt voorbeeld.',
    h1: 'Verborgen single in sudoku',
    definition:
      'Een verborgen single is een cijfer dat in een rij, kolom of blok maar in één vakje kan staan, ook al heeft dat vakje misschien nog meerdere kandidaten. Omdat het cijfer ergens in de eenheid moet voorkomen, moet het in dat vakje komen. Verborgen singles ontsluiten de meeste makkelijke en veel gemiddelde sudokupuzzels.',
    whenToUse: [
      'Een blok, rij of kolom mist een cijfer en meerdere exemplaren van dat cijfer staan al elders op het bord.',
      'Zoeken naar naakte singles levert geen zetten meer op.',
      'Je hebt notities aan en een cijfer staat binnen een eenheid in de notities van maar één vakje.',
      'Je wilt snel zoeken: kies één cijfer en controleer alle negen blokken ervoor.',
    ],
    spot: [
      'Kies een cijfer, bijvoorbeeld 5, en een blok waar het nog niet in staat.',
      'Zoek elke 5 elders op het bord die een rij of kolom met het blok deelt. Streep die rijen en kolommen binnen het blok door.',
      'Streep ook elk vakje in het blok door dat al gevuld is.',
      'Blijft er precies één leeg vakje over, dan komt de 5 daar. Zijn het er twee of meer, probeer dan een ander blok of cijfer.',
      'Herhaal dezelfde controle voor rijen en kolommen, want die vindt verborgen singles die blokken missen.',
    ],
    why: [
      'Elke eenheid moet elk cijfer precies één keer bevatten. Is een cijfer in alle vakjes van een eenheid op één na geblokkeerd, dan is er nog maar één manier om de eenheid zijn exemplaar van dat cijfer te geven.',
      'Het vakje kan nog vol staan met andere kandidaten, en daarom heet de single “verborgen”. Die andere kandidaten doen er niet toe: zodra het cijfer daar vastligt, is het vakje dat cijfer.',
      'Verborgen singles zijn de belangrijkste reden dat makkelijke puzzels recht door zee voelen. Sommige makkelijke puzzels in deze bibliotheek zijn niet met alleen naakte singles af te maken, maar naakte en verborgen singles samen maken ze allemaal af.',
      'De techniek schaalt ook goed mee. Bij oplossen met notities verschijnt een verborgen single als een cijfer dat binnen een eenheid in de notities van precies één vakje staat, en je kunt er systematisch naar zoeken zonder te gokken.',
    ],
    facts: { cells: '1 vakje in een rij, kolom of blok', effect: 'Plaatst één cijfer' },
    compare:
      'Een naakte single begint bij een vakje en ziet dat er maar één cijfer past. Een verborgen single begint bij een eenheid en ziet dat er voor een cijfer maar één vakje past. Een vakje kan een verborgen single zijn terwijl het vijf kandidaten heeft, wat een zoektocht naar naakte singles nooit zou aanwijzen.',
    mistakes: [
      'Alleen blokken doorlopen. Rijen en kolommen verbergen singles die de blokweergave niet ziet.',
      'Vergeten dat een geplaatst cijfer in het blok zijn hele rij en kolom blokkeert, niet alleen zijn eigen vakje.',
      'De zoektocht na één cijfer als afgerond zien. Verschillende cijfers verbergen zich in verschillende eenheden, dus controleer alle negen.',
      'Notities door elkaar halen. Een verborgen single vraagt dat het cijfer in elk ander vakje van de eenheid als kandidaat ontbreekt, niet alleen in jouw notities.',
    ],
    tips: [
      'Begin bij de blokken. Een blok met drie of vier exemplaren van een cijfer eromheen heeft voor dat cijfer meestal nog maar één open plek.',
      'Neem één cijfer tegelijk en loop alle negen blokken langs voordat je naar het volgende cijfer gaat. Cijfers die al vaak op het bord staan zijn het productiefst.',
      'Heeft een rij of kolom voor een cijfer nog maar één leeg vakje, dan is dat ook een verborgen single. Controleer de lijnen als de blokken niets meer opleveren.',
    ],
    faq: [
      {
        question: 'Waarom heet het een verborgen single?',
        answer:
          'Het winnende vakje heeft nog meerdere kandidaten, dus het juiste cijfer zit verborgen tussen de andere. Je ziet het pas als je de eenheid als geheel bekijkt en merkt dat geen enkel ander vakje dat cijfer kan hebben.',
      },
      {
        question: 'Wat is makkelijker te vinden, een naakte single of een verborgen single?',
        answer:
          'De meeste spelers vinden eerst naakte singles, omdat die om één vakje draaien. Verborgen singles vragen iets meer zoeken, maar zijn even betrouwbaar. Ervaren puzzelaars zoeken eerst in blokken naar verborgen singles, omdat een blok met drie of vier geblokkeerde rijen en kolommen vaak nog één open plek heeft.',
      },
      {
        question: 'Komen verborgen singles ook in moeilijke puzzels voor?',
        answer:
          'Ja. Elk niveau gebruikt ze, omdat ze de goedkoopste manier zijn om vooruit te komen zodra het raster zich begint te vullen. In onze bibliotheek staat per niveau in de tabel op deze pagina hoeveel puzzels ze nodig hebben.',
      },
      {
        question: 'Kan een verborgen single fout zijn?',
        answer:
          'Niet als het bord klopt. De techniek herhaalt alleen een regel van sudoku. Spreekt een verborgen single iets anders tegen, dan is er eerder een cijfer verkeerd ingevuld, en die tegenspraak is een teken om terug te kijken.',
      },
    ],
  },
  'naked-pair': {
    title: 'Naakt Paar Sudoku: Stap voor Stap Uitgelegd',
    description: 'Leer het naakte paar in sudoku: twee vakjes met dezelfde twee kandidaten. Zo vind je er een, met een uitgewerkt voorbeeld en veelgemaakte fouten.',
    h1: 'Naakt paar in sudoku',
    definition:
      'Een naakt paar zijn twee vakjes in dezelfde rij, kolom of hetzelfde blok die precies dezelfde twee kandidaten bevatten en verder niets. Die twee cijfers moeten die twee vakjes vullen, dus ze kunnen uit elk ander vakje van die eenheid worden geschrapt. Naakte paren zijn de eerste eliminatietechniek die de meeste spelers leren.',
    whenToUse: [
      'Singles werken niet meer en je hebt notities voor het hele raster ingevuld.',
      'Een rij, kolom of blok heeft meerdere lege vakjes en de meeste daarvan hebben maar twee of drie kandidaten.',
      'Twee vakjes in een eenheid tonen dezelfde twee cijfers en verder niets.',
      'Een eenheid waarin nog maar een paar vakjes leeg zijn, want daar zie je paren het makkelijkst.',
    ],
    spot: [
      'Vul alle kandidaten van de lege vakjes in, of zet automatische notities aan.',
      'Kies een rij, kolom of blok en zoek vakjes met precies twee kandidaten.',
      'Zoek twee van die vakjes in dezelfde eenheid met dezelfde twee cijfers, bijvoorbeeld 3 en 8.',
      'Schrap die twee cijfers uit de notities van elk ander vakje van de eenheid.',
      'Kijk of een vakje is teruggebracht tot één kandidaat, en zoek in de naburige eenheden naar een nieuw paar.',
    ],
    why: [
      'Twee vakjes die alleen de cijfers 3 en 8 kunnen hebben, gebruiken die twee cijfers samen op. Het ene vakje wordt een 3 en het andere een 8, al weet je nog niet welke welke is.',
      'De eenheid heeft één 3 en één 8 nodig, en het paar heeft die al opgeëist. Geen enkel ander vakje in de eenheid kan een 3 of een 8 zijn, dus die kandidaten kunnen veilig worden gewist.',
      'Het naakte paar is de eerste techniek die kandidaten verwijdert in plaats van een cijfer te plaatsen. Die andere manier van denken doet ertoe: vanaf nu betekent vooruitgang meestal dat je notities kleiner maakt totdat er een single verschijnt.',
      'Het introduceert ook het idee achter elke deelverzameling-techniek. Kunnen n vakjes in een eenheid samen maar n cijfers hebben, dan horen die cijfers bij die vakjes. Het naakte drietal en de verborgen varianten zijn hetzelfde idee in een andere maat.',
    ],
    facts: { cells: '2 vakjes in één rij, kolom of blok', effect: 'Schrapt 2 cijfers uit de rest van de eenheid' },
    compare:
      'Een naakt paar zie je in de notities: twee vakjes tonen dezelfde twee cijfers en verder niets. Een verborgen paar is het spiegelbeeld, waarbij twee cijfers maar in twee vakjes voorkomen, terwijl die vakjes ook andere kandidaten hebben. Het naakte paar schrapt cijfers uit andere vakjes; het verborgen paar schrapt cijfers uit de eigen vakjes van het paar.',
    mistakes: [
      'Twee vakjes een paar noemen terwijl ze maar één cijfer delen. Beide vakjes moeten precies dezelfde twee kandidaten hebben.',
      'Een vakje met drie kandidaten meetellen. Een vakje van een paar heeft er twee en niet meer, anders hoort het bij een ander patroon.',
      'De cijfers uit de eigen vakjes van het paar schrappen. De eliminatie geldt alleen voor de andere vakjes van de eenheid.',
      'Een paar toepassen over twee eenheden die alleen op één lijn lijken te liggen. De vakjes moeten een rij, kolom of blok delen.',
    ],
    tips: [
      'Zoek eerst in eenheden met de minste lege vakjes. Paren zie je het makkelijkst als er nog vier of vijf vakjes over zijn.',
      'Zoek eerst naar vakjes met twee kandidaten en vergelijk elk daarvan met de andere vakjes met twee kandidaten in zijn rij, kolom en blok.',
      'Controleer na elk paar de vakjes die je hebt aangepast. Een naakt paar laat in dezelfde eenheid vaak een single achter.',
    ],
    faq: [
      {
        question: 'Wat is een naakt paar in sudoku?',
        answer:
          'Het zijn twee vakjes in één rij, kolom of blok waarvan de enige kandidaten dezelfde twee cijfers zijn. Samen moeten ze beide cijfers opmaken, dus je kunt die cijfers uit de andere vakjes van de eenheid schrappen.',
      },
      {
        question: 'Kan een naakt paar tegelijk in een blok en een rij liggen?',
        answer:
          'Ja. Liggen beide vakjes in hetzelfde blok en dezelfde rij, dan werkt het paar in beide eenheden en kun je de twee cijfers uit de rest van de rij en de rest van het blok schrappen.',
      },
      {
        question: 'Wat is het verschil tussen een naakt paar en een wijzend paar?',
        answer:
          'Een naakt paar zijn twee vakjes met identieke kandidaten in één eenheid. Een wijzend paar is één cijfer dat binnen een blok tot een lijn beperkt is. De namen lijken op elkaar, maar de logica verschilt: het ene gaat over twee cijfers in twee vakjes, het andere over één cijfer op een lijn.',
      },
      {
        question: 'Heb ik notities nodig voor naakte paren?',
        answer:
          'In de praktijk wel. Paren zijn moeilijk te zien als de kandidaten niet zijn opgeschreven. Zet notities of automatische notities aan voordat je ernaar gaat zoeken.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Wijzend Paar Sudoku Uitgelegd',
    description: 'Wijzende paren en drietallen in sudoku: is een cijfer in een blok tot één lijn beperkt, dan schrap je het uit de rest van die lijn. Met voorbeeld.',
    h1: 'Wijzend paar in sudoku',
    definition:
      'Een wijzend paar is een cijfer waarvan de enige kandidaten binnen een blok op één rij of één kolom liggen. Omdat het blok dat cijfer op die lijn moet hebben, kan het cijfer worden geschrapt uit de rest van de lijn buiten het blok. Bij drie vakjes op een lijn heet hetzelfde patroon een wijzend drietal.',
    whenToUse: [
      'Singles zijn op en je hebt notities op het bord.',
      'Een blok heeft een cijfer waarvan alle kandidaten in één rij of één kolom van dat blok liggen.',
      'Een rij of kolom die door een blok loopt heeft hetzelfde cijfer als kandidaat in veel vakjes, en je vermoedt dat het blok de oorzaak is.',
      'Je wilt een eliminatie die geen paar identieke vakjes nodig heeft.',
    ],
    spot: [
      'Kies een blok en een cijfer dat er nog niet in is geplaatst.',
      'Markeer elk vakje in het blok waar dat cijfer nog een kandidaat is.',
      'Controleer of al die vakjes in dezelfde rij of dezelfde kolom liggen.',
      'Is dat zo, loop dan langs die lijn buiten het blok en schrap het cijfer uit alle andere vakjes.',
      'Zoek in de vakjes die je hebt aangepast naar nieuwe singles en herhaal dit met de andere cijfers in het blok.',
    ],
    why: [
      'Het blok moet het cijfer ergens hebben, en elke toegestane plek ligt op één lijn. Welk vakje het cijfer ook krijgt, het ligt dus op die lijn.',
      'De lijn heeft ook precies één exemplaar van het cijfer nodig, en het blok gaat dat leveren. Een ander vakje van dezelfde lijn buiten het blok zou de lijn een tweede exemplaar geven, dus daar kan het cijfer niet staan.',
      'Wijzende paren en blok-lijnreductie heten kruispunttechnieken, omdat ze werken waar een blok en een lijn elkaar kruisen. Ze hebben geen paren van identieke vakjes nodig, alleen een cijfer dat in een overlap is geperst.',
      'Veel gemiddelde puzzels lopen precies hier vast: de notities zijn vol, singles zijn op en er is geen paar, maar één cijfer zit op één lijn binnen een blok. Dat zien is vaak de zet die de rest van de puzzel ontsluit.',
    ],
    facts: { cells: '2–3 vakjes in één blok, op één lijn', effect: 'Schrapt 1 cijfer uit de rest van die lijn' },
    compare:
      'Wijzende paren en blok-lijnreductie zijn twee richtingen van hetzelfde idee. Bij een wijzend paar beperkt het blok een cijfer tot een lijn en gebeurt de eliminatie langs de lijn buiten het blok. Bij blok-lijnreductie beperkt de lijn een cijfer tot een blok en gebeurt de eliminatie in het blok buiten de lijn.',
    mistakes: [
      'Het cijfer binnen het blok schrappen. De eliminatie gebeurt op de lijn buiten het blok, want het cijfer hoort nog ergens in het blok.',
      'Het patroon laten gelden terwijl de kandidaten op twee verschillende lijnen liggen. Alle vakjes in het blok moeten dezelfde lijn delen.',
      'Een derde vakje over het hoofd zien. Heeft een derde vakje in het blok het cijfer ook, dan moet het op dezelfde lijn liggen, anders bestaat het patroon niet.',
      'Het gebruiken met een cijfer dat al in het blok staat. Een geplaatst cijfer laat geen kandidaten over om over te redeneren.',
    ],
    tips: [
      'Werk blok voor blok, één cijfer tegelijk. Markeer per cijfer de resterende vakjes in het blok en kijk of ze op één lijn liggen.',
      'Een blok met voor een cijfer nog maar twee of drie vakjes is de beste plek om te zoeken.',
      'Staat een rij of kolom vol notities van één cijfer, kijk dan door welk blok hij loopt. De oorzaak is vaak een wijzend paar in dat blok.',
    ],
    faq: [
      {
        question: 'Waarom heet het een wijzend paar?',
        answer:
          'De twee kandidaatvakjes in het blok “wijzen” langs hun gedeelde rij of kolom. De lijn waarlangs ze wijzen is waar de eliminatie plaatsvindt, buiten het blok.',
      },
      {
        question: 'Is een wijzend drietal anders dan een wijzend paar?',
        answer:
          'Alleen in het aantal vakjes. Delen drie vakjes in het blok een lijn, dan is de logica precies gelijk. Wij behandelen beide als één techniek en noemen die een wijzend paar.',
      },
      {
        question: 'Hoe verhouden wijzende paren zich tot blok-lijnreductie?',
        answer:
          'Het zijn spiegelbeelden. Een wijzend paar begint in een blok en schrapt langs een lijn. Blok-lijnreductie begint op een lijn en schrapt in een blok. Samen heten ze vaak kruispunteliminatie of vergrendelde kandidaten (“locked candidates”).',
      },
      {
        question: 'Heb ik notities nodig om een wijzend paar te vinden?',
        answer:
          'Notities helpen enorm. Zonder zou je alle kandidaten van één cijfer in een blok in je hoofd moeten houden. Met notities zie je het cijfer op één lijn staan.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Blok-lijnreductie Sudoku Uitgelegd',
    description: 'Blok-lijnreductie in sudoku: is een cijfer in een rij of kolom tot één blok beperkt, dan schrap je het uit de rest van het blok. Met voorbeeld.',
    h1: 'Blok-lijnreductie in sudoku',
    definition:
      'Blok-lijnreductie geldt wanneer alle kandidaten van een cijfer in een rij of kolom binnen één blok liggen. De lijn moet haar exemplaar van het cijfer in dat blok plaatsen, dus het cijfer kan worden geschrapt uit de andere vakjes van het blok. Het is het spiegelbeeld van een wijzend paar.',
    whenToUse: [
      'Je hebt notities op het bord en singles en wijzende paren leveren geen zetten meer op.',
      'Een blok heeft veel kandidaten voor één cijfer en je vermoedt dat een rij of kolom dat cijfer opeist.',
      'Een rij of kolom heeft voor een cijfer nog maar twee of drie vakjes, allemaal binnen één blok.',
      'Je wilt een druk blok opruimen zonder een paar overeenkomende vakjes te vinden.',
    ],
    spot: [
      'Kies een rij of kolom en een cijfer dat er nog niet in is geplaatst.',
      'Markeer de vakjes van die lijn waar het cijfer nog een kandidaat is.',
      'Controleer of al die vakjes in hetzelfde blok liggen.',
      'Is dat zo, schrap het cijfer dan uit elk vakje van dat blok dat niet op de lijn ligt.',
      'Zoek in de vakjes die je hebt aangepast naar nieuwe singles en herhaal dit met de andere cijfers en lijnen.',
    ],
    why: [
      'De lijn heeft één exemplaar van het cijfer nodig, en elk vakje waar het kan staan ligt in één blok. Het exemplaar van de lijn komt dus in dat blok.',
      'Een blok bevat elk cijfer precies één keer. Zit het exemplaar van de lijn al in het blok, dan kan geen ander vakje van het blok dat cijfer ook hebben. Die kandidaten in de rest van het blok kunnen worden doorgestreept.',
      'Blok-lijnreductie leren de meeste spelers als tweede van het duo, omdat de techniek het bord vanuit de lijn bekijkt. Ze komt even vaak voor als het wijzend paar, en samen maken ze veel vastgelopen gemiddelde puzzels weer vlot.',
      'Een goede gewoonte is om de twee als één zoektocht te zien. Controleer per cijfer of het binnen een blok tot een lijn is beperkt, of binnen een lijn tot een blok, en pas toe wat je vindt.',
    ],
    facts: { cells: '2–3 vakjes in één rij of kolom, binnen één blok', effect: 'Schrapt 1 cijfer uit de rest van het blok' },
    compare:
      'Beide technieken gaan over een cijfer dat tot een overlap tussen een blok en een lijn beperkt is. Blok-lijnreductie begint bij de lijn en ruimt het blok op. Een wijzend paar begint bij het blok en ruimt de lijn op. Ken je de ene, dan zie je de andere door te wisselen welke eenheid je eerst bekijkt.',
    mistakes: [
      'De lijn opruimen in plaats van het blok. De eliminatie gebeurt in het blok, in de vakjes die niet op de lijn liggen.',
      'Over het hoofd zien dat alle kandidaten van de lijn in één blok moeten liggen. Lopen ze over twee blokken, dan volgt er niets.',
      'Het patroon bij het verkeerde cijfer lezen. Elk cijfer wordt apart gecontroleerd, één voor één.',
      'Het patroon overslaan omdat de vakjes niet naast elkaar liggen. Blok-lijnreductie werkt ook als de vakjes elkaar niet raken.',
    ],
    tips: [
      'Kies een rij of kolom en een cijfer en vraag hoeveel vakjes van de lijn het nog kunnen hebben. Twee of drie vakjes is de ideale situatie.',
      'Liggen die vakjes allemaal in één blok, dan is het patroon er. Noteer welke vakjes van het blok niet op de lijn liggen.',
      'Loop de lijnen langs die door een blok met veel notities lopen. Een druk blok wordt vaak door een lijn verkleind.',
    ],
    faq: [
      {
        question: 'Wat is blok-lijnreductie in sudoku?',
        answer:
          'Het is een techniek waarbij alle kandidaten van een cijfer in een rij of kolom in één blok liggen. Dat blok is dan de enige plek waar de lijn het cijfer kwijt kan, dus het cijfer wordt uit de rest van het blok geschrapt.',
      },
      {
        question: 'Is blok-lijnreductie hetzelfde als een wijzend paar?',
        answer:
          'Nee, maar ze zijn nauw verwant. Een wijzend paar schrapt een cijfer uit een lijn buiten een blok. Blok-lijnreductie schrapt een cijfer uit een blok buiten een lijn. Sommige gidsen noemen beide “vergrendelde kandidaten” (“locked candidates”).',
      },
      {
        question: 'Hoe onthoud ik welke kant het op gaat?',
        answer:
          'Vraag je af welke eenheid het cijfer beperkt. Beperkt een blok het tot een lijn, schrap het dan uit de rest van de lijn. Beperkt een lijn het tot een blok, schrap het dan uit de rest van het blok.',
      },
      {
        question: 'Waarom komt deze techniek voor in gemiddelde puzzels?',
        answer:
          'Ze vraagt om notities en wat zoekwerk, maar steeds om één cijfer en zonder overeenkomende paren. Daarmee zit ze een stap boven singles en een stap onder paren van vakjes met identieke kandidaten, en daar plaatsen wij haar ook in onze moeilijkheidsladder.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Verborgen Paar Sudoku: Zo Werkt Het',
    description: 'Zo vind je een verborgen paar in sudoku: twee cijfers die in een eenheid maar in twee vakjes passen. Met een uitgewerkt voorbeeld en veelgemaakte fouten.',
    h1: 'Verborgen paar in sudoku',
    definition:
      'Een verborgen paar zijn twee cijfers die in een rij, kolom of blok alleen in dezelfde twee vakjes kunnen staan. Die twee vakjes moeten die twee cijfers bevatten, dus elke andere kandidaat erin kan worden geschrapt. Het heet verborgen omdat het paar in de twee vakjes tussen andere kandidaten schuilgaat.',
    whenToUse: [
      'Je hebt notities op het bord en er zijn geen singles, wijzende paren of naakte paren meer.',
      'Twee cijfers staan in een eenheid in de notities van maar twee vakjes, terwijl die vakjes ook andere cijfers tonen.',
      'Een eenheid heeft een handvol lege vakjes en een paar cijfers die steeds op dezelfde plekken lijken terug te komen.',
      'Je vermoedt een naakt paar maar vindt geen identieke vakjes.',
    ],
    spot: [
      'Kies een rij, kolom of blok met meerdere lege vakjes en vul alle kandidaten in.',
      'Tel voor elk cijfer dat in de eenheid ontbreekt in hoeveel vakjes van de eenheid het nog als kandidaat staat.',
      'Zoek twee cijfers die elk in precies twee vakjes voorkomen, en wel in dezelfde twee vakjes.',
      'Schrap in die twee vakjes elke kandidaat behalve de twee cijfers van het paar.',
      'Zoek in de vakjes die nu minder kandidaten hebben naar nieuwe singles of paren.',
    ],
    why: [
      'De eenheid heeft van elk van de twee cijfers één exemplaar nodig, en elk cijfer heeft alleen dezelfde twee vakjes om in te staan. Het ene vakje neemt het ene cijfer en het andere vakje het andere.',
      'Beide vakjes zijn dus vergeven. Wat ze verder nog noemen kan daar nooit worden geplaatst, dus die extra kandidaten kunnen worden geschrapt.',
      'Verborgen paren zijn het spiegelbeeld van naakte paren, en in een eenheid met weinig lege vakjes vullen de twee beelden elkaar aan. Heeft de eenheid zes lege vakjes, dan komt een verborgen paar daarin overeen met een naakt viertal in de andere vier, en daarom is de verborgen vorm in een drukke eenheid vaak makkelijker te zien.',
      'Onze moeilijke puzzels zijn de eersten die deze techniek nodig hebben, want ze vraagt om volledige notities en bewust tellen. Oefenen op de oefenposities is de snelste manier om te leren hoe een verborgen paar er in echte notities uitziet.',
    ],
    facts: { cells: '2 vakjes in één rij, kolom of blok', effect: 'Schrapt de andere kandidaten uit die 2 vakjes' },
    compare:
      'Een naakt paar schrapt zijn twee cijfers uit de andere vakjes van de eenheid. Een verborgen paar doet het omgekeerde en schrapt alles behalve het paar uit zijn eigen twee vakjes. Een naakt paar is makkelijk te zien zodra de notities erin staan; bij een verborgen paar moet je tellen in hoeveel vakjes elk cijfer voorkomt.',
    mistakes: [
      'Een verborgen paar verwarren met een naakt paar. Controleer welke vakjes extra kandidaten hebben voordat je beslist waar je cijfers schrapt.',
      'Twee cijfers accepteren die maar één vakje delen. Beide cijfers moeten tot dezelfde twee vakjes beperkt zijn.',
      'De cijfers van het paar uit de rest van de eenheid schrappen. De eliminatie vindt plaats binnen de twee vakjes van het paar.',
      'Vakjes tellen op basis van verouderde notities. Eén verouderde kandidaat kan het patroon breken of een nepvariant verzinnen.',
    ],
    tips: [
      'Tel, in plaats van alleen te kijken. Tel voor elk cijfer dat in een eenheid ontbreekt in hoeveel vakjes het nog staat, en zoek cijfers die in precies twee vakjes voorkomen.',
      'Twee van zulke cijfers die dezelfde twee vakjes delen vormen het paar. Schrijf ze op voordat je gaat schrappen.',
      'Draai het probleem om als je vastzit: een naakt paar in de andere vakjes van de eenheid betekent vaak een verborgen paar in de eigen vakjes van het paar.',
    ],
    faq: [
      {
        question: 'Hoe verschilt een verborgen paar van een naakt paar?',
        answer:
          'Bij een naakt paar tonen de twee vakjes maar twee kandidaten en schrap je die cijfers elders. Bij een verborgen paar tonen de twee vakjes ook extra kandidaten, en schrap je die extra’s. Verborgen paren zijn de omgekeerde blik op dezelfde logica.',
      },
      {
        question: 'Bestaat er een verborgen single, paar en drietal?',
        answer:
          'Ja. Verborgen deelverzamelingen bestaan in maat één, twee, drie en vier. Een verborgen single is het geval van maat één, en een verborgen paar vraagt om twee cijfers die tot twee vakjes beperkt zijn. Onze gidsen behandelen de verborgen single en het verborgen paar, en de naakte single, het naakte paar en het naakte drietal.',
      },
      {
        question: 'Waarom is een verborgen paar moeilijker dan een naakt paar?',
        answer:
          'De vakjes van een naakt paar zien er op het eerste gezicht identiek uit. De vakjes van een verborgen paar hebben ook andere cijfers, dus je moet tellen waar elk cijfer kan staan. Dat extra tellen is waarom we het een stap hoger beoordelen.',
      },
      {
        question: 'Kan een verborgen paar in een blok, een rij en een kolom voorkomen?',
        answer:
          'Het hoort bij elke eenheid die beide vakjes bevat. Delen de twee vakjes een rij en een blok, dan geldt het patroon in beide eenheden, en beide manieren van kijken vinden het.',
      },
    ],
  },
  'naked-triple': {
    title: 'Naakt Drietal Sudoku Uitgelegd',
    description: 'Wat een naakt drietal in sudoku is: drie vakjes die samen drie kandidaten delen. Leer hoe je er een ziet, met een uitgewerkt voorbeeld.',
    h1: 'Naakt drietal in sudoku',
    definition:
      'Een naakt drietal zijn drie vakjes in dezelfde rij, kolom of hetzelfde blok waarvan de kandidaten samen maar drie cijfers zijn. Die drie cijfers moeten die drie vakjes vullen, dus ze kunnen uit elk ander vakje van de eenheid worden geschrapt. De vakjes hoeven niet elk alle drie de cijfers te hebben.',
    whenToUse: [
      'Je hebt volledige notities op het bord en paren werken niet meer.',
      'Een eenheid bevat meerdere vakjes met elk twee of drie kandidaten uit een kleine set cijfers.',
      'Drie vakjes in een eenheid noemen samen in al hun notities maar drie verschillende cijfers.',
      'Je hebt een eliminatie nodig in een drukke eenheid met weinig lege vakjes.',
    ],
    spot: [
      'Kies een eenheid met minstens vijf lege vakjes en vul alle kandidaten in.',
      'Maak een lijstje van de vakjes met twee of drie kandidaten.',
      'Zoek drie van die vakjes waarvan de kandidaten samen maar drie verschillende cijfers zijn, bijvoorbeeld 1/4, 4/7 en 1/4/7.',
      'Schrap die drie cijfers uit elk ander vakje van de eenheid.',
      'Zoek in de aangepaste vakjes naar singles of andere patronen.',
    ],
    why: [
      'Drie vakjes die samen maar drie cijfers kunnen hebben, gebruiken ze alle drie op. Er is geen reservecijfer, dus elk cijfer komt in een van de drie vakjes terecht.',
      'De eenheid heeft van elk van die cijfers één exemplaar nodig, en het drietal heeft ze alle drie opgeëist. Andere vakjes van de eenheid kunnen er geen van hebben.',
      'Het naakte drietal is het punt waarop patronen in potloodnotities niet langer vanzelfsprekend zijn. Je kunt niet meer zoeken naar twee identieke vakjes; je moet meerdere vakjes vergelijken en zien dat hun notities uit een kleine gedeelde voorraad komen.',
      'Het is ook de minst voorkomende van de deelverzameling-technieken in onze bibliotheek. De meeste puzzels die eliminatie nodig hebben, gebruiken paren en kruispunten, en het drietal verschijnt alleen als een puzzel erop is gebouwd.',
    ],
    facts: { cells: '3 vakjes in één rij, kolom of blok', effect: 'Schrapt 3 cijfers uit de rest van de eenheid' },
    compare:
      'Een naakt drietal is de versie met drie vakjes van een naakt paar. Het is moeilijker, omdat de vakjes niet hoeven overeen te komen: 1/4, 4/7 en 1/4/7 vormen een drietal ook al zijn er geen twee vakjes identiek. Die losse vorm maakt drietallen makkelijk te missen.',
    mistakes: [
      'Eisen dat elk vakje alle drie de cijfers heeft. Een geldig drietal vraagt alleen dat de kandidaten samen drie cijfers zijn.',
      'Vier cijfers over de drie vakjes accepteren. De vereniging moet precies drie cijfers zijn.',
      'Vakjes van de eenheid vergeten die buiten het drietal liggen. De eliminatie geldt voor ze allemaal.',
      'Zoeken in een eenheid die bijna leeg is. Drietallen zijn praktisch als meerdere vakjes al weinig kandidaten hebben.',
    ],
    tips: [
      'Zoek vakjes met twee of drie kandidaten en groepeer die uit dezelfde drie cijfers putten.',
      'Schrijf de drie cijfers op papier op als dat nodig is. Een drietal raak je in je hoofd makkelijk kwijt.',
      'Controleer eenheden met vijf of meer lege vakjes. Een eenheid met vier lege vakjes verbergt eerder een paar of een single.',
    ],
    faq: [
      {
        question: 'Moet elk vakje in een naakt drietal drie kandidaten hebben?',
        answer:
          'Nee. Een vakje mag twee of drie kandidaten hebben zolang alle drie de vakjes samen maar drie verschillende cijfers gebruiken. Vakjes met 2/5, 5/9 en 2/9 vormen bijvoorbeeld een geldig drietal.',
      },
      {
        question: 'Hoe vaak komen naakte drietallen voor?',
        answer:
          'In onze bibliotheek zijn ze zeldzaam vergeleken met paren en singles. Het exacte aandeel puzzels dat er een gebruikt, staat in de tabel op deze pagina.',
      },
      {
        question: 'Wat is het verschil tussen een naakt drietal en een verborgen drietal?',
        answer:
          'Een naakt drietal zie je in de kandidaten van drie vakjes. Een verborgen drietal zijn drie cijfers die tot drie vakjes beperkt zijn die ook andere kandidaten hebben. Wij behandelen de naakte versie; het verborgen paar is de verborgen versie met twee vakjes.',
      },
      {
        question: 'Kan ik een naakt drietal vinden zonder notities?',
        answer:
          'In de praktijk niet. Het patroon vraagt om de kandidaten van meerdere vakjes tegelijk, dus schrijf ze op of gebruik automatische notities.',
      },
    ],
  },
  'x-wing': {
    title: 'X-wing Sudoku: Regels en Voorbeeld',
    description: 'Zo werkt de X-wing in sudoku: een rechthoek van één cijfer over twee rijen en twee kolommen. Met uitgewerkt voorbeeld, vergelijking met Swordfish en FAQ.',
    h1: 'X-wing in sudoku',
    definition:
      'Een X-wing is een patroon voor één cijfer over vier vakjes die een rechthoek vormen. Heeft het cijfer in elk van twee rijen maar twee mogelijke vakjes, en liggen die in dezelfde twee kolommen, dan moet het cijfer op tegenoverliggende hoeken staan. Het cijfer kan dan uit de rest van beide kolommen worden geschrapt.',
    whenToUse: [
      'Je hebt notities aan en de makkelijkere technieken vinden geen zetten meer.',
      'Eén cijfer staat in elk van twee rijen in maar twee vakjes, of in twee kolommen.',
      'De twee vakjes in de ene rij liggen in dezelfde kolommen als de twee vakjes in een andere rij.',
      'Je zit vast op een moeilijke puzzel en wilt een eliminatie die niet op paren van vakjes steunt.',
    ],
    spot: [
      'Kies een cijfer en bekijk de kandidaten ervan rij voor rij.',
      'Zoek een rij waarin het cijfer precies twee kandidaatvakjes heeft. Noteer hun kolommen.',
      'Zoek een tweede rij waarin het cijfer precies twee kandidaten heeft in diezelfde twee kolommen.',
      'De vier vakjes vormen een rechthoek. Schrap het cijfer uit elk ander vakje van die twee kolommen.',
      'Herhaal dit met kolommen als basislijnen, waarmee je het cijfer uit de rest van de twee rijen schrapt.',
    ],
    why: [
      'Elk van de twee basisrijen heeft één exemplaar van het cijfer nodig, geplaatst in een van zijn twee vakjes. Er zijn maar twee manieren om dat te doen zonder twee exemplaren in dezelfde kolom te zetten: het cijfer staat op de ene diagonaal van de rechthoek of op de andere.',
      'Hoe dan ook krijgen beide kolommen hun exemplaar van het cijfer uit de rechthoek. Geen ander vakje in die kolommen kan het hebben, dus die kandidaten worden geschrapt.',
      'De X-wing is de eerste techniek die over het hele raster werkt in plaats van binnen één eenheid. De twee rijen kunnen ver uit elkaar liggen en de vakjes hoeven elkaar niet te raken, en daarom is hij moeilijk te zien op het bord en makkelijk te vinden door kandidaten op te lijsten.',
      'Hij is ook de ingang tot de familie van fish-patronen. Zodra een X-wing logisch is, is de Swordfish hetzelfde idee met drie lijnen, en de jellyfish met vier.',
    ],
    facts: { cells: '4 vakjes in 2 rijen en 2 kolommen', effect: 'Schrapt 1 cijfer uit de rest van 2 lijnen' },
    compare:
      'Een X-wing is een Swordfish van maat twee. Een Swordfish gebruikt drie rijen en drie kolommen in plaats van twee, en zijn rijen kunnen elk twee of drie kandidaten hebben. Hij schrapt meer kandidaten als hij van toepassing is, maar is veel moeilijker te zien en komt veel minder vaak voor.',
    mistakes: [
      'Rijen gebruiken met drie kandidaten. Elke basisrij moet precies twee kandidaten voor het cijfer hebben.',
      'Kolommen gebruiken die niet overeenkomen. Beide rijen moeten hun twee kandidaten in dezelfde twee kolommen hebben.',
      'Het cijfer uit de eigen vakjes van de rechthoek schrappen. De eliminatie geldt voor de andere vakjes van de twee kolommen.',
      'De omgedraaide versie vergeten. Hetzelfde patroon werkt met kolommen als basislijnen en rijen als dekkingslijnen.',
    ],
    tips: [
      'Kies het cijfer met de minste kandidaten op het bord. Fish-patronen zie je het makkelijkst bij cijfers die bijna helemaal zijn geplaatst.',
      'Maak voor dat cijfer een lijstje van de rijen waarin het precies twee kandidaten heeft. Gebruiken twee van die rijen dezelfde twee kolommen, dan heb je een X-wing.',
      'Doe hetzelfde met kolommen. Het patroon is symmetrisch, dus het loont om beide richtingen te controleren.',
    ],
    faq: [
      {
        question: 'Wat is een X-wing in sudoku?',
        answer:
          'Een X-wing is een rechthoek van vier vakjes waarin één cijfer in elk van twee rijen maar in twee vakjes kan staan, en die vakjes dezelfde twee kolommen delen. Het cijfer moet op tegenoverliggende hoeken staan, dus het wordt uit de rest van beide kolommen geschrapt.',
      },
      {
        question: 'Waarom heet het een X-wing?',
        answer:
          'Verbind je de twee mogelijke diagonalen van de rechthoek, dan vormen ze een X. Het cijfer staat op precies een van de twee diagonalen.',
      },
      {
        question: 'Werkt een X-wing ook met kolommen in plaats van rijen?',
        answer:
          'Ja. Heeft het cijfer in elk van twee kolommen twee kandidaten en delen die twee rijen, dan wordt het cijfer uit de rest van die twee rijen geschrapt.',
      },
      {
        question: 'Wat is het verschil tussen een X-wing en een Swordfish?',
        answer:
          'Een X-wing gebruikt twee rijen en twee kolommen. Een Swordfish gebruikt drie rijen en drie kolommen. De logica is gelijk, maar een Swordfish is zeldzamer en moeilijker te zien.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-wing Sudoku: Zo Vind Je Hem',
    description: 'Zo werkt de XY-wing in sudoku: een draaipunt en twee tangen die een gedeeld cijfer uit beeld dwingen. Met uitgewerkt voorbeeld en vakjesnamen.',
    h1: 'XY-wing in sudoku',
    definition:
      'Een XY-wing gebruikt drie vakjes die elk precies twee kandidaten hebben: een draaipunt met de cijfers X en Y, en twee tangen die het draaipunt zien en X met Z en Y met Z bevatten. Een van de tangen moet Z zijn, dus Z kan worden geschrapt uit elk vakje dat beide tangen ziet.',
    whenToUse: [
      'Je hebt volledige notities en veel vakjes met precies twee kandidaten.',
      'Singles, paren en fish-patronen werken niet meer.',
      'Een vakje met twee kandidaten ziet twee andere vakjes met twee kandidaten die elk één cijfer met hem delen.',
      'Je wilt een eliminatie die over verschillende eenheden werkt in plaats van binnen één rij, kolom of blok.',
    ],
    spot: [
      'Maak een lijstje van de vakjes met precies twee kandidaten, ook wel bivalue-vakjes genoemd.',
      'Kies er een als draaipunt, met de kandidaten X en Y.',
      'Zoek een vakje dat het draaipunt ziet en X en Z bevat, en een ander dat het draaipunt ziet en Y en Z bevat, met dezelfde Z.',
      'Zoek vakjes die beide tangen zien en Z als kandidaat hebben.',
      'Schrap Z uit die vakjes. Zijn die er niet, probeer dan een ander draaipunt.',
    ],
    why: [
      'Het draaipunt is X of Y. Is het X, dan kan de tang met X en Z geen X zijn, dus wordt die Z. Is het Y, dan kan de andere tang geen Y zijn, dus wordt die Z.',
      'In beide gevallen is een van de tangen Z. Een vakje dat beide tangen ziet, ziet die Z hoe het draaipunt ook valt, dus het kan geen Z zijn.',
      'De XY-wing is een redenering met drie schakels: het draaipunt is het ene cijfer of het andere, en beide keuzes dwingen hetzelfde cijfer in een van de tangen. Het is het eenvoudigste patroon waarbij je moet denken in wat op elke tak waar moet zijn.',
      'In onze bibliotheek is de XY-wing de techniek die expertpuzzels het meest van moeilijke puzzels scheidt. Snel vakjes met twee kandidaten leren vinden loont ver buiten dit ene patroon.',
    ],
    facts: { cells: '3 vakjes: een draaipunt en 2 tangen', effect: 'Schrapt 1 cijfer uit vakjes die beide tangen zien' },
    compare:
      'Een X-wing is opgebouwd uit één cijfer dat over een rechthoek wordt herhaald. Een XY-wing is opgebouwd uit drie verschillende cijfers over drie vakjes, en de vakjes hoeven geen rechthoek te vormen of een eenheid te delen. Hij heeft alleen vakjes met twee kandidaten nodig, waardoor hij met volledige notities makkelijker te vinden is dan een fish-patroon.',
    mistakes: [
      'Tangen kiezen die het draaipunt niet zien. Elke tang moet een rij, kolom of blok met het draaipunt delen.',
      'Tangen gebruiken met verschillende Z-cijfers. Beide tangen moeten hetzelfde derde cijfer delen.',
      'Z schrappen uit vakjes die maar één tang zien. Een vakje moet beide tangen zien om Z kwijt te raken.',
      'Een vakje met drie kandidaten als draaipunt of tang gebruiken. Alle drie de vakjes moeten twee kandidaten hebben.',
    ],
    tips: [
      'Markeer elk vakje met precies twee kandidaten. Gebruik je automatische notities, dan zijn dit de vakjes met twee kleine cijfers.',
      'Kijk bij elk van die vakjes naar de vakjes met twee kandidaten die het ziet. Een goed draaipunt ziet twee partners die elk één cijfer met hem delen en hetzelfde derde cijfer hebben.',
      'Controleer de vakjes die beide tangen zien. Alleen die raken het gedeelde cijfer kwijt.',
    ],
    faq: [
      {
        question: 'Wat is een XY-wing in sudoku?',
        answer:
          'Het is een patroon met drie vakjes: een draaipunt en twee tangen, allemaal met twee kandidaten. Het draaipunt heeft X en Y, de ene tang heeft X en Z en de andere heeft Y en Z. Een van de tangen moet Z zijn, dus Z wordt geschrapt uit vakjes die beide zien.',
      },
      {
        question: 'Wat is een XYZ-wing?',
        answer:
          'Een XYZ-wing is een variant waarin het draaipunt drie kandidaten heeft, X, Y en Z, en de tangen X met Z en Y met Z hebben. Z wordt geschrapt uit vakjes die het draaipunt en beide tangen zien. Onze hints en puzzelbeoordelingen gebruiken alleen de XY-wing, en elke puzzel hier is zonder XYZ-wing op te lossen.',
      },
      {
        question: 'Moet een XY-wing een rechthoek vormen?',
        answer:
          'Nee. De drie vakjes hoeven elkaar alleen te zien in het patroon van draaipunt naar tang. Ze kunnen in verschillende rijen, kolommen en blokken liggen.',
      },
      {
        question: 'Waarom is de XY-wing een experttechniek?',
        answer:
          'Hij vraagt dat je drie verschillende cijfers over drie vakjes in verschillende eenheden bijhoudt. Hij volgt niet één rij of kolom, en valt daardoor moeilijker op. Onze expertpuzzels zijn de puzzels die hem nodig hebben.',
      },
    ],
  },
  swordfish: {
    title: 'Swordfish Sudoku: Regels en Voorbeeld',
    description: 'De Swordfish in sudoku uitgelegd: één cijfer over drie rijen en drie kolommen. Met uitgewerkt voorbeeld, vergelijking met de X-wing en veelgestelde vragen.',
    h1: 'Swordfish in sudoku',
    definition:
      'Een Swordfish is een patroon voor één cijfer over drie rijen en drie kolommen. Heeft het cijfer in elk van drie rijen maar twee of drie mogelijke vakjes, en vallen al die vakjes in dezelfde drie kolommen, dan kan het cijfer uit de rest van die kolommen worden geschrapt. Het breidt de X-wing uit van twee naar drie lijnen.',
    whenToUse: [
      'Je hebt notities op het bord en zoeken naar een X-wing heeft niets opgeleverd.',
      'Eén cijfer heeft in elk van drie rijen twee of drie kandidaatvakjes.',
      'De kandidaatvakjes van die drie rijen vallen samen in maar drie kolommen.',
      'Je werkt aan een expertpuzzel en elke eenvoudigere techniek werkt niet meer.',
    ],
    spot: [
      'Kies een cijfer en maak per rij een lijstje van de kolommen van zijn kandidaten.',
      'Selecteer rijen waarin het cijfer twee of drie kandidaten heeft.',
      'Zoek drie van zulke rijen waarvan de kandidaten samen in maar drie kolommen vallen.',
      'Schrap het cijfer uit elk ander vakje van die drie kolommen.',
      'Herhaal dit met kolommen als basislijnen, waarmee je het cijfer uit de rest van de drie rijen schrapt.',
    ],
    why: [
      'Elk van de drie rijen heeft een exemplaar van het cijfer nodig, en de enige plekken die overblijven liggen in drie kolommen. Drie rijen moeten alle drie de kolommen precies één keer gebruiken, zonder een kolom te delen, want een kolom kan maar één exemplaar van het cijfer hebben.',
      'De drie kolommen krijgen hun exemplaren van het cijfer dus uit deze drie rijen. Geen ander vakje in die kolommen kan het cijfer hebben.',
      'De Swordfish is in de praktijk zeldzaam: in onze bibliotheek is hij de minst voorkomende van de tien technieken, en alleen expertpuzzels gebruiken hem.',
      'De redenering is dezelfde als bij de X-wing: de basislijnen gebruiken de dekkingslijnen op, dus niets anders in de dekkingslijnen kan het cijfer hebben. Als dat klopt, is de grotere maat alleen meer administratie.',
    ],
    facts: { cells: '6–9 vakjes in 3 rijen en 3 kolommen', effect: 'Schrapt 1 cijfer uit de rest van 3 lijnen' },
    compare:
      'Een Swordfish is de versie met drie lijnen van een X-wing. De logica is identiek, maar de rijen kunnen elk twee of drie kandidaten hebben en hoeven geen nette rechthoek te vormen, dus het patroon is veel moeilijker te zien. Hij komt veel minder vaak voor, en als hij er is, kan hij meerdere kandidaten tegelijk schrappen.',
    mistakes: [
      'Eisen dat elke rij drie kandidaten heeft. Rijen met twee of drie kandidaten werken allebei, zolang de vereniging van de kolommen drie is.',
      'Vier kolommen tellen. Verspreiden de kandidaten zich over vier kolommen, dan is er geen Swordfish.',
      'Het cijfer uit de vakjes van het patroon zelf schrappen. De eliminatie geldt voor de andere vakjes van de drie kolommen.',
      'Ernaar zoeken voordat je op X-wings hebt gecontroleerd, die makkelijker en gewoner zijn.',
    ],
    tips: [
      'Controleer eerst op een X-wing. Veel standen die op een Swordfish lijken, bevatten een kleiner fish-patroon dat makkelijker toe te passen is.',
      'Maak voor één cijfer per rij een lijstje van de kandidaatkolommen en zoek drie rijen waarvan de kolommen samen maar drie kolommen beslaan.',
      'Denk eraan dat de rijen elk twee of drie kandidaten kunnen hebben. Een Swordfish hoeft niet alle negen vakjes te gebruiken.',
    ],
    faq: [
      {
        question: 'Wat is een Swordfish in sudoku?',
        answer:
          'Een Swordfish is een fish-patroon voor één cijfer. Staat het cijfer in drie rijen alleen in dezelfde drie kolommen, dan kan het uit de rest van die kolommen worden geschrapt. Hetzelfde patroon werkt met kolommen als basis en rijen als dekking.',
      },
      {
        question: 'Hoe verschilt een Swordfish van een X-wing?',
        answer:
          'Een X-wing gebruikt twee rijen en twee kolommen. Een Swordfish gebruikt drie rijen en drie kolommen. De logica is dezelfde, maar de Swordfish is groter, zeldzamer en moeilijker te zien.',
      },
      {
        question: 'Waarom heet het een Swordfish?',
        answer:
          'De naam komt uit de familie van fish-patronen in de sudokutheorie. Het patroon van maat twee is de X-wing, maat drie is de Swordfish (zwaardvis) en maat vier is de jellyfish.',
      },
      {
        question: 'Hoe zeldzaam is de Swordfish in onze puzzels?',
        answer:
          'Hij is de zeldzaamste van onze tien technieken. De tabel op deze pagina laat precies zien hoeveel puzzels op elk niveau hem gebruiken, geteld uit de puzzelbibliotheek.',
      },
    ],
  },
};
