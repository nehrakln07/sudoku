/**
 * Juridische pagina’s en contactpagina, plus de advertentie- en toestemmingsdelen van het privacybeleid.
 * `{email}` en `{site}` worden door de views ingevuld vanuit src/config.ts.
 */
export const legal = {
  /** Secties die na de secties over het apparaat aan het privacybeleid worden toegevoegd. */
  privacy: {
    sections: [
      {
        heading: 'Advertenties (Google AdSense)',
        paragraphs: [
          'Om de site gratis te houden tonen we advertenties van Google AdSense. Externe partijen, waaronder Google, gebruiken cookies om advertenties te tonen op basis van je eerdere bezoeken aan deze site en aan andere websites.',
          'Doordat Google advertentiecookies gebruikt, waaronder de DoubleClick DART-cookie, kunnen Google en zijn partners je advertenties tonen op basis van je bezoek aan deze site en aan andere sites op internet. Andere externe advertentienetwerken en leveranciers die via AdSense advertenties tonen, kunnen ook cookies plaatsen of identificatiegegevens uit je browser lezen. Wij hebben daar geen controle over, en hun eigen privacybeleid is van toepassing.',
          'Je kunt je afmelden voor gepersonaliseerde advertenties via de advertentie-instellingen van Google (adssettings.google.com) of via www.aboutads.info. Hoe Google gegevens gebruikt van sites die zijn diensten gebruiken, lees je op policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Advertenties (Adsterra)',
        paragraphs: [
          'Op sommige pagina’s tonen we ook advertenties van Adsterra, een advertentienetwerk. Adsterra en zijn partners kunnen cookies plaatsen of identificatiegegevens uit je browser lezen om advertenties te tonen en te meten. Wij hebben daar geen controle over, en hun eigen privacybeleid is van toepassing (zie adsterra.com/privacy-policy).',
          'Adsterra-advertenties worden alleen geladen voor bezoekers buiten Europa; in Europa alleen als de toestemmingsinstellingen van je browser dat toestaan. Het kindergedeelte laadt ze nooit. Sommige pagina’s bevatten ook een link met het label “Gesponsorde link”; die opent de pagina van een adverteerder alleen in een nieuw tabblad als je erop klikt.',
        ],
      },
      {
        heading: 'Analyse (Google Tag Manager)',
        paragraphs: [
          'We gebruiken Google Tag Manager om meettags te laden. Die registreren gebundeld gebruik, zoals welke pagina’s worden bekeken, het type apparaat en de globale regio. Google verwerkt deze gegevens volgens zijn eigen privacybeleid, en we gebruiken ze alleen om de site te verbeteren.',
        ],
      },
      {
        heading: 'Je toestemmingskeuzes',
        paragraphs: [
          'Als je je in de Europese Economische Ruimte, het Verenigd Koninkrijk of Zwitserland bevindt, vraagt een toestemmingsmelding om je akkoord voordat gepersonaliseerde advertenties of niet-essentiële cookies worden gebruikt. Je kunt je keuze op elk moment wijzigen via de privacyinstellingen die bij die melding horen, of door de cookies van deze site te wissen.',
        ],
      },
      {
        heading: 'Kinderen',
        paragraphs: [
          'Het onderdeel Kinderen van de site toont geen advertenties en laadt geen trackingtags. We verzamelen niet bewust persoonsgegevens van kinderen onder de 13 jaar.',
        ],
      },
      {
        heading: 'Je rechten en contact',
        paragraphs: [
          'Afhankelijk van waar je woont heb je misschien het recht om te vragen welke gegevens over jou zijn vastgelegd, om ze te laten corrigeren of verwijderen en om bezwaar te maken tegen het gebruik ervan. Omdat wij zelf geen persoonsgegevens bewaren, kun je verzoeken over advertentiegegevens het best via de links hierboven aan Google richten. Voor al het andere kun je mailen naar {email}.',
          'Als dit beleid verandert, wordt de nieuwe versie op deze pagina gepubliceerd met een nieuwe datum bij “Laatst bijgewerkt”.',
        ],
      },
    ],
  },

  terms: {
    title: 'Algemene voorwaarden | Sudoku Toki',
    description: 'De regels voor het gebruik van Sudoku Toki: persoonlijk gebruik, intellectueel eigendom, advertenties, geen garantie en hoe je contact opneemt.',
    h1: 'Algemene voorwaarden',
    updated: 'Laatst bijgewerkt: 1 december 2026',
    sections: [
      {
        heading: 'Akkoord met deze voorwaarden',
        paragraphs: ['Door {site} te gebruiken ga je akkoord met deze voorwaarden. Ga je niet akkoord, gebruik de site dan alsjeblieft niet.'],
      },
      {
        heading: 'De site gebruiken',
        paragraphs: [
          'De site is gratis voor persoonlijk, niet-commercieel gebruik. Kopieer de puzzelbibliotheek dus niet in bulk, verkoop hem niet door, overbelast de servers niet en probeer de werking van de site niet te verstoren. De insluitbare widget mag op andere websites worden gebruikt, zoals beschreven op de widgetpagina.',
        ],
      },
      {
        heading: 'Intellectueel eigendom',
        paragraphs: [
          'De teksten, gidsen, diagrammen, code en puzzelcollectie op deze site zijn van {site}. Je mag gerust naar elke pagina linken en korte stukken citeren met een link terug. Alles daarbuiten vereist onze schriftelijke toestemming.',
        ],
      },
      {
        heading: 'Advertenties en derden',
        paragraphs: [
          'De site toont advertenties van Google AdSense en Adsterra en kan linken naar andere websites. Wij hebben geen controle over content van derden, en een link of advertentie is geen aanbeveling. In het privacybeleid lees je hoe advertenties en cookies werken.',
        ],
      },
      {
        heading: 'Geen garantie',
        paragraphs: [
          'De site wordt geleverd “zoals hij is”. We doen ons best om hem correct en beschikbaar te houden, maar beloven niet dat hij ononderbroken of foutloos werkt. Je opgeslagen spellen en statistieken staan in je eigen browser en kunnen verloren gaan als je de gegevens ervan wist.',
        ],
      },
      {
        heading: 'Beperking van aansprakelijkheid',
        paragraphs: [
          'Voor zover de wet het toestaat is {site} niet aansprakelijk voor verlies of schade die voortkomt uit het gebruik van de site of uit het niet kunnen gebruiken ervan.',
        ],
      },
      {
        heading: 'Wijzigingen en contact',
        paragraphs: [
          'We kunnen deze voorwaarden van tijd tot tijd aanpassen. De datum hierboven toont de nieuwste versie, en als je de site blijft gebruiken, accepteer je die. Vragen over deze voorwaarden kun je sturen naar {email}.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Vrijwaring en disclaimer | Sudoku Toki',
    description: 'Belangrijke opmerkingen over Sudoku Toki: moeilijkheidsniveaus, juistheid van oplosser en hints, externe links en advertenties.',
    h1: 'Vrijwaring en disclaimer',
    updated: 'Laatst bijgewerkt: 1 december 2026',
    sections: [
      {
        heading: 'Voor plezier en om te leren',
        paragraphs: ['{site} is gemaakt voor de lol en om sudoku te leren. Het is geen professioneel advies van welke aard ook.'],
      },
      {
        heading: 'Moeilijkheidsniveaus, hints en de oplosser',
        paragraphs: [
          'Het niveau van een puzzel geeft aan welke oplostechnieken nodig zijn, niet hoe moeilijk hij voor jou aanvoelt. Hints, uitleg en resultaten van de oplosser worden automatisch gegenereerd. We controleren ze zorgvuldig, maar kunnen niet beloven dat ze foutloos zijn.',
        ],
      },
      {
        heading: 'Externe links',
        paragraphs: [
          'Sommige pagina’s linken naar andere websites. Wij zijn niet verantwoordelijk voor de inhoud van die sites of voor hoe ze met je gegevens omgaan, en een link betekent niet dat we ze aanbevelen.',
        ],
      },
      {
        heading: 'Advertenties',
        paragraphs: [
          'De advertenties op deze site worden getoond door Google, Adsterra en hun partners. Dat ze verschijnen is geen aanbeveling van een product of dienst, en wij kiezen niet welke advertenties je ziet.',
        ],
      },
      {
        heading: 'Vragen',
        paragraphs: ['Is iets hier onduidelijk, mail dan naar {email}.'],
      },
    ],
  },

  contact: {
    title: 'Contact met Sudoku Toki | Vragen en feedback',
    description: 'Neem contact op met Sudoku Toki: stuur per e-mail vragen, correcties, feedback op puzzels of privacyverzoeken.',
    h1: 'Neem contact op',
    lead: 'Vragen, correcties, ideeën en privacyverzoeken zijn allemaal welkom. {site} wordt gemaakt door een klein onafhankelijk team, en elk bericht wordt gelezen.',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: 'Waarover je kunt schrijven',
        paragraphs: [
          'Vertel ons over een puzzel die niet klopt, een hint die nergens op slaat, een vertaling die beter kan of een functie die je graag zou willen. Bij problemen met de site helpt het als je de naam van je browser en apparaat noemt, zodat we de oorzaak sneller vinden.',
        ],
      },
      {
        heading: 'Hoe snel we antwoorden',
        paragraphs: ['We proberen binnen drie werkdagen te antwoorden.'],
      },
      {
        heading: 'Privacy- en advertentieverzoeken',
        paragraphs: [
          'We houden geen accounts en geen persoonlijke profielen bij. Heb je vragen over je gegevens of over de advertenties die je ziet, lees dan eerst het privacybeleid en mail ons als je dan nog hulp nodig hebt.',
        ],
      },
    ],
    issues: 'Liever publiekelijk een probleem melden? Dan kun je op onze projectpagina {link}.',
    issuesLink: 'een issue openen',
  },
};
