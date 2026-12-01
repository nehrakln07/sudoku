/**
 * Rozbudowane poradniki: centrum strategii, dziesięć poradników technik, strony zasad i solvera,
 * słownik, objaśnienie poziomów trudności oraz dodatki do strony O nas i innych stron.
 *
 * Liczb nigdy się tu nie wpisuje. Wszystko, co jest liczone (ile łamigłówek wymaga danej techniki,
 * ile cyfr danych ma poziom, przykładowe plansze), jest obliczane z biblioteki łamigłówek przez
 * scripts/technique-stats.ts i wstawiane w {symbole zastępcze} podczas budowania strony.
 */
import { techniqueGuides } from './guides-techniques';

export const guides = {
  labels: {
    updated: 'Ostatnia aktualizacja: {date}',
    nav: { glossary: 'Słownik', levels: 'Poziomy trudności' },
    whenToUse: 'Kiedy jej używać',
    howToSpot: 'Jak ją rozpoznać',
    whyItWorks: 'Dlaczego to działa',
    tips: 'Wskazówki, jak znaleźć ją szybciej',
    mistakes: 'Częste błędy',
    faq: 'Najczęstsze pytania',
    keepLearning: 'Ucz się dalej',
    compareHeading: 'Porównanie: {technique} i {other}',
    dataHeading: 'Jak często potrzebują jej nasze łamigłówki',
    exampleHeading: 'Przykład na prawdziwej planszy',
    practiceLink: 'Ćwiczenia: {technique}',
    lessonLink: 'Lekcja: {technique}',
    hubLink: 'Wszystkie strategie sudoku',
    solverLink: 'Otwórz solver krok po kroku',
    glossaryLink: 'Słownik sudoku',
    levelsLink: 'Jak działają poziomy trudności',
    relatedHeading: 'Dwie pokrewne techniki',
    stepName: 'Krok {n}',
    table: {
      feature: 'Cecha',
      cells: 'Zaangażowane pola',
      level: 'Poziom trudności',
      share: 'Nasze łamigłówki, które jej używają',
      effect: 'Co robi',
    },
    example: {
      intro:
        'To prawdziwa pozycja z łamigłówki {puzzle} z naszej biblioteki. Wypełnione pola: {filled} z 81. Puste pola: {empty}.',
      diagramLabel: 'Plansza sudoku z łamigłówki {puzzle} pokazująca układ tej techniki',
      caption: 'Zaznaczone pola tworzą układ. Przekreśleni kandydaci to ci, których technika usuwa.',
      cellsLead: 'Kandydaci w najważniejszych polach:',
      cellCandidates: '{cell}: {digits}',
      resultPlace: 'Wynik: {cell} to {digit}.',
      resultEliminate: 'Wynik: usuwamy kandydatów: {list}.',
      eliminated: '{cell} (traci: {digits})',
    },
    data: {
      summary: 'Technika „{technique}” w naszej bibliotece: {used} z {total} łamigłówek ({percent}) wymaga jej co najmniej raz w drodze do rozwiązania.',
      hardest: 'Liczba łamigłówek, w których to najtrudniejsza wymagana technika: {count}.',
      levelColumn: 'Poziom',
      puzzlesColumn: 'Łamigłówki',
      useColumn: 'Używają jej',
      shareColumn: 'Udział',
      hardestColumn: 'Wymagają jej jako najtrudniejszej',
      note: 'Technikę wlicza się wtedy, gdy nasz solver, który zawsze wybiera najprostszy dostępny krok, zastosuje ją co najmniej raz. Układ, który jest na planszy, ale nie jest potrzebny, nie jest liczony. Te liczby są przeliczane z plików z łamigłówkami przy każdym budowaniu strony.',
    },
    techniqueFooter: {
      practiceIntro: 'Wypróbuj to na prawdziwych pozycjach:',
      relatedIntro: 'Techniki, które dobrze z nią współgrają:',
    },
  },

  technique: techniqueGuides,

  hub: {
    title: 'Strategie sudoku: 10 technik i trików wyjaśnionych',
    description:
      'Strategie sudoku od pojedynczego kandydata po Swordfisha, uszeregowane według trudności. Każda technika ma przykład, porównanie i prawdziwe dane.',
    h1: 'Strategie sudoku: poradnik',
    definition:
      'Strategia sudoku to zestaw technik logicznych, dzięki którym wypełnisz każde pole bez zgadywania. Zacznij od pojedynczych cyfr, które wpisują cyfrę wprost, potem przejdź do eliminacji, takich jak pary i wskazujące pary, a na końcu do układów typu X-Wing, XY-Wing i Swordfish. Ten poradnik porządkuje wszystkie dziesięć technik według trudności.',
    whenHeading: 'Po którą technikę sięgnąć',
    when: [
      'Pole lub obszar jest prawie pełny: szukaj pojedynczych kandydatów i ukrytych jedynek.',
      'Plansza stanęła, a notatki są uzupełnione: szukaj nagich par, wskazujących par i redukcji blok-linia.',
      'Notatki są wpisane, a plansza pełna pól z dwoma kandydatami: szukaj ukrytych par, nagich trójek i XY-Winga.',
      'Jedna cyfra powtarza się w tych samych wierszach lub kolumnach: szukaj X-Winga, a potem Swordfisha.',
    ],
    orderHeading: 'W jakiej kolejności pracować',
    order: [
      'Szukaj pojedynczych kandydatów i ukrytych jedynek, aż żadnych nie zostanie.',
      'Włącz notatki albo uzupełnij wszystkich kandydatów ręcznie.',
      'Poszukaj wskazujących par i redukcji blok-linia, które wymagają tylko jednej cyfry naraz.',
      'Poszukaj nagich par, a potem ukrytych par i nagich trójek.',
      'Dopiero wtedy szukaj X-Wingów, XY-Wingów i Swordfishów.',
      'Po każdej eliminacji wróć do kroku 1: mogła pojawić się pojedyncza cyfra.',
    ],
    tableHeading: 'Wszystkie dziesięć technik obok siebie',
    tableName: 'Technika',
    tableLevel: 'Poziom',
    tableCells: 'Zaangażowane pola',
    tableShare: 'Nasze łamigłówki, które jej używają',
    levelIntro: 'Techniki na tym poziomie:',
    mistakesHeading: 'Częste błędy w strategii',
    mistakes: [
      'Zgadywanie zamiast eliminowania. Każdą łamigłówkę tutaj da się rozwiązać samą logiką, więc zgadywanie nigdy nie jest potrzebne.',
      'Przeskakiwanie do zaawansowanych układów przed zakończeniem łatwego przeglądu. Przeoczona pojedyncza cyfra kosztuje więcej czasu niż jakikolwiek wing.',
      'Pozwalanie, by notatki się przeterminowały. Nieaktualny kandydat sprawia, że pojawiają się układy, których nie ma, i znikają te, które są.',
      'Czytanie nazwy techniki jak jej reguły. Zanim cokolwiek usuniesz, sprawdź, czy cyfry i pola naprawdę się zgadzają.',
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        question: 'Jaka jest najlepsza strategia rozwiązywania sudoku?',
        answer:
          'Najpierw przejrzyj planszę pod kątem pojedynczych cyfr, gdy się skończą, dodaj notatki, a potem szukaj eliminacji: wskazujących par i redukcji blok-linia, następnie par i trójek, na końcu wingów i układów typu fish. Po każdej eliminacji znowu sprawdź, czy nie pojawiła się pojedyncza cyfra.',
      },
      {
        question: 'Czy są triki w sudoku, które zawsze działają?',
        answer:
          'Żaden pojedynczy trik nie rozwiązuje każdej łamigłówki, ale kolejność ma znaczenie. Szybki przegląd jednej cyfry naraz znajduje ukryte jedynki, a techniki z tej strony obejmują wszystko, czego potrzebują nasze łamigłówki, więc żadna nie wymaga zgadywania.',
      },
      {
        question: 'Jakiej techniki uczyć się po pojedynczych cyfrach?',
        answer:
          'Następna w kolejce jest wskazująca para. Wymaga tylko jednej cyfry naraz, odblokowuje wiele średnich sudoku i przygotowuje do redukcji blok-linia oraz nagiej pary.',
      },
      {
        question: 'Czy potrzebuję wszystkich dziesięciu technik, żeby rozwiązać sudoku?',
        answer:
          'Nie przy łatwych i średnich. Łatwe wymagają tylko dwóch rodzajów pojedynczych cyfr, a średnie dodają pary i triki z liniami. Trudne i ekspert wymagają reszty, a tabela z danymi na tej stronie pokazuje, ile łamigłówek używa każdej z nich.',
      },
    ],
    practiceLink: 'Ćwicz techniki',
    learnLink: 'Przejdź lekcje krok po kroku',
  },

  rules: {
    title: 'Zasady sudoku: jak grać w sudoku dla początkujących',
    description:
      'Zasady sudoku w jedną minutę: jak grać, jak znaleźć pierwszy ruch i prawdziwy przykład z oznaczeniami pól.',
    h1: 'Jak grać w sudoku: zasady',
    definition:
      'Sudoku rozgrywa się na planszy 9×9 podzielonej na dziewięć bloków 3×3. Zasady są proste: wypełnij każde puste pole cyfrą od 1 do 9 tak, aby w każdym wierszu, każdej kolumnie i każdym bloku każda cyfra wystąpiła dokładnie raz. Nie trzeba nic liczyć, a każda łamigłówka tutaj ma jedno rozwiązanie.',
    glanceHeading: 'Zasady w skrócie',
    glance: [
      'W każdym wierszu cyfry od 1 do 9 występują dokładnie raz.',
      'W każdej kolumnie cyfry od 1 do 9 występują dokładnie raz.',
      'W każdym bloku 3×3 cyfry od 1 do 9 występują dokładnie raz.',
    ],
    stepsHeading: 'Jak znaleźć pierwszy ruch',
    exampleHeading: 'Twój pierwszy ruch na prawdziwej planszy',
    levelsHeading: 'Czego wymaga każdy poziom trudności',
    levelsIntro: 'Zasady nigdy nie zmieniają się między poziomami. Zmienia się technika, której potrzebujesz, i to, ile cyfr łamigłówka daje na start.',
    levelsTable: { level: 'Poziom', techniques: 'Najtrudniejsza wymagana technika', givens: 'Cyfry dane na start' },
    givensRange: 'od {min} do {max}',
    mistakesHeading: 'Częste błędy początkujących',
    mistakes: [
      'Zgadywanie. Jeśli nie masz pewności, poszukaj pola lub obszaru, w którym możliwa jest tylko jedna rzecz, albo użyj przycisku podpowiedzi.',
      'Powtórzenie cyfry w bloku. Gracze sprawdzają wiersze i kolumny, a o bloku zapominają.',
      'Traktowanie sudoku jak arytmetyki. Cyfry to tylko symbole, a sumy nie mają znaczenia.',
      'Wpisywanie cyfr bez notatek w trudniejszej łamigłówce. To notatki sprawiają, że późniejsze techniki stają się widoczne.',
    ],
    faqExtra: [
      {
        question: 'Czy każde sudoku ma tylko jedno rozwiązanie?',
        answer:
          'Poprawnie zbudowane tak. Każda łamigłówka na tej stronie ma dokładnie jedno rozwiązanie, co udowadniamy podczas generowania i sprawdzamy ponownie przy każdym budowaniu strony.',
      },
      {
        question: 'Czy w sudoku kiedykolwiek trzeba zgadywać?',
        answer:
          'Nie tutaj. Każdą łamigłówkę na tej stronie da się dokończyć dziesięcioma technikami z naszych poradników, więc metoda prób i błędów nigdy nie jest potrzebna.',
      },
    ],
    practiceLink: 'Zagraj w łatwe sudoku',
    strategyLink: 'Poznaj techniki stojące za podpowiedziami',
  },

  solver: {
    title: 'Solver sudoku z wyjaśnieniem każdego kroku',
    description:
      'Wpisz dowolne sudoku i zobacz, jak jest rozwiązywane technika po technice, z wyjaśnieniem każdego kroku. Za darmo, natychmiast i bez wysyłania danych.',
    h1: 'Solver sudoku z wyjaśnieniem każdego kroku',
    definition:
      'Solver sudoku znajduje rozwiązanie wpisanej przez Ciebie łamigłówki. Ten dodatkowo wyjaśnia każdy krok: rozwiązuje tak, jak robiłby to człowiek, nazywa technikę stojącą za każdym ruchem, na przykład pojedynczego kandydata albo X-Winga, i pokazuje dokładnie, których pól dotyczy. Działa w przeglądarce, więc Twoja łamigłówka pozostaje prywatna.',
    whenHeading: 'Kiedy używać solvera',
    when: [
      'Łamigłówka z książki albo gazety stanęła w miejscu, a Ty chcesz zrozumieć następny ruch, a nie tylko poznać odpowiedź.',
      'Chcesz sprawdzić, czy wpisana łamigłówka ma dokładnie jedno rozwiązanie.',
      'Uczysz się technik i chcesz zobaczyć je zastosowane na prawdziwej planszy.',
      'Chcesz sprawdzić, jak trudna naprawdę jest dana łamigłówka.',
    ],
    spotHeading: 'Jak z niego korzystać',
    spot: [
      'Wpisz znane cyfry na planszę albo wklej wszystkie 81 znaków, używając 0 lub kropki dla pustych pól.',
      'Naciśnij Rozwiąż. Solver najpierw sprawdza, czy łamigłówka ma dokładnie jedno rozwiązanie.',
      'Przeczytaj kroki po kolei. Każdy z nich podaje technikę i pola, których używa.',
      'Jeśli potrzebujesz tylko jednego ruchu, zatrzymaj się po pierwszym kroku i wykonaj go samodzielnie.',
      'Jeśli solver stwierdzi, że łamigłówka wymaga czegoś więcej niż nasze dziesięć technik, pozostałe pola uzupełnia przeszukiwanie i jest to wyraźnie oznaczone.',
    ],
    exampleHeading: 'Jak wygląda krok',
    compareHeading: 'Solver krok po kroku a solver pokazujący samą odpowiedź',
    compareTable: {
      feature: 'Pytanie',
      ours: 'Ten solver',
      plain: 'Solver z samą odpowiedzią',
      rows: [
        { label: 'Pokazuje odpowiedź', ours: 'Tak', plain: 'Tak' },
        { label: 'Wyjaśnia każdy krok', ours: 'Tak, prostym językiem', plain: 'Nie' },
        { label: 'Podaje użytą technikę', ours: 'Tak', plain: 'Nie' },
        { label: 'Sprawdza, czy łamigłówka ma jedno rozwiązanie', ours: 'Tak, przed rozwiązaniem', plain: 'Czasami' },
        { label: 'Informuje, kiedy kończy się logika', ours: 'Tak, kroki przeszukiwania są oznaczone', plain: 'Nie' },
      ],
    },
    dataHeading: 'Techniki, które solver potrafi nazwać',
    dataIntro:
      'Wszystkie {total} łamigłówek z naszej biblioteki solver krok po kroku rozwiązuje wyłącznie technikami z poniższej listy, bez zgadywania. Tabela pokazuje, ile z nich używa każdej techniki co najmniej raz.',
    dataTable: { technique: 'Technika', puzzles: 'Łamigłówki, które jej używają', share: 'Udział w bibliotece' },
    mistakesHeading: 'Częste błędy przy wpisywaniu łamigłówki',
    mistakes: [
      'Pomyłka przy jednej cyfrze danej. Jedna błędna cyfra zwykle sprawia, że łamigłówki nie da się rozwiązać, a solver o tym poinformuje.',
      'Pominięcie cyfry przy przepisywaniu z gazety. Łamigłówka ze zbyt małą liczbą cyfr danych może mieć wiele rozwiązań.',
      'Oczekiwanie jednej odpowiedzi od łamigłówki z kilkoma rozwiązaniami. Solver to zgłasza zamiast wybierać jedno z nich.',
      'Wpisanie kandydatów jako cyfr danych. Na planszę trafiają tylko cyfry stałe, a nie notatki.',
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        question: 'Jak działa solver sudoku krok po kroku?',
        answer:
          'Szuka najprostszego dostępnego ruchu logicznego, wykonuje go i powtarza. Każdy ruch jest nazwany i wyjaśniony, więc widzisz to samo rozumowanie, jakiego użyłby człowiek, a nie przeszukiwanie metodą siłową.',
      },
      {
        question: 'Czy moje sudoku jest wysyłane na serwer?',
        answer:
          'Nie. Solver działa w Twojej przeglądarce i nic, co wpiszesz, nie jest przesyłane. Strona nie ma żadnego zaplecza.',
      },
      {
        question: 'Co się stanie, jeśli sudoku nie ma rozwiązania albo ma więcej niż jedno?',
        answer:
          'Solver sprawdza to najpierw. Jeśli rozwiązania nie ma albo jest więcej niż jedno, informuje Cię o tym zamiast zgadywać, bo łamigłówka z kilkoma rozwiązaniami nie jest poprawnym sudoku.',
      },
      {
        question: 'Czy mogę użyć solvera do łamigłówki ze zdjęcia?',
        answer:
          'Tak. Strona Zagraj w dowolne sudoku potrafi odczytać w przeglądarce zdjęcie wydrukowanej planszy, pozwala poprawić każdą cyfrę, której nie jest pewna, a potem zagrać w łamigłówkę albo poprosić o podpowiedź.',
      },
    ],
    importLink: 'Zagraj w dowolne sudoku ze zdjęcia lub z linku',
    strategyLink: 'Poznaj techniki, które nazywa',
  },

  glossary: {
    title: 'Słownik sudoku: pojęcia, które warto znać',
    description:
      'Jasne definicje pojęć sudoku: kandydat, obszar, pojedynczy kandydat, X-Wing, pole dwuwartościowe i więcej, każde z linkiem do udostępnienia.',
    h1: 'Słownik sudoku',
    definition:
      'Ten słownik definiuje słowa używane w poradnikach sudoku, od samej planszy (pole, wiersz, blok) po techniki rozwiązywania (pojedynczy kandydat, X-Wing, Swordfish). Każde hasło to krótki akapit z własnym linkiem, więc możesz udostępnić dokładnie tę definicję, której potrzebujesz. Pojęcia, które mają pełny poradnik, odsyłają do niego.',
    jumpLabel: 'Przejdź do pojęcia',
    readGuide: 'Przeczytaj poradnik',
    termSetName: 'Słownik sudoku',
    terms: [
      { id: 'cell', term: 'Pole', definition: 'Jeden z 81 kwadratów planszy sudoku. Pole zawiera cyfrę od 1 do 9 albo jest puste. Pola nazywa się według wiersza i kolumny, więc w4k7 to pole w wierszu 4 i kolumnie 7.' },
      { id: 'row', term: 'Wiersz', definition: 'Pozioma linia dziewięciu pól. W każdym wierszu każda cyfra od 1 do 9 musi wystąpić dokładnie raz. Wiersze numeruje się od 1 do 9, od góry do dołu.' },
      { id: 'column', term: 'Kolumna', definition: 'Pionowa linia dziewięciu pól. W każdej kolumnie każda cyfra od 1 do 9 musi wystąpić dokładnie raz. Kolumny numeruje się od 1 do 9, od lewej do prawej.' },
      { id: 'box', term: 'Blok', definition: 'Jeden z dziewięciu kwadratów 3×3 tworzących planszę, nazywany też regionem. W każdym bloku każda cyfra od 1 do 9 musi wystąpić dokładnie raz. Bloki numeruje się od 1 do 9, od lewej do prawej i od góry do dołu.' },
      { id: 'unit', term: 'Obszar', definition: 'Wiersz, kolumna lub blok. Każdy obszar ma dziewięć pól i musi zawierać każdą cyfrę raz, dlatego większość technik opisuje się jako działające wewnątrz obszaru. Plansza ma 27 obszarów.' },
      { id: 'peers', term: 'Pola powiązane', definition: 'Pola, które dzielą wiersz, kolumnę lub blok z danym polem. Każde pole ma ich 20. Cyfra wpisana w jednym polu jest wykluczona we wszystkich jego polach powiązanych.' },
      { id: 'given', term: 'Cyfra dana', definition: 'Cyfra wydrukowana na planszy na początku łamigłówki, zwana też wskazówką. Cyfr danych nie można zmieniać. Łatwiejsze łamigłówki zwykle zaczynają się od większej ich liczby, ale trudność wynika z wymaganych technik.' },
      { id: 'candidate', term: 'Kandydat', definition: 'Cyfra, która nadal może legalnie stanąć w pustym polu, biorąc pod uwagę cyfry już wpisane w jego wierszu, kolumnie i bloku. Techniki działają przez usuwanie kandydatów, aż zostanie tylko jeden.' },
      { id: 'notes', term: 'Notatki', definition: 'Małe cyfry zapisane w polu, które pokazują jego pozostałych kandydatów, zwane też znakami ołówkiem. Notatki sprawiają, że techniki eliminacji, takie jak pary i układy typu fish, stają się widoczne. Auto-notatki uzupełniają je za Ciebie.' },
      { id: 'placement', term: 'Wpisanie cyfry', definition: 'Zapisanie w polu ostatecznej cyfry. Do wpisania cyfry prowadzą pojedyncze cyfry, a większość innych technik prowadzi do eliminacji, które przygotowują późniejsze wpisanie.' },
      { id: 'elimination', term: 'Eliminacja', definition: 'Usunięcie kandydata z pola, bo cyfra nie może tam stanąć. Większość zaawansowanych technik nie wpisuje cyfr wprost. Eliminują kandydatów, aż pojawi się pojedyncza cyfra.' },
      { id: 'naked-single', term: 'Pojedynczy kandydat', definition: 'Puste pole, w którym został tylko jeden kandydat. Ta cyfra musi tam trafić. To najprostsza technika, którą znajduje się, patrząc na jedno pole i jego pola powiązane.', link: '/strategy/naked-single/' },
      { id: 'hidden-single', term: 'Ukryta jedynka', definition: 'Cyfra, która ma tylko jedno możliwe pole w wierszu, kolumnie lub bloku. Pole może nadal mieć innych kandydatów, ale cyfra nie ma w tym obszarze nigdzie indziej miejsca.', link: '/strategy/hidden-single/' },
      { id: 'naked-pair', term: 'Naga para', definition: 'Dwa pola w jednym obszarze, które mają dokładnie tych samych dwóch kandydatów. Te cyfry należą do tych dwóch pól, więc usuwa się je z pozostałych pól obszaru.', link: '/strategy/naked-pair/' },
      { id: 'naked-triple', term: 'Naga trójka', definition: 'Trzy pola w jednym obszarze, których kandydaci razem tworzą tylko trzy cyfry. Te trzy cyfry należą do tych pól, więc usuwa się je z reszty obszaru.', link: '/strategy/naked-triple/' },
      { id: 'hidden-pair', term: 'Ukryta para', definition: 'Dwie cyfry, które mogą stanąć tylko w tych samych dwóch polach obszaru. Te pola nie mogą mieć niczego innego, więc usuwa się z nich pozostałych kandydatów.', link: '/strategy/hidden-pair/' },
      { id: 'pointing-pair', term: 'Wskazująca para', definition: 'Cyfra, której kandydaci w bloku leżą wszyscy w jednym wierszu lub jednej kolumnie. Usuwa się ją z reszty tej linii poza blokiem. Przy trzech polach to wskazująca trójka.', link: '/strategy/pointing-pair/' },
      { id: 'box-line-reduction', term: 'Redukcja blok-linia', definition: 'Cyfra, której kandydaci w wierszu lub kolumnie leżą wszyscy w jednym bloku. Usuwa się ją z reszty tego bloku. To lustrzane odbicie wskazującej pary.', link: '/strategy/box-line-reduction/' },
      { id: 'locked-candidates', term: 'Kandydaci zablokowani', definition: 'Wspólna nazwa wskazujących par i redukcji blok-linia razem. Kandydat jest zablokowany, gdy blok i linia nakładają się tak, że cyfra musi stać w części wspólnej.' },
      { id: 'x-wing', term: 'X-Wing', definition: 'Prostokąt jednej cyfry w dwóch wierszach i dwóch kolumnach. Jeśli cyfra ma tylko dwa pola w każdym z dwóch wierszy i dzielą one dwie kolumny, usuwa się ją z reszty tych kolumn.', link: '/strategy/x-wing/' },
      { id: 'swordfish', term: 'Swordfish', definition: 'Układ typu fish dla jednej cyfry w trzech wierszach i trzech kolumnach. Jeśli trzy wiersze mają cyfrę tylko w tych samych trzech kolumnach, usuwa się ją z reszty tych kolumn.', link: '/strategy/swordfish/' },
      { id: 'fish', term: 'Fish', definition: 'Rodzina układów obejmująca X-Wing (rozmiar dwa), Swordfish (rozmiar trzy) i Jellyfish (rozmiar cztery). Fish używa jednej cyfry, zestawu linii bazowych i tylu samo linii pokrywających.' },
      { id: 'xy-wing', term: 'XY-Wing', definition: 'Trzy pola z dwoma kandydatami: pole środkowe z X i Y oraz dwa skrzydła z X i Z oraz Y i Z. Z usuwa się z każdego pola, które widzi oba skrzydła.', link: '/strategy/xy-wing/' },
      { id: 'xyz-wing', term: 'XYZ-Wing', definition: 'Odmiana XY-Winga, w której pole środkowe ma trzech kandydatów: X, Y i Z. Z usuwa się z pól, które widzą pole środkowe i oba skrzydła. Solver na tej stronie jej nie potrzebuje.' },
      { id: 'bivalue-cell', term: 'Pole dwuwartościowe', definition: 'Puste pole z dokładnie dwoma kandydatami. Pola dwuwartościowe to cegiełki XY-Winga i dobre miejsce na początek szukania wingów.' },
      { id: 'pivot', term: 'Pole środkowe (pivot)', definition: 'Centralne pole XY-Winga, które ma dwie cyfry, X i Y. Każde z dwóch skrzydeł dzieli z nim jedną z tych cyfr.' },
      { id: 'pincer', term: 'Skrzydło', definition: 'Jedno z dwóch zewnętrznych pól XY-Winga. Każde skrzydło widzi pole środkowe i ma jedną z cyfr pola środkowego oraz wspólną cyfrę Z.' },
      { id: 'base-line', term: 'Linia bazowa', definition: 'W układzie typu fish jeden z wierszy (lub kolumn), w którym cyfra ma ograniczony zestaw pozycji. Linie bazowe decydują, do których linii pokrywających cyfra jest ograniczona.' },
      { id: 'cover-line', term: 'Linia pokrywająca', definition: 'W układzie typu fish jedna z kolumn (lub wierszy), w których leżą kandydaci linii bazowych. Cyfrę usuwa się z linii pokrywających poza liniami bazowymi.' },
      { id: 'house', term: 'House (obszar)', definition: 'Inna nazwa obszaru: wiersza, kolumny lub bloku. Anglojęzyczni autorzy sudoku piszą house, inni używają słów obszar, region albo unit.' },
      { id: 'unique-solution', term: 'Jedno rozwiązanie', definition: 'Poprawnie zbudowane sudoku ma dokładnie jedno prawidłowe uzupełnienie. Każda łamigłówka na tej stronie ma udowodnione jedno rozwiązanie, a poprawność jest sprawdzana ponownie przy każdym budowaniu.' },
      { id: 'guessing', term: 'Zgadywanie', definition: 'Wpisanie cyfry bez logicznego powodu i sprawdzenie, co z tego wyniknie, zwane też metodą prób i błędów albo bifurkacją. Nasze łamigłówki są zbudowane tak, by zgadywanie nigdy nie było potrzebne.' },
      { id: 'backtracking', term: 'Backtracking', definition: 'Metoda komputerowa, która próbuje cyfr po kolei i cofa je, gdy się nie sprawdzą. Zawsze znajduje odpowiedź, ale nie wyjaśnia jej ludzkim językiem. Używamy jej tylko do dowodzenia, że łamigłówka ma jedno rozwiązanie.' },
      { id: 'human-solver', term: 'Solver działający jak człowiek', definition: 'Solver, który stosuje techniki, jakich użyłby człowiek, zawsze wybierając najprostszy dostępny krok. Używamy go do oceny łamigłówek oraz do podpowiedzi i solvera krok po kroku.' },
      { id: 'difficulty-rating', term: 'Ocena trudności', definition: 'Najtrudniejsza technika, jakiej wymaga łamigłówka. Na tej stronie łatwe wymaga pojedynczych cyfr, średnie dodaje pary i triki z liniami, trudne dodaje ukryte pary, trójki i X-Wing, a ekspert dodaje XY-Wing i Swordfish.', link: '/difficulty-levels/' },
      { id: 'clue-count', term: 'Liczba cyfr danych', definition: 'Liczba cyfr, od których zaczyna się łamigłówka. To słaba wskazówka trudności, bo łamigłówkę z małą liczbą cyfr danych nadal można rozwiązać prostymi technikami.' },
      { id: 'daily-puzzle', term: 'Sudoku dnia', definition: 'Jedna łamigłówka dziennie, taka sama dla wszystkich graczy. Trudność zależy od dnia tygodnia, a wygrana w danym dniu przedłuża Twoją serię.', link: '/daily/' },
      { id: 'streak', term: 'Seria', definition: 'Liczba kolejnych dni, w których ukończono sudoku dnia. Jest zapisana wyłącznie na Twoim urządzeniu.' },
      { id: 'auto-notes', term: 'Auto-notatki', definition: 'Opcja gry, która uzupełnia wszystkich kandydatów i aktualizuje ich w trakcie gry. Oszczędza księgowanie, więc możesz skupić się na wypatrywaniu układów.' },
    ],
  },

  levels: {
    title: 'Poziomy trudności sudoku: jak oceniamy łamigłówki',
    description:
      'Jak Sudoku Toki ocenia łamigłówki: poziomy łatwe, średnie, trudne i ekspert wynikają z wymaganych technik, a nie z liczby podanych cyfr.',
    h1: 'Poziomy trudności sudoku wyjaśnione',
    definition:
      'Poziomy trudności sudoku opisują, jak trudno rozwiązać łamigłówkę samą logiką. Na tej stronie poziom łamigłówki to najtrudniejsza technika, jakiej wymaga: łatwe potrzebują tylko pojedynczych cyfr, średnie dodają pary i triki z liniami, trudne dodają ukryte pary, trójki i X-Wing, a ekspert dodaje XY-Wing i Swordfish. Poziom nigdy nie wynika z liczby cyfr danych.',
    howHeading: 'Jak łamigłówka dostaje ocenę',
    how: [
      'Program buduje kompletną planszę i usuwa cyfry po jednej, zostawiając usunięcie tylko wtedy, gdy łamigłówka nadal ma dokładnie jedno rozwiązanie.',
      'Drugi program rozwiązuje potem łamigłówkę tak, jak zrobiłby to człowiek, zawsze wybierając najprostszą dostępną technikę. Zapisuje każdą użytą technikę.',
      'O poziomie decyduje najtrudniejsza technika z tej listy. Łamigłówka, która wymaga tylko pojedynczych cyfr, jest łatwa. Taka, która wymaga X-Winga, jest trudna. Taka, która wymaga Swordfisha lub XY-Winga, to poziom ekspert.',
      'Łamigłówki, których solver nie potrafi dokończyć naszymi dziesięcioma technikami, są odrzucane, więc żadna łamigłówka nigdy nie wymaga zgadywania.',
    ],
    tableHeading: 'Cztery poziomy w skrócie',
    table: {
      level: 'Poziom',
      techniques: 'Wymagane techniki',
      givens: 'Cyfry dane na start',
      puzzles: 'Łamigłówki w bibliotece',
    },
    perLevel: {
      easy: 'Pojedynczy kandydat i ukryta jedynka',
      medium: 'Dodaje nagie pary, wskazujące pary i redukcję blok-linia',
      hard: 'Dodaje ukryte pary, nagie trójki i X-Wing',
      expert: 'Dodaje XY-Wing i Swordfish',
    },
    givensRange: 'od {min} do {max}',
    whoHeading: 'Który poziom jest dla Ciebie',
    who: [
      'Łatwe: dopiero zaczynasz przygodę z sudoku albo chcesz relaksującej łamigłówki, która nie wymaga notatek.',
      'Średnie: znasz zasady i oba rodzaje pojedynczych cyfr i chcesz zacząć korzystać z notatek i eliminacji.',
      'Trudne: dobrze radzisz sobie z parami i chcesz poznać ukryte pary, trójki i X-Wingi.',
      'Ekspert: lubisz długie łańcuchy logiki i chętnie szukasz wingów oraz układów typu fish.',
    ],
    notHeading: 'Co nie wyznacza poziomu',
    not: [
      'Sama liczba cyfr danych. Nasze łatwiejsze łamigłówki rzeczywiście zaczynają się średnio od większej liczby cyfr, ale poziom wynika z technik, jakich wymaga łamigłówka, a nie z tego, jak pełna wygląda plansza.',
      'Czas rozwiązywania. Czas zależy od Ciebie tak samo jak od łamigłówki.',
      'Symetria lub wygląd. Estetycznie wyglądająca plansza nie jest przez to łatwiejsza.',
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        question: 'Jak Sudoku Toki decyduje, czy łamigłówka jest łatwa, czy trudna?',
        answer:
          'Solver, który zachowuje się jak człowiek, rozwiązuje każdą łamigłówkę i zapisuje najtrudniejszą technikę, jakiej potrzebuje. Ta technika decyduje o poziomie, więc ocena łamigłówki mówi, co trzeba będzie umieć, a nie ile liczb jest wydrukowanych.',
      },
      {
        question: 'Czy trudna łamigłówka kiedykolwiek wymaga zgadywania?',
        answer:
          'Nie. Łamigłówki, których solver nie potrafi dokończyć naszymi dziesięcioma nazwanymi technikami, są odrzucane podczas generowania, a to sprawdzenie jest powtarzane przy każdym budowaniu strony.',
      },
      {
        question: 'Dlaczego nie oceniacie według liczby cyfr danych?',
        answer:
          'Liczba cyfr danych jest ogólnie słabym wskaźnikiem: łamigłówki z taką samą liczbą cyfr danych mogą bardzo się różnić wymaganymi technikami. Ocena według techniki lepiej oddaje to, jak naprawdę wygląda rozwiązywanie.',
      },
      {
        question: 'Czy mogę zobaczyć, jakich technik potrzebuje łamigłówka?',
        answer:
          'Tak. Każda strona gry ma zwiniętą listę „Techniki potrzebne w tej łamigłówce”. Jest domyślnie zwinięta, bo to spoiler.',
      },
    ],
    strategyLink: 'Poznaj techniki stojące za każdym poziomem',
  },

  about: {
    whoHeading: 'Kto tworzy tę stronę',
    who: [
      'Sudoku Toki to niezależny projekt. Nie prowadzi go wydawca ani sieć reklamowa, a poradniki, generator łamigłówek i sama strona powstają razem w jednym projekcie.',
      'Strona nie ma kont, a Twoje gry zostają w przeglądarce. Jest bezpłatna i utrzymuje się z reklam Google AdSense, które nigdy nie pojawiają się na planszy ani w sekcji dla dzieci.',
    ],
    guaranteeHeading: 'Gwarancja bez zgadywania',
    guarantee: [
      'Każdą łamigłówkę da się dokończyć wyłącznie dziesięcioma nazwanymi technikami z naszych poradników, więc żadna nie wymaga prób i błędów. Solver stosujący te techniki jest uruchamiany na całej bibliotece przy każdym budowaniu strony, a budowanie zatrzymuje się, jeśli choć jedna łamigłówka nie przejdzie.',
      'Podczas ostatniego sprawdzenia objęto {total} łamigłówek, a wszystkie {solved} zostały rozwiązane samą logiką.',
    ],
    contactHeading: 'Kontakt',
    contact: 'Pytania, poprawki i pomysły są mile widziane. Skorzystaj z naszej {link}, aby się z nami skontaktować.',
    contactLinkText: 'strony kontaktowej',
    contactLabel: 'Kontakt',
  },

  extras: {
    kids: [
      {
        heading: 'Dlaczego sudoku sprawdza się u dzieci',
        paragraphs: [
          'Sudoku dla dzieci to łagodne wprowadzenie do logicznego myślenia. Plansza 4×4 ma tylko cztery cyfry i cztery małe bloki, więc dziecko widzi całą łamigłówkę naraz. Plansza 6×6 wymaga zapamiętania nieco więcej i jest dobrym kolejnym krokiem.',
          'Nie trzeba czytać ani liczyć. Dzieci po prostu wpisują każdą liczbę tak, by nie powtarzała się w wierszu, kolumnie ani bloku. Gdy liczba nie pasuje, gra wyjaśnia prostymi słowami dlaczego, zamiast oznaczać ją jako błąd.',
        ],
      },
      {
        heading: 'Wskazówki dla rodziców i nauczycieli',
        paragraphs: [
          'Pozwól dziecku zacząć od planszy 4×4 i znaleźć jedno pole, w którym pasuje tylko jedna liczba. Poproś, by wyjaśniło, skąd to wie, bo to właśnie wypowiedzenie powodu na głos jest momentem nauki. Nie ma zegara, więc nikt nie musi się spieszyć.',
          'Gdy plansze 4×4 wydadzą się łatwe, przejdź do 6×6. Jeśli dziecku się spodoba, pełna gra 9×9 zaczyna się od poziomu łatwego i poradnika, jak grać w sudoku.',
        ],
      },
    ],
    printable: [
      {
        heading: 'Jak działa sudoku do druku',
        paragraphs: [
          'Arkusze sudoku do druku są przygotowane tak, by były czytelne na papierze: duże cyfry, grube linie bloków i mnóstwo miejsca na notatki ołówkiem. Możesz wybrać, ile łamigłówek mieści się na stronie, od jednej dużej do sześciu małych, i wydrukować rozwiązania osobno.',
          'Każdy poziom ma cotygodniowy zestaw dwunastu łamigłówek, który zmienia się co tydzień, a strona tutaj tworzy własną kartkę z losowych łamigłówek, kiedy tylko chcesz. Każda łamigłówka ma dokładnie jedno rozwiązanie i nie wymaga zgadywania, tak samo jak te, w które grasz na ekranie.',
        ],
      },
      {
        heading: 'Wskazówki dotyczące drukowania',
        paragraphs: [
          'Skorzystaj z okna drukowania w przeglądarce i wybierz „Dopasuj do strony” albo skalę 100%. Wyłącz nagłówki i stopki, aby kartka była czysta. Druk czarno-biały sprawdza się dobrze, bo układ nie opiera się na kolorze.',
        ],
      },
    ],
  },

  home: {
    faqExtra: {
      question: 'Czy „sudoko” to ta sama gra co sudoku?',
      answer:
        'Tak. Wiele osób wpisuje w wyszukiwarkę „sudoko”, mając na myśli sudoku, i trafia na tę samą łamigłówkę. To liczbowa łamigłówka 9×9, w której w każdym wierszu, kolumnie i bloku cyfry od 1 do 9 stoją po jednej.',
    },
  },
};
