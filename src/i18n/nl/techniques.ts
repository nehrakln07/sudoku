export const techniques = {
  'naked-single': {
    name: 'Naakte single',
    summary: 'Een vakje waar nog maar één cijfer in past.',
    title: 'Naakte Single – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer de naakte single, de eerste sudokutechniek: zo zie je een vakje met maar één mogelijk cijfer, met diagram en tips.',
    intro: [
      'Een naakte single (in het Engels “naked single”, bij ons ook wel enige kandidaat) is een leeg vakje met nog maar één kandidaat. Alle andere cijfers staan al in de rij, kolom of het blok van het vakje, dus het cijfer dat overblijft moet daar komen.',
      'Het is de meest basale techniek in sudoku en degene die je vaker gebruikt dan welke andere ook.',
    ],
    steps: [
      'Kies een leeg vakje en maak een lijstje van de cijfers die al in de rij, kolom en het blok staan.',
      'Streep die cijfers weg uit 1 tot en met 9.',
      'Blijft er precies één cijfer over, schrijf het dan in.',
      'Vul eerst notities in als je het overzicht van een computer wilt: een vakje met één notitie is een naakte single.',
    ],
    example: {
      label: 'Sudokuraster waarin het middelste vakje alle cijfers ziet behalve de 7',
      caption: 'Het gemarkeerde vakje ziet 1, 2 en 8 in zijn rij, 3 en 4 in zijn kolom en 5, 6 en 9 in zijn blok. Alleen de 7 blijft over.',
    },
    tips: [
      'Begin bij vakjes waar de rij, kolom en het blok bijna vol zijn.',
      'Kijk na elke zet naar de buren van dat vakje: elk van hen kan net een naakte single zijn geworden.',
    ],
  },
  'hidden-single': {
    name: 'Verborgen single',
    summary: 'Een cijfer dat in een rij, kolom of blok maar één mogelijk vakje heeft.',
    title: 'Verborgen Single – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer de verborgen single: zo vind je het ene vakje waar een cijfer in een rij, kolom of blok kan staan, met diagram en tips.',
    intro: [
      'Een verborgen single (“hidden single”) is een cijfer dat in een rij, kolom of blok maar in één vakje past, ook al heeft dat vakje misschien nog meer kandidaten. Het cijfer zit verborgen tussen de andere notities.',
      'Verborgen singles zijn de tweede basistechniek en ontgrendelen de meeste makkelijke puzzels.',
    ],
    steps: [
      'Kies een cijfer en kijk naar een blok, rij of kolom waar het nog niet in staat.',
      'Streep elk vakje door dat dat cijfer al ziet in zijn rij of kolom.',
      'Blijft er maar één leeg vakje over, dan komt het cijfer daar.',
      'Herhaal dit voor de andere cijfers en eenheden.',
    ],
    example: {
      label: 'Sudokuraster waarin alleen het vakje rechtsonder in het blok linksboven een 5 kan bevatten',
      caption: 'Vier vijven blokkeren elk vakje van het blok linksboven behalve het gemarkeerde, dus de 5 moet daar komen.',
    },
    tips: [
      'Kijk eerst naar blokken. Drie of vier exemplaren van een cijfer laten vaak maar één open plek in een blok over.',
      'Gebruik notities. Een cijfer dat binnen een eenheid in de notities van maar één vakje staat, is een verborgen single.',
    ],
  },
  'naked-pair': {
    name: 'Naakt paar',
    summary: 'Twee vakjes in een eenheid met dezelfde twee kandidaten.',
    title: 'Naakt Paar – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer het naakte paar: zo laten twee vakjes met dezelfde twee kandidaten je die cijfers elders in de eenheid schrappen.',
    intro: [
      'Een naakt paar (“naked pair”) zijn twee vakjes in dezelfde rij, kolom of hetzelfde blok die allebei precies dezelfde twee kandidaten hebben. Die twee cijfers moeten in die twee vakjes komen, dus ze kunnen nergens anders in de eenheid staan.',
      'Je kunt beide cijfers dus schrappen uit de notities van alle andere vakjes in die eenheid.',
    ],
    steps: [
      'Vul de notities in voor een rij, kolom of blok.',
      'Zoek twee vakjes die allebei dezelfde twee cijfers hebben en verder niets.',
      'Schrap die twee cijfers uit alle andere vakjes van de eenheid.',
      'Kijk of er nu een vakje met één kandidaat over is.',
    ],
    example: {
      label: 'Bovenste rij met twee vakjes met de kandidaten 2 en 7 en een derde vakje met 2, 5 en 7',
      caption: 'Twee vakjes delen de kandidaten 2 en 7. Het derde vakje verliest beide, waardoor een 5 overblijft.',
    },
    tips: [
      'Paren zie je het makkelijkst in eenheden met weinig lege vakjes.',
      'Hetzelfde idee werkt voor een naakt drietal, dat in een aparte gids staat.',
    ],
  },
  'pointing-pair': {
    name: 'Wijzend paar',
    summary: 'Een cijfer dat binnen een blok tot één rij of kolom beperkt is.',
    title: 'Wijzend Paar – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer wijzende paren en drietallen: is een cijfer in een blok tot één lijn beperkt, dan schrap je het uit de rest van die lijn.',
    intro: [
      'Een wijzend paar (“pointing pair”) ontstaat als alle kandidaten van een cijfer binnen een blok op één rij of één kolom liggen. Het cijfer moet binnen het blok op die lijn komen, dus het kan niet in dezelfde lijn buiten het blok staan.',
      'Hetzelfde patroon met drie vakjes heet een wijzend drietal en werkt op dezelfde manier.',
    ],
    steps: [
      'Kies een blok en een cijfer dat er nog niet in staat.',
      'Controleer of alle kandidaten ervan in het blok één rij of kolom delen.',
      'Is dat zo, schrap het cijfer dan uit de andere vakjes van die rij of kolom buiten het blok.',
      'Zoek naar singles die nu zichtbaar worden.',
    ],
    example: {
      label: 'Blok linksboven waarin het cijfer 6 alleen in de bovenste rij kan staan, met de 6 elders in die rij doorgestreept',
      caption: 'In het blok past een 6 alleen in de eerste rij. De 6 wordt daarom uit de rest van die rij geschrapt.',
    },
    tips: [
      'Kijk naar blokken waar twee rijen door hetzelfde cijfer geblokkeerd zijn.',
      'Blok-lijnreductie is het spiegelbeeld van deze techniek.',
    ],
  },
  'box-line-reduction': {
    name: 'Blok-lijnreductie',
    summary: 'Een cijfer in een rij of kolom dat tot één blok beperkt is.',
    title: 'Blok-lijnreductie – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer blok-lijnreductie: is een cijfer in een rij of kolom tot één blok beperkt, dan schrap je het uit de rest van dat blok.',
    intro: [
      'Blok-lijnreductie (“box-line reduction”, ook wel “claiming” genoemd) werkt in de tegenovergestelde richting van een wijzend paar. Liggen alle kandidaten voor een cijfer in een rij of kolom binnen één blok, dan moet dat cijfer in dat blok staan, en kan het uit de andere vakjes van het blok worden geschrapt.',
    ],
    steps: [
      'Kies een rij of kolom en een cijfer dat er nog niet in staat.',
      'Controleer of alle kandidaatvakjes ervan in één blok liggen.',
      'Is dat zo, schrap het cijfer dan uit de vakjes van het blok die buiten de lijn liggen.',
      'Zoek naar singles die daardoor verschijnen.',
    ],
    example: {
      label: 'Bovenste rij waarin het cijfer 4 alleen in het eerste blok kan staan, met de 4 doorgestreept in andere vakjes van dat blok',
      caption: 'In de bovenste rij past een 4 alleen in het eerste blok. Andere vakjes van dat blok kunnen geen 4 zijn.',
    },
    tips: [
      'Rijen en kolommen die bijna vol zijn, zijn de beste plekken om te zoeken.',
      'Wijzende paren en blok-lijnreductie heten samen kruispunttechnieken.',
    ],
  },
  'hidden-pair': {
    name: 'Verborgen paar',
    summary: 'Twee cijfers die in een eenheid alleen in dezelfde twee vakjes passen.',
    title: 'Verborgen Paar – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer het verborgen paar: twee cijfers die in een eenheid maar in twee vakjes voorkomen, laten je alle andere kandidaten daar schrappen.',
    intro: [
      'Een verborgen paar (“hidden pair”) zijn twee cijfers die binnen één eenheid alleen in dezelfde twee vakjes kunnen staan. Die vakjes moeten die twee cijfers bevatten, dus elke andere kandidaat erin kan worden geschrapt.',
      'Het is het spiegelbeeld van een naakt paar: in plaats van twee vakjes met twee kandidaten zit het paar verborgen tussen extra kandidaten.',
    ],
    steps: [
      'Vul de notities in en kies een rij, kolom of blok.',
      'Zoek twee cijfers die allebei in precies dezelfde twee vakjes voorkomen.',
      'Schrap alle andere kandidaten uit die twee vakjes.',
      'Controleer het resultaat op singles en paren.',
    ],
    example: {
      label: 'Bovenste rij waarin de cijfers 3 en 8 maar in twee vakjes voorkomen, waarvan de andere kandidaten zijn doorgestreept',
      caption: 'De cijfers 3 en 8 komen maar in twee vakjes van de rij voor, dus die vakjes houden alleen 3 en 8.',
    },
    tips: [
      'Tel hoe vaak elk cijfer in een eenheid voorkomt. Een cijfer dat twee keer voorkomt, is een kandidaat voor een paar.',
      'Een verborgen paar is vaak makkelijker te vinden dan een naakt drietal.',
    ],
  },
  'naked-triple': {
    name: 'Naakt drietal',
    summary: 'Drie vakjes in een eenheid waarvan de kandidaten uit maar drie cijfers bestaan.',
    title: 'Naakt Drietal – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer het naakte drietal: drie vakjes die samen drie kandidaten delen, laten je die cijfers uit de rest van de eenheid schrappen.',
    intro: [
      'Een naakt drietal (“naked triple”) zijn drie vakjes in één eenheid waarvan de kandidaten samen maar drie cijfers zijn. Elk vakje hoeft niet alle drie te hebben. De vakjes kunnen bijvoorbeeld 1/5, 5/9 en 1/9 bevatten.',
      'Omdat drie vakjes de drie cijfers opmaken, kunnen die cijfers uit elk ander vakje van de eenheid worden geschrapt.',
    ],
    steps: [
      'Zoek drie vakjes in een eenheid die elk twee of drie kandidaten hebben.',
      'Controleer dat de kandidaten samen precies drie cijfers vormen.',
      'Schrap die drie cijfers uit elk ander vakje van de eenheid.',
      'Zoek naar singles die nu zijn ontstaan.',
    ],
    example: {
      label: 'Bovenste rij met drie vakjes met combinaties van 1, 5 en 9 en twee andere vakjes die die cijfers kwijtraken',
      caption: 'Drie vakjes gebruiken alleen de cijfers 1, 5 en 9. Die cijfers worden uit de andere vakjes van de rij geschrapt.',
    },
    tips: [
      'Sets als 12, 23 en 13 vormen net zo goed een drietal als 123, 123 en 123.',
      'Zoek altijd eerst naar een paar. Drietallen zijn zeldzamer.',
    ],
  },
  'x-wing': {
    name: 'X-wing',
    summary: 'Een rechthoek van één cijfer over twee rijen en twee kolommen.',
    title: 'X-wing – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer de X-wing: zo laat een cijfer dat in twee rijen tot dezelfde twee kolommen beperkt is je het uit de rest van die kolommen schrappen.',
    intro: [
      'De X-wing (de naam komt van het Engelse “X-wing”, naar de vorm van een ruimtejager, en is ook bij Nederlandse puzzelaars gangbaar) draait om één cijfer en vier vakjes die een rechthoek vormen. Kan het cijfer in twee rijen alleen in dezelfde twee kolommen staan, dan vult het twee tegenoverliggende hoeken van de rechthoek. Hoe dan ook krijgt elk van die kolommen het cijfer in een van beide rijen.',
      'Het cijfer kan dus uit elk ander vakje van die twee kolommen worden geschrapt. Dezelfde logica werkt met rijen en kolommen omgewisseld.',
    ],
    steps: [
      'Kies een cijfer en zoek twee rijen waarin het precies twee kandidaatvakjes heeft.',
      'Controleer dat beide rijen dezelfde twee kolommen gebruiken.',
      'Schrap het cijfer uit alle andere vakjes van die twee kolommen.',
      'Probeer hetzelfde met kolommen als basislijnen.',
    ],
    example: {
      label: 'Raster met een rechthoek van vier vakjes met kandidaat 6 en drie andere vakjes waarin de 6 is doorgestreept',
      caption: 'De 6 neemt in twee rijen dezelfde twee kolommen in, en vormt zo een X-wing. Alle andere zessen in die kolommen worden geschrapt.',
    },
    tips: [
      'Zet één cijfer in de notities over het hele raster voordat je gaat zoeken.',
      'Een X-wing is een Swordfish van formaat twee. De Swordfish breidt het idee uit naar drie rijen.',
    ],
  },
  'xy-wing': {
    name: 'XY-wing',
    summary: 'Een draaipuntvakje en twee tangvakjes die een gedeeld cijfer buiten beeld dwingen.',
    title: 'XY-wing – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer de XY-wing: een patroon van drie vakjes met elk twee kandidaten, waarmee je een cijfer schrapt uit vakjes die beide tangen zien.',
    intro: [
      'Een XY-wing (de Engelse naam is ook in het Nederlands gangbaar; “wing” betekent vleugel) gebruikt drie vakjes die elk precies twee kandidaten hebben. Het draaipunt bevat X en Y. Eén tang, die het draaipunt ziet, bevat X en Z. De andere tang, die het draaipunt ook ziet, bevat Y en Z.',
      'Welk cijfer het draaipunt ook krijgt, een van de tangen wordt Z. Elk vakje dat beide tangen ziet, kan dus geen Z zijn.',
    ],
    steps: [
      'Zoek een vakje met precies twee kandidaten, X en Y. Dat is het draaipunt.',
      'Zoek een tang die het draaipunt ziet en X en een nieuw cijfer Z bevat.',
      'Zoek een tweede tang die het draaipunt ziet en Y en Z bevat.',
      'Schrap Z uit elk vakje dat beide tangen ziet.',
    ],
    example: {
      label: 'Drie gemarkeerde vakjes met elk twee kandidaten en een vierde vakje waarin het cijfer 3 is doorgestreept',
      caption: 'Het draaipunt heeft 1 en 2, en de tangen hebben 1 en 3 en 2 en 3. Een vakje dat beide tangen ziet, kan geen 3 zijn.',
    },
    tips: [
      'Zoek eerst naar vakjes met twee kandidaten. Alleen die komen in aanmerking als draaipunt en tang.',
      'Controleer nauwkeurig dat beide tangen het draaipunt zien. Dat zien is de hele logica van het patroon.',
    ],
  },
  swordfish: {
    name: 'Swordfish',
    summary: 'Een X-wing uitgebreid naar drie rijen en drie kolommen.',
    title: 'Swordfish – Sudokutechniek Uitgelegd | Sudoku Haven',
    description: 'Leer de Swordfish: een patroon over drie rijen voor één cijfer waarmee je dat cijfer uit de rest van drie kolommen schrapt.',
    intro: [
      'Een Swordfish (Engels voor zwaardvis; de naam is zo ook bij Nederlandse puzzelaars bekend) breidt de X-wing uit naar drie lijnen. Neem voor één cijfer drie rijen waarin het cijfer twee of drie kandidaten heeft, allemaal binnen dezelfde drie kolommen. Het cijfer moet in elke rij één vakje innemen, dus het gebruikt alle drie de kolommen.',
      'Elke andere kandidaat voor dat cijfer in die kolommen kan worden geschrapt. Het patroon werkt ook met rijen en kolommen omgewisseld.',
    ],
    steps: [
      'Kies een cijfer en zoek drie rijen waarin het twee of drie kandidaatvakjes heeft.',
      'Controleer dat al die vakjes binnen dezelfde drie kolommen liggen.',
      'Schrap het cijfer uit elk ander vakje van die drie kolommen.',
      'Herhaal dit met kolommen als basislijnen.',
    ],
    example: {
      label: 'Raster met zes kandidaat-vieren over drie rijen en drie kolommen en drie andere vieren die zijn doorgestreept',
      caption: 'Drie rijen hebben de 4 alleen in dezelfde drie kolommen. Andere vieren in die kolommen kunnen worden geschrapt.',
    },
    tips: [
      'Niet elke rij heeft alle drie de kolommen nodig. Een rij kan er maar twee gebruiken.',
      'Kun je geen Swordfish vinden, zoek dan eerst naar een X-wing. Die komt veel vaker voor.',
    ],
  },
};
