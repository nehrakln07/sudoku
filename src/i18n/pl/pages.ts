export const pages = {
  home: {
    title: 'Sudoku online za darmo – graj bez rejestracji | Sudoku Toki',
    description:
      'Graj w sudoku online za darmo: za każdym razem nowa plansza, notatki, podpowiedzi, sudoku dnia i cztery poziomy. Bez rejestracji, działa offline.',
    h1: 'Graj w sudoku online za darmo',
    lead: 'Graj w sudoku online za darmo: średnia łamigłówka już czeka. Wybierz pole, wpisz cyfrę i sprawdź, jak daleko zaprowadzi Cię logika.',
    sections: [
      {
        heading: 'Spokojne miejsce do gry w sudoku',
        paragraphs: [
          'Sudoku Toki to czysta plansza, szybki start i nic, co przeszkadza. Sudoku nad tym tekstem ma poziom średni, czyli dobry kompromis, jeśli znasz zasady, ale chcesz jeszcze pomyśleć. Gdy skończysz, naciśnij Nowe sudoku, aby zagrać kolejne. Na każdym poziomie czekają tysiące łamigłówek.',
          'Każde sudoku ma dokładnie jedno rozwiązanie i da się je rozwiązać samą logiką, więc nigdy nie musisz zgadywać. Jeśli utkniesz, przycisk Podpowiedź wpisze jedno poprawne pole i poda nazwę techniki, która do niego prowadzi. Dzięki temu to mała lekcja, a nie spoiler.',
        ],
      },
      {
        heading: 'Dla telefonów i klawiatur',
        paragraphs: [
          'Dotknij pola i użyj klawiatury cyfr, która pokazuje, ile sztuk każdej cyfry jeszcze brakuje. Na komputerze przesuwasz się strzałkami, cyfry wpisujesz klawiszami numerycznymi, a klawiszem N włączasz notatki. Gra zapisuje się automatycznie, więc możesz zamknąć kartę i wrócić później, nawet bez internetu.',
        ],
      },
      {
        heading: 'Znajdź swój poziom',
        paragraphs: [
          'Dopiero zaczynasz? Wybierz poziom Łatwe i przeczytaj, jak grać w sudoku. Szukasz wyzwania? Poziomy Trudne i Ekspert wymagają układów takich jak X-Wing i XY-Wing, a wszystkie opisują nasze poradniki. Wolisz wspólną rywalizację? Sudoku dnia jest takie samo dla wszystkich.',
        ],
      },
    ],
    faq: [
      {
        question: 'Czy Sudoku Toki naprawdę jest darmowe?',
        answer: 'Tak. Nie ma kont, płatnych blokad ani limitu liczby łamigłówek, w które możesz zagrać.',
      },
      {
        question: 'Czy mogę grać bez połączenia z internetem?',
        answer:
          'Tak. Po załadowaniu strony możesz zainstalować ją jak aplikację i dalej grać w pobrane wcześniej sudoku.',
      },
      {
        question: 'Czy sudoku zawsze da się rozwiązać logiką?',
        answer:
          'Tak. Każde sudoku ma jedno rozwiązanie, a jego poziom wynika z technik, których wymaga, a nie z liczby podanych cyfr.',
      },
      {
        question: 'Gdzie zapisuje się mój postęp?',
        answer: 'Tylko w Twojej przeglądarce, na Twoim urządzeniu. Nic nie trafia na serwer.',
      },
    ],
  },
  levels: {
    easy: {
      title: 'Sudoku łatwe – darmowe dla początkujących | Sudoku Toki',
      description:
        'Sudoku łatwe za darmo: łamigłówki dla początkujących, do których wystarczą podstawowe techniki, z notatkami, podpowiedziami i zapisem gry.',
      h1: 'Sudoku łatwe',
      lead: 'Sudoku łatwe to łagodne łamigłówki, do których wystarczą dwie podstawowe techniki: pojedynczy kandydat i ukryta jedynka. Świetny początek.',
      sections: [
        {
          heading: 'Co sprawia, że sudoku jest łatwe?',
          paragraphs: [
            'Łatwe sudoku da się rozwiązać samym pojedynczym kandydatem i ukrytą jedynką. Pojedynczy kandydat to pole, do którego pasuje już tylko jedna cyfra. Ukryta jedynka to cyfra, która ma tylko jedno możliwe miejsce w wierszu, kolumnie lub bloku. Jeśli wypatrzysz te dwa układy, rozwiążesz każde sudoku na tej stronie.',
            'Poziom oceniamy po technikach, których wymaga łamigłówka, a nie po liczbie cyfr na planszy. Łatwe sudoku zaczyna się też od wielu cyfr danych, więc zawsze czeka na Ciebie jakiś następny ruch.',
          ],
        },
        {
          heading: 'Wskazówki dla początkujących',
          paragraphs: [
            'Sprawdzaj jedną cyfrę naraz. Zobacz, gdzie stoi piątka, i skreśl resztę jej wiersza, kolumny i bloku. Pozostałe luki często wskazują jedno pole. Jeśli chcesz zobaczyć logikę wyjaśnioną krok po kroku, naciśnij Podpowiedź i przeczytaj nazwę pokazanej techniki. Nie spiesz się. Na tym poziomie ważniejsza od tempa jest systematyczność: przejdź po kolei przez wszystkie cyfry od 1 do 9, a potem zacznij od początku. Zwykle po jednym lub dwóch okrążeniach plansza zaczyna się szybko wypełniać.',
          ],
        },
      ],
      faq: [
        {
          question: 'Czy łatwe sudoku wymaga zgadywania?',
          answer: 'Nigdy. Każde łatwe sudoku można dokończyć pojedynczym kandydatem i ukrytą jedynką.',
        },
        {
          question: 'Czy w łatwych sudoku warto używać notatek?',
          answer: 'Nie musisz, ale notatki ułatwiają dostrzeganie ukrytych jedynek. Włączysz je przyciskiem Notatki albo klawiszem N.',
        },
        {
          question: 'Ile trwa łatwe sudoku?',
          answer: 'Większość graczy kończy w pięć do piętnastu minut. Czas i Twój rekord zapisują się na urządzeniu.',
        },
      ],
    },
    medium: {
      title: 'Sudoku średnie – darmowe łamigłówki online | Sudoku Toki',
      description:
        'Sudoku średnie online za darmo: łamigłówki z nagą parą, wskazującą parą i redukcją blok-linia, z notatkami, podpowiedziami i zapisem postępu.',
      h1: 'Sudoku średnie',
      lead: 'Sudoku średnie to krok wyżej niż podstawy. Same pojedyncze cyfry już nie wystarczą, więc notatki zaczynają się opłacać.',
      sections: [
        {
          heading: 'Czego się spodziewać',
          paragraphs: [
            'W średnich sudoku w pewnym momencie kończą się pojedyncze cyfry. Aby grać dalej, potrzebujesz jednej z trzech technik: nagiej pary, wskazującej pary lub redukcji blok-linia. Każda z nich usuwa kandydatów z notatek, aż znów pojawi się pojedyncza cyfra.',
            'Na tym poziomie notatki przestają być opcją. Uzupełnij kandydatów w obszarze, poszukaj dwóch pól z tymi samymi dwiema cyframi, a plansza zacznie się otwierać.',
          ],
        },
        {
          heading: 'Dobry sposób na postępy',
          paragraphs: [
            'Jeśli średnie sudoku się zacina, sprawdź w każdym bloku, czy któraś cyfra nie jest ograniczona do jednego wiersza lub jednej kolumny. To wskazująca para, która usuwa tę cyfrę z reszty linii. Poradniki pokazują każdy układ na rysunku.',
            'Nie śpiesz się z wpisaniem cyfry tylko dlatego, że wygląda prawdopodobnie. Na tym poziomie szybkie zgadywanie zwykle zaczyna błąd, a powolna, dokładna eliminacja prawie zawsze prowadzi do celu. Warto też po każdym wpisaniu cyfry skreślić ją w notatkach całego wiersza, kolumny i bloku. Zadbane notatki to połowa sukcesu przy sudoku na tym poziomie.',
          ],
        },
      ],
      faq: [
        {
          question: 'Jakich technik wymagają średnie sudoku?',
          answer: 'Nagiej pary, wskazującej pary i redukcji blok-linia, oprócz podstawowych pojedynczych cyfr.',
        },
        {
          question: 'Dlaczego to sudoku wydało się trudniejsze od poprzedniego średniego?',
          answer: 'Trudność zależy od wymaganej techniki i długości łańcucha rozumowania, więc pewne różnice są naturalne.',
        },
        {
          question: 'Czy mogę dostać podpowiedź bez psucia zabawy?',
          answer: 'Przycisk Podpowiedź wpisuje jedno pole i podaje nazwę techniki, więc następnym razem rozpoznasz ten układ sam.',
        },
      ],
    },
    hard: {
      title: 'Sudoku trudne – wymagające darmowe łamigłówki | Sudoku Toki',
      description:
        'Sudoku trudne online za darmo: łamigłówki z ukrytymi parami, nagimi trójkami i X-Wing. Notatki, cofanie, podpowiedzi i automatyczny zapis gry.',
      h1: 'Sudoku trudne',
      lead: 'Sudoku trudne to poważne łamigłówki dla graczy, którzy znają podstawy. Czekają ukryte pary, nagie trójki i X-Wing.',
      sections: [
        {
          heading: 'Techniki, które będą Ci potrzebne',
          paragraphs: [
            'Trudne sudoku wymaga co najmniej jednego z trzech zaawansowanych układów: ukrytej pary, nagiej trójki lub X-Winga. Nie chodzi w nich o zgadywanie, tylko o uważniejsze czytanie kandydatów, niż plansza na pierwszy rzut oka podpowiada.',
            'X-Wing zaskakuje najbardziej. Gdy cyfra może stać tylko w dwóch kolumnach w każdym z dwóch wierszy, musi zająć prostokąt pól, a wszystkie pozostałe pola w tych kolumnach mogą ją porzucić.',
          ],
        },
        {
          heading: 'Jak zachować porządek',
          paragraphs: [
            'Pracuj z pełnymi notatkami i aktualizuj je po każdym wpisaniu. Cofnij pomoże, gdy układ okaże się błędnym odczytaniem. Gdy naprawdę utkniesz, podpowiedź kosztuje tylko odrobinę dumy i pokazuje, jaka technika pasuje.',
            'Trudne sudoku często nagradzają cierpliwość, a nie tempo. Odłóż planszę na minutę, wróć i spójrz na inną cyfrę niż ta, na której utknął Twój wzrok. Świeże spojrzenie wypatrzy X-Winga znacznie szybciej niż zmęczone. Jeśli zależy Ci na rozwoju, po każdej podpowiedzi zatrzymaj się na chwilę i odszukaj ten sam układ na planszy samodzielnie. Po kilku powtórkach zaczniesz widzieć go od razu.',
          ],
        },
      ],
      faq: [
        {
          question: 'Czy trudne sudoku jest uczciwe?',
          answer: 'Tak. Każde ma jedno rozwiązanie, do którego dochodzi się logiką. Nigdy nie musisz zgadywać.',
        },
        {
          question: 'Czym różni się poziom Trudne od poziomu Ekspert?',
          answer: 'Trudne kończy się na X-Wingu. Ekspert wymaga Swordfisha, XY-Winga lub czegoś jeszcze głębszego.',
        },
        {
          question: 'Gdzie nauczę się X-Winga?',
          answer: 'W sekcji strategii znajdziesz poradnik z rysunkiem dla każdej techniki używanej na tej stronie, w tym dla X-Winga.',
        },
      ],
    },
    expert: {
      title: 'Sudoku ekspert – najtrudniejsze łamigłówki | Sudoku Toki',
      description:
        'Sudoku ekspert online za darmo: najtrudniejsze łamigłówki ze Swordfishem, XY-Wingiem i głębszą logiką. Podpowiedzi, notatki i zapis postępu.',
      h1: 'Sudoku ekspert',
      lead: 'Sudoku ekspert to najtrudniejsze łamigłówki na stronie: Swordfish, XY-Wing i logika, która sięga jeszcze dalej.',
      sections: [
        {
          heading: 'Dla cierpliwych rozwiązujących',
          paragraphs: [
            'Sudoku na poziomie ekspert może wymagać Swordfisha, XY-Winga lub łańcuchów rozumowania wykraczających poza techniki z naszych poradników. Wiele z nich ma tylko kilka cyfr ponad minimum, a jedna błędna notatka potrafi długo wprowadzać w błąd.',
            'Zaplanuj pół godziny lub więcej. To normalne, a zegar zatrzymuje się, kiedy tylko potrzebujesz przerwy.',
          ],
        },
        {
          heading: 'Gdy trafisz na ścianę',
          paragraphs: [
            'Zanim zaczniesz szukać czegoś egzotycznego, porównaj notatki z planszą, bo większość zacięć bierze się z przeoczonej eliminacji. Jeśli nadal ani rusz, naciśnij Podpowiedź. W najtrudniejszych pozycjach zobaczysz Zaawansowana logika, co znaczy, że żadna nazwana technika z naszej listy nie wskazuje następnego pola.',
            'Ukończenie sudoku na poziomie ekspert bez ani jednej podpowiedzi to prawdziwe osiągnięcie, więc nie zniechęcaj się, jeśli potrzebujesz jednej lub dwóch. Każda podpowiedź pokazuje układ, którego możesz szukać następnym razem. Warto też korzystać z przycisku Cofnij bez wahania. Na tym poziomie eksperymentowanie z hipotezą w głowie jest normalne, a wrócenie do bezpiecznej pozycji nie jest porażką.',
          ],
        },
      ],
      faq: [
        {
          question: 'Czy sudoku na poziomie ekspert na pewno ma jedno rozwiązanie?',
          answer: 'Tak. Przed publikacją każde sudoku jest sprawdzane pod kątem jedynego rozwiązania.',
        },
        {
          question: 'Co znaczy Zaawansowana logika w podpowiedzi?',
          answer: 'Żadna z dziesięciu technik z naszych poradników nie wskazuje następnego ruchu, więc podpowiedź po prostu odsłania poprawne pole.',
        },
        {
          question: 'Czy mogę wstrzymać grę na poziomie ekspert?',
          answer: 'Tak. Pauza zatrzymuje zegar i ukrywa planszę, a gra zapisuje się, gdy wyjdziesz.',
        },
      ],
    },
  },
  daily: {
    title: 'Sudoku dnia – dzisiejsza łamigłówka | Sudoku Toki',
    description:
      'Dzisiejsze darmowe sudoku dnia, to samo dla wszystkich graczy. Podtrzymuj serię zwycięstw i przeglądaj archiwum dawnych sudoku dnia.',
    h1: 'Sudoku dnia',
    lead: 'Sudoku dnia to jedna łamigłówka dziennie, taka sama dla wszystkich. Wygraj w danym dniu, aby przedłużyć serię.',
    sections: [
      {
        heading: 'Jak działa sudoku dnia',
        paragraphs: [
          'Nowa łamigłówka pojawia się o północy czasu UTC. Każdy na świecie dostaje tę samą, a trudność zależy od dnia tygodnia: łagodnie w poniedziałek i wtorek, trudniej ku weekendowi, a sobota jest zarezerwowana dla sudoku na poziomie ekspert.',
          'Wygraj przed końcem dnia UTC, a Twoja seria dzienna wzrośnie o jeden. Opuścisz dzień, a seria zacznie się od nowa, ale najdłuższa seria zawsze zostaje w statystykach.',
        ],
      },
      {
        heading: 'Nadrób zaległe dni',
        paragraphs: [
          'Każda łamigłówka z ostatnich dziewięćdziesięciu dni czeka w archiwum pod planszą. Archiwalne sudoku nigdy się nie zmienia, więc możesz porównywać czasy ze znajomymi i sprawdzić, kto najszybciej rozwiązał tę samą planszę. Nie liczą się one do serii.',
          'Po wygranej wynik skopiujesz przyciskiem Udostępnij i wyślesz znajomym swój czas bez zakładania konta. Nic z Twojej gry nie jest nigdzie wysyłane. Sudoku dnia to dobry pomysł na codzienny rytuał, na przykład przy porannej kawie. Wystarczy kilkanaście minut, a wspólna łamigłówka daje temat do rozmowy ze znajomymi.',
        ],
      },
    ],
    faq: [
      {
        question: 'Kiedy zmienia się sudoku dnia?',
        answer: 'O 00:00 czasu UTC każdego dnia, w tej samej chwili dla wszystkich graczy.',
      },
      {
        question: 'Czy archiwum wpływa na moją serię?',
        answer: 'Nie. Serię przedłuża tylko sudoku z bieżącego dnia UTC.',
      },
      {
        question: 'Dlaczego moja seria zniknęła?',
        answer: 'Seria zeruje się, gdy upłynie cały dzień bez wygranej. Najdłuższa seria nadal jest zapisana na Twoim urządzeniu.',
      },
    ],
  },
  archive: {
    title: 'Sudoku dnia – {date} | Sudoku Toki',
    description:
      'Sudoku dnia, {date}. Poziom: {difficulty}. Za darmo, z notatkami i podpowiedziami, na tej samej planszy co u wszystkich graczy.',
    h1: 'Sudoku dnia, {date}',
    lead: 'Poziom: {difficulty}. Dzień tygodnia: {weekday}. Archiwalne sudoku nigdy się nie zmienia.',
    previous: '← Poprzedni dzień',
    next: 'Następny dzień →',
    backToToday: 'Wróć do dzisiejszego sudoku',
    nearbyHeading: 'Sąsiednie dni',
    levelTechniques: {
      easy: 'wystarczą dwie podstawowe techniki: pojedynczy kandydat i ukryta jedynka',
      medium: 'potrzebna jest naga para, wskazująca para lub redukcja blok-linia',
      hard: 'potrzebna jest ukryta para, naga trójka lub X-Wing',
      expert: 'potrzebny jest Swordfish, XY-Wing lub jeszcze głębsza logika',
    },
    levelTips: {
      easy: 'Sprawdzaj jedną cyfrę naraz i skreślaj jej wiersz, kolumnę oraz blok. Pozostałe pola to Twoje następne ruchy.',
      medium: 'Uzupełnij notatki w całym bloku, a potem poszukaj dwóch pól z tymi samymi dwoma kandydatami.',
      hard: 'Prowadź pełne notatki i aktualizuj je po każdym wpisaniu. Układy takie jak X-Wing widać tylko w czystych notatkach.',
      expert: 'Zanim zaczniesz szukać czegoś egzotycznego, porównaj notatki z planszą, bo większość zacięć wynika z przeoczonej eliminacji.',
    },
    sections: [
      {
        heading: 'O tym sudoku',
        paragraphs: [
          'To sudoku dnia z archiwum. Dzień: {weekday}, {date}. Poziom: {difficulty}. Każdy gracz zobaczył tego dnia tę samą planszę i nigdy się ona nie zmienia, więc archiwum to uczciwe miejsce na porównanie czasów ze znajomymi.',
          'Na starcie podano {clues, plural, one {# cyfrę} few {# cyfry} many {# cyfr} other {# cyfry}}, a rozwiązanie jest dokładnie jedno. Trudność wynika z technik, których wymaga łamigłówka, a nie z liczby podanych cyfr, bo tutaj {technique}.',
        ],
      },
      {
        heading: 'Jak działa archiwum sudoku dnia',
        paragraphs: [
          'Przechowujemy tu sudoku dnia z ostatnich {days, plural, one {# dnia} few {# dni} many {# dni} other {# dni}}. Ukończenie takiego sudoku zapisuje się w statystykach jego poziomu, ale nie przedłuża serii dziennej. Robi to tylko sudoku z bieżącego dnia UTC.',
          'Użyj linków do poprzedniego i następnego dnia, aby poruszać się po archiwum, albo wróć do dzisiejszego sudoku, by podtrzymać serię.',
        ],
      },
      {
        heading: 'Wskazówka na ten poziom',
        paragraphs: ['{tip} Jeśli utkniesz, przycisk Podpowiedź wpisze jedno poprawne pole i poda nazwę techniki, która do niego prowadzi.'],
      },
    ],
    faq: [
      {
        question: 'Czy to jest to samo sudoku, które wszyscy dostali w dniu {date}?',
        answer: 'Tak. Sudoku dnia jest wybierane wyłącznie na podstawie daty, więc każdy gracz dostał dokładnie tę planszę.',
      },
      {
        question: 'Czy jego ukończenie liczy się do mojej serii?',
        answer: 'Nie. Serię przedłuża tylko sudoku z bieżącego dnia UTC, ale Twój czas nadal liczy się w statystykach.',
      },
      {
        question: 'Jak trudne jest to sudoku?',
        answer: 'Ocena: {difficulty}. Oznacza to, że {technique}.',
      },
    ],
  },
  solver: {
    title: 'Rozwiązywanie sudoku – krok po kroku | Sudoku Toki',
    description:
      'Wpisz dowolne sudoku i zobacz rozwiązanie z wyjaśnieniem każdej użytej techniki. Za darmo, błyskawicznie i prywatnie.',
    h1: 'Rozwiązywanie sudoku',
    lead: 'Wpisz dowolne sudoku i zobacz, jak się je rozwiązuje, technika po technice.',
    intro: [
      'Wpisz znane cyfry i naciśnij Rozwiąż. Solver najpierw dowodzi, że Twoje sudoku ma dokładnie jedno rozwiązanie, a potem przechodzi przez nie tak jak człowiek, nazywając każdą użytą technikę.',
      'Jeśli łamigłówka wymaga logiki wykraczającej poza nasze dziesięć technik, pozostałe pola uzupełnia przeszukiwanie i jest to wyraźnie zaznaczone.',
    ],
    labels: {
      gridLabel: 'Plansza do wpisania sudoku',
      cellLabel: 'Wiersz {row}, kolumna {col}',
      solve: 'Rozwiąż',
      clear: 'Wyczyść',
      example: 'Wczytaj przykład',
      importLabel: 'Wklej sudoku jako 81 znaków',
      importButton: 'Importuj',
      importError: 'Wklej dokładnie 81 znaków: cyfry 1–9 oraz 0 lub kropkę dla pustych pól.',
      invalid: 'Niektóre cyfry łamią zasady: ta sama cyfra występuje dwa razy w wierszu, kolumnie lub bloku.',
      noSolution: 'To sudoku nie ma rozwiązania. Sprawdź wpisane cyfry.',
      multiple: 'To sudoku ma więcej niż jedno rozwiązanie. Poniżej widać jedno z nich.',
      solved: 'Rozwiązane. Oto rozwiązanie i kroki.',
      solutionHeading: 'Rozwiązanie',
      stepsHeading: 'Kroki',
      searchStep:
        '{count, plural, one {Ostatnie # pole uzupełniono} few {Pozostałe # pola uzupełniono} many {Pozostałe # pól uzupełniono} other {Pozostałe # pola uzupełniono}} metodą przeszukiwania, bo żadna z opisanych technik nie pasuje.',
      stepPlace: '{technique}: wiersz {row}, kolumna {col} to {digit}.',
      stepEliminate: '{technique}: usuń {digits} z pól {cells}.',
      stepCount: '{count, plural, one {# krok} few {# kroki} many {# kroków} other {# kroku}}',
      showAll: 'Pokaż wszystkie kroki',
      showFewer: 'Pokaż mniej kroków',
      given: 'Dana',
      found: 'Rozwiązane',
      cellsList: 'w{row}k{col}',
    },
  },
  printable: {
    title: 'Sudoku do druku – darmowe łamigłówki | Sudoku Toki',
    description:
      'Wydrukuj darmowe sudoku na dowolnym poziomie. Wybierz poziom i liczbę łamigłówek na stronie, z rozwiązaniami na osobnej kartce.',
    h1: 'Sudoku do druku',
    lead: 'Sudoku do druku w czterech poziomach: wybierz poziom, zdecyduj, ile łamigłówek chcesz, i wydrukuj czytelną kartkę.',
    intro: [
      'Każda kartka jest przygotowana na standardowy papier A4 i US Letter, z dużymi, wyraźnymi planszami. Włącz opcję rozwiązań, aby po łamigłówkach wydrukować stronę z odpowiedziami.',
    ],
    labels: {
      difficulty: 'Poziom trudności',
      count: 'Liczba łamigłówek',
      solutions: 'Dołącz stronę z rozwiązaniami',
      generate: 'Utwórz kartkę',
      print: 'Drukuj',
      loading: 'Wczytywanie łamigłówek…',
      error: 'Nie udało się wczytać łamigłówek. Sprawdź połączenie i spróbuj ponownie.',
      puzzleTitle: 'Sudoku {number}',
      solutionsTitle: 'Rozwiązania',
      sheetHeading: '{site} · {difficulty}',
      gridLabel: 'Sudoku {number}',
    },
  },
  about: {
    title: 'O Sudoku Toki – darmowa gra sudoku online | Sudoku Toki',
    description:
      'Dlaczego powstało Sudoku Toki, jak tworzymy i oceniamy łamigłówki oraz co robimy, a czego nie robimy z Twoimi danymi.',
    h1: 'O Sudoku Toki',
    sections: [
      {
        heading: 'Czym jest ta strona',
        paragraphs: [
          'Sudoku Toki to szybka, darmowa strona z sudoku. Nie ma tu kont, wyskakujących okien ani czekania na wczytanie łamigłówki. Wszystko działa w Twojej przeglądarce, a strony to zwykłe pliki statyczne.',
        ],
      },
      {
        heading: 'Jak powstają łamigłówki',
        paragraphs: [
          'Każdą łamigłówkę wygenerował wcześniej program, który usuwa cyfry z kompletnej planszy po jednej i zostawia usunięcie tylko wtedy, gdy sudoku nadal ma dokładnie jedno rozwiązanie. Potem drugi program ocenia łamigłówkę: rozwiązuje ją jak człowiek i zapisuje najtrudniejszą potrzebną technikę.',
          'Dlatego poziom trudności mówi, co trzeba będzie umieć, a nie tylko od ilu cyfr zaczynasz. W bibliotece jest po dwa tysiące łamigłówek na każdym z czterech poziomów.',
        ],
      },
      {
        heading: 'Języki i dostępność',
        paragraphs: [
          'Strona jest dostępna w kilku językach, a każdy napisano z myślą o rodzimych czytelnikach, a nie tłumaczono słowo w słowo. Po planszy można poruszać się wyłącznie klawiaturą, a każde pole podaje czytnikom ekranu swój wiersz, kolumnę i wartość.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Polityka prywatności | Sudoku Toki',
    description:
      'Jak Sudoku Toki traktuje dane: co zostaje na Twoim urządzeniu, jak działają reklamy Google AdSense i pliki cookie oraz jakie masz wybory.',
    h1: 'Polityka prywatności',
    updated: 'Ostatnia aktualizacja: 1 grudnia 2026',
    sections: [
      {
        heading: 'W skrócie',
        paragraphs: [
          'Sudoku Toki nie ma kont i nigdy nie prosi o dane osobowe, a Twoje gry zostają w przeglądarce. Aby strona mogła być bezpłatna, wyświetlamy reklamy z Google AdSense i używamy Google Tag Manager do anonimowego pomiaru korzystania ze strony. Te usługi Google mogą używać plików cookie i podobnych technologii, jak wyjaśniono poniżej.',
        ],
      },
      {
        heading: 'Co zapisuje się na Twoim urządzeniu',
        paragraphs: [
          'Aby zapisać grę i statystyki, strona korzysta z pamięci lokalnej przeglądarki. Są w niej bieżące sudoku, notatki, czas, najlepsze czasy, liczba wygranych, seria dzienna i wybrany motyw. Te dane nigdy nie opuszczają Twojego urządzenia i możesz je w każdej chwili usunąć, czyszcząc dane witryny w przeglądarce.',
          'Jeśli przeglądarka blokuje pamięć lokalną, gra nadal działa, ale postęp przepada po zamknięciu strony.',
        ],
      },
      {
        heading: 'Używanie offline',
        paragraphs: [
          'Stronę można zainstalować jak aplikację. W tym celu przeglądarka przechowuje w pamięci podręcznej kopię stron i otwartych plików z łamigłówkami, aby działały bez połączenia.',
        ],
      },
      {
        heading: 'Hosting',
        paragraphs: [
          'Strona jest hostowana w usłudze Vercel. Jak każdy host internetowy, Vercel przetwarza techniczne dane żądań, takie jak adresy IP, aby dostarczać i chronić stronę. Podlega to własnej polityce prywatności Vercel, a my tych informacji nie wykorzystujemy.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Nie znaleziono strony | Sudoku Toki',
    description: 'Strona, której szukasz, nie istnieje.',
    h1: 'Nie znaleziono strony',
    text: 'Nie udało się znaleźć tej strony. Mogła zostać przeniesiona albo w adresie jest literówka.',
    link: 'Zagraj w sudoku',
  },
  strategyIndex: {
    title: 'Strategie sudoku – wszystkie techniki | Sudoku Toki',
    description:
      'Poznaj wszystkie techniki rozwiązywania sudoku, od pojedynczego kandydata po Swordfisha. Poradniki krok po kroku z rysunkami, od łatwych do eksperckich.',
    h1: 'Strategie sudoku',
    lead: 'Dziesięć technik, od pierwszej, którą poznaje każdy gracz, po układy, na których polegają eksperci. Każdy poradnik ma rysunek i przykład.',
    levelHeadings: {
      easy: 'Techniki łatwe',
      medium: 'Techniki średnie',
      hard: 'Techniki trudne',
      expert: 'Techniki eksperckie',
    },
  },
};
