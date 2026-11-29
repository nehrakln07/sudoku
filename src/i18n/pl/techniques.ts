export const techniques = {
  'naked-single': {
    name: 'Pojedynczy kandydat',
    summary: 'Pole, do którego pasuje już tylko jedna cyfra.',
    title: 'Pojedynczy kandydat – technika sudoku | Sudoku Haven',
    description:
      'Poznaj pojedynczego kandydata (Naked Single), pierwszą technikę sudoku: jak znaleźć pole z jedną możliwą cyfrą. Z rysunkiem i wskazówkami.',
    intro: [
      'Pojedynczy kandydat (po angielsku Naked Single) to puste pole, w którym została tylko jedna możliwa cyfra. Wszystkie pozostałe są już w jego wierszu, kolumnie lub bloku, więc brakująca cyfra musi tam trafić.',
      'To najprostsza technika w sudoku i ta, z której korzystasz najczęściej.',
    ],
    steps: [
      'Wybierz puste pole i wypisz cyfry, które są już w jego wierszu, kolumnie i bloku.',
      'Skreśl te cyfry z listy od 1 do 9.',
      'Jeśli zostanie dokładnie jedna cyfra, wpisz ją.',
      'Możesz też najpierw uzupełnić notatki: pole z jedną notatką to pojedynczy kandydat.',
    ],
    example: {
      label: 'Plansza sudoku, na której środkowe pole widzi wszystkie cyfry oprócz 7',
      caption: 'Zaznaczone pole widzi w wierszu 1, 2, 8, w kolumnie 3 i 4, a w bloku 5, 6, 9. Zostaje tylko 7.',
    },
    tips: [
      'Zacznij od pól, w których wiersz, kolumna i blok są prawie pełne.',
      'Po każdym wpisaniu sprawdź pola w tym samym wierszu, kolumnie i bloku: któreś mogło właśnie stać się pojedynczym kandydatem.',
    ],
  },
  'hidden-single': {
    name: 'Ukryta jedynka',
    summary: 'Cyfra z tylko jednym miejscem w wierszu, kolumnie lub bloku.',
    title: 'Ukryta jedynka – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj ukrytą jedynkę (Hidden Single): jak znaleźć jedyne pole dla cyfry w wierszu, kolumnie lub bloku. Z rysunkiem i wskazówkami.',
    intro: [
      'Ukryta jedynka (po angielsku Hidden Single) to cyfra, która pasuje tylko do jednego pola w wierszu, kolumnie lub bloku, nawet jeśli to pole ma jeszcze innych kandydatów. Cyfra jest ukryta wśród pozostałych notatek.',
      'Ukryte jedynki to druga podstawowa technika i otwierają większość łatwych sudoku.',
    ],
    steps: [
      'Wybierz cyfrę i blok, wiersz lub kolumnę, w których jeszcze jej nie ma.',
      'Skreśl każde pole, które widzi tę cyfrę w swoim wierszu lub kolumnie.',
      'Jeśli zostanie tylko jedno puste pole, cyfra trafia właśnie tam.',
      'Powtórz to dla pozostałych cyfr i obszarów.',
    ],
    example: {
      label: 'Plansza sudoku, na której tylko prawe dolne pole lewego górnego bloku może zawierać 5',
      caption: 'Cztery piątki blokują wszystkie pola lewego górnego bloku z wyjątkiem zaznaczonego, więc 5 musi trafić właśnie tam.',
    },
    tips: [
      'Zacznij od bloków. Trzy lub cztery kopie cyfry często zostawiają w bloku jedną lukę.',
      'Korzystaj z notatek. Cyfra, która w danym obszarze występuje w notatkach tylko jednego pola, to ukryta jedynka.',
    ],
  },
  'naked-pair': {
    name: 'Naga para',
    summary: 'Dwa pola w obszarze z tymi samymi dwoma kandydatami.',
    title: 'Naga para – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj nagą parę (Naked Pair): jak dwa pola z tymi samymi dwoma kandydatami pozwalają usunąć te cyfry z reszty obszaru.',
    intro: [
      'Naga para (po angielsku Naked Pair) to dwa pola w tym samym wierszu, kolumnie lub bloku, które mają dokładnie tych samych dwóch kandydatów. Te dwie cyfry muszą zająć te dwa pola, więc nie mogą trafić nigdzie indziej w obszarze.',
      'Możesz zatem skreślić obie cyfry w notatkach wszystkich pozostałych pól tego obszaru.',
    ],
    steps: [
      'Uzupełnij notatki w wierszu, kolumnie lub bloku.',
      'Poszukaj dwóch pól, które mają te same dwie cyfry i nic więcej.',
      'Usuń te dwie cyfry ze wszystkich pozostałych pól obszaru.',
      'Sprawdź, czy któreś pole ma teraz tylko jednego kandydata.',
    ],
    example: {
      label: 'Górny wiersz z dwoma polami z kandydatami 2 i 7 oraz trzecim polem z kandydatami 2, 5 i 7',
      caption: 'Dwa pola mają kandydatów 2 i 7. Trzecie pole traci obie cyfry i zostaje mu 5.',
    },
    tips: [
      'Pary najłatwiej dostrzec w obszarach z niewielką liczbą pustych pól.',
      'Ten sam pomysł działa w nagiej trójce, którą opisujemy w osobnym poradniku.',
    ],
  },
  'pointing-pair': {
    name: 'Wskazująca para',
    summary: 'Cyfra ograniczona w bloku do jednego wiersza lub jednej kolumny.',
    title: 'Wskazująca para – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj wskazującą parę i trójkę (Pointing Pair): gdy cyfra w bloku leży na jednej linii, możesz usunąć ją z reszty tej linii.',
    intro: [
      'Wskazująca para (po angielsku Pointing Pair) pojawia się, gdy wszyscy kandydaci danej cyfry w bloku leżą w jednym wierszu lub jednej kolumnie. Cyfra musi trafić na tę linię w obrębie bloku, więc nie może wystąpić na tej samej linii poza blokiem.',
      'Ten sam układ z trzema polami nazywamy wskazującą trójką i działa on tak samo.',
    ],
    steps: [
      'Wybierz blok i cyfrę, której jeszcze w nim nie ma.',
      'Sprawdź, czy wszyscy jej kandydaci w bloku leżą w jednym wierszu lub jednej kolumnie.',
      'Jeśli tak, usuń tę cyfrę z pozostałych pól tego wiersza lub tej kolumny poza blokiem.',
      'Poszukaj pojedynczych cyfr, które właśnie się ujawniły.',
    ],
    example: {
      label: 'Lewy górny blok, w którym 6 może stać tylko w górnym wierszu, i skreślone 6 w reszcie tego wiersza',
      caption: 'W bloku 6 pasuje tylko w pierwszym wierszu. Dlatego usuwamy 6 z reszty tego wiersza.',
    },
    tips: [
      'Szukaj bloków, w których dwa wiersze są zablokowane przez tę samą cyfrę.',
      'Redukcja blok-linia to lustrzane odbicie tej techniki.',
    ],
  },
  'box-line-reduction': {
    name: 'Redukcja blok-linia',
    summary: 'Cyfra w wierszu lub kolumnie ograniczona do jednego bloku.',
    title: 'Redukcja blok-linia – technika sudoku | Sudoku Haven',
    description:
      'Poznaj redukcję blok-linia (Box-Line Reduction): gdy cyfra w wierszu lub kolumnie leży w jednym bloku, usuń ją z reszty tego bloku.',
    intro: [
      'Redukcja blok-linia (po angielsku Box-Line Reduction, zwana też claiming) działa w odwrotną stronę niż wskazująca para. Jeśli wszyscy kandydaci cyfry w wierszu lub kolumnie leżą w jednym bloku, to cyfra musi być w tym bloku, więc można ją usunąć z pozostałych pól bloku.',
    ],
    steps: [
      'Wybierz wiersz lub kolumnę i cyfrę, której jeszcze w nich nie ma.',
      'Sprawdź, czy wszystkie pola kandydatów leżą w jednym bloku.',
      'Jeśli tak, usuń tę cyfrę z pól bloku, które leżą poza tą linią.',
      'Poszukaj pojedynczych cyfr, które dzięki temu się pojawiły.',
    ],
    example: {
      label: 'Górny wiersz, w którym 4 może stać tylko w pierwszym bloku, i skreślone 4 w pozostałych polach tego bloku',
      caption: 'W górnym wierszu 4 pasuje tylko w pierwszym bloku. Pozostałe pola tego bloku nie mogą być czwórką.',
    },
    tips: [
      'Najlepiej szukać w wierszach i kolumnach, które są prawie pełne.',
      'Razem ze wskazującą parą nazywamy ją technikami przecięć.',
    ],
  },
  'hidden-pair': {
    name: 'Ukryta para',
    summary: 'Dwie cyfry, które pasują tylko do tych samych dwóch pól w obszarze.',
    title: 'Ukryta para – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj ukrytą parę (Hidden Pair): dwie cyfry, które mieszczą się tylko w dwóch polach obszaru, pozwalają usunąć z nich wszystkich innych kandydatów.',
    intro: [
      'Ukryta para (po angielsku Hidden Pair) to dwie cyfry, które w jednym obszarze mogą trafić tylko do tych samych dwóch pól. Te pola muszą więc zawierać właśnie te cyfry, a wszyscy pozostali kandydaci w nich odpadają.',
      'To lustrzane odbicie nagiej pary: zamiast dwóch pól z dwoma kandydatami para chowa się wśród dodatkowych kandydatów.',
    ],
    steps: [
      'Uzupełnij notatki i wybierz wiersz, kolumnę lub blok.',
      'Znajdź dwie cyfry, które występują dokładnie w tych samych dwóch polach.',
      'Usuń wszystkich pozostałych kandydatów z tych dwóch pól.',
      'Sprawdź, czy pojawiły się pojedyncze cyfry lub pary.',
    ],
    example: {
      label: 'Górny wiersz, w którym 3 i 8 występują tylko w dwóch polach, a pozostali kandydaci w tych polach są skreśleni',
      caption: 'Cyfry 3 i 8 występują tylko w dwóch polach wiersza, więc te pola zachowują wyłącznie 3 i 8.',
    },
    tips: [
      'Policz, ile razy każda cyfra występuje w obszarze. Cyfra, która jest tylko dwa razy, to kandydat na parę.',
      'Ukrytą parę często łatwiej znaleźć niż nagą trójkę.',
    ],
  },
  'naked-triple': {
    name: 'Naga trójka',
    summary: 'Trzy pola w obszarze, których kandydaci pochodzą tylko z trzech cyfr.',
    title: 'Naga trójka – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj nagą trójkę (Naked Triple): trzy pola z trzema wspólnymi kandydatami pozwalają usunąć te cyfry z reszty obszaru.',
    intro: [
      'Naga trójka (po angielsku Naked Triple) to trzy pola w jednym obszarze, których kandydaci razem tworzą tylko trzy cyfry. Nie każde pole musi mieć wszystkie trzy. Na przykład pola mogą mieć 1/5, 5/9 i 1/9.',
      'Skoro trzy pola zużywają te trzy cyfry, można je usunąć ze wszystkich pozostałych pól obszaru.',
    ],
    steps: [
      'Znajdź w obszarze trzy pola, z których każde ma dwóch lub trzech kandydatów.',
      'Sprawdź, czy suma ich kandydatów to dokładnie trzy cyfry.',
      'Usuń te trzy cyfry ze wszystkich pozostałych pól obszaru.',
      'Poszukaj pojedynczych cyfr, które się pojawiły.',
    ],
    example: {
      label: 'Górny wiersz z trzema polami z kombinacjami 1, 5 i 9 oraz dwoma innymi polami, które tracą te cyfry',
      caption: 'Trzy pola korzystają tylko z cyfr 1, 5 i 9. Te cyfry znikają z pozostałych pól wiersza.',
    },
    tips: [
      'Zestawy takie jak 12, 23 i 13 tworzą trójkę tak samo jak 123, 123 i 123.',
      'Najpierw szukaj pary. Trójki zdarzają się rzadziej.',
    ],
  },
  'x-wing': {
    name: 'X-Wing',
    summary: 'Prostokąt jednej cyfry w dwóch wierszach i dwóch kolumnach.',
    title: 'X-Wing – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj technikę X-Wing: jak cyfra ograniczona w dwóch wierszach do tych samych dwóch kolumn pozwala usunąć ją z reszty tych kolumn.',
    intro: [
      'X-Wing (nazwy nie tłumaczymy, bo polscy gracze używają angielskiej) dotyczy jednej cyfry i czterech pól tworzących prostokąt. Jeśli w dwóch wierszach cyfra może stać tylko w tych samych dwóch kolumnach, to musi zająć dwa przeciwległe rogi prostokąta. Tak czy inaczej każda z tych kolumn dostaje tę cyfrę w jednym z dwóch wierszy.',
      'Można więc usunąć tę cyfrę ze wszystkich pozostałych pól w tych dwóch kolumnach. Ta sama logika działa po zamianie wierszy i kolumn.',
    ],
    steps: [
      'Wybierz cyfrę i znajdź dwa wiersze, w których ma dokładnie dwa pola kandydatów.',
      'Sprawdź, czy oba wiersze używają tych samych dwóch kolumn.',
      'Usuń cyfrę ze wszystkich pozostałych pól w tych dwóch kolumnach.',
      'Spróbuj tego samego z kolumnami jako liniami bazowymi.',
    ],
    example: {
      label: 'Plansza z prostokątem czterech pól z kandydatem 6 i trzema innymi polami ze skreśloną szóstką',
      caption: 'Szóstka zajmuje w dwóch wierszach te same dwie kolumny, tworząc X-Wing. Wszystkie inne szóstki w tych kolumnach znikają.',
    },
    tips: [
      'Zanim zaczniesz szukać, zaznacz w notatkach jedną cyfrę na całej planszy.',
      'X-Wing to Swordfish o rozmiarze dwa. Swordfish rozszerza ten pomysł na trzy wiersze.',
    ],
  },
  'xy-wing': {
    name: 'XY-Wing',
    summary: 'Pole środkowe i dwa pola skrzydłowe, które wykluczają wspólną cyfrę.',
    title: 'XY-Wing – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj technikę XY-Wing: układ trzech pól z dwoma kandydatami każde, który pozwala usunąć cyfrę z pól widzących oba skrzydła.',
    intro: [
      'XY-Wing (nazwy nie tłumaczymy, bo polscy gracze używają angielskiej) korzysta z trzech pól, z których każde ma dokładnie dwóch kandydatów. Pole środkowe (pivot) ma X i Y. Jedno skrzydło, które widzi pole środkowe, ma X i Z. Drugie skrzydło, które też widzi pole środkowe, ma Y i Z.',
      'Cokolwiek przyjmie pole środkowe, jedno ze skrzydeł stanie się Z. Dlatego żadne pole widzące oba skrzydła nie może być Z.',
    ],
    steps: [
      'Znajdź pole z dokładnie dwoma kandydatami, X i Y. To pole środkowe.',
      'Znajdź skrzydło, które widzi pole środkowe i ma X oraz nową cyfrę Z.',
      'Znajdź drugie skrzydło, które widzi pole środkowe i ma Y oraz Z.',
      'Usuń Z ze wszystkich pól, które widzą oba skrzydła.',
    ],
    example: {
      label: 'Trzy zaznaczone pola z dwoma kandydatami każde i czwarte pole ze skreśloną cyfrą 3',
      caption: 'Pole środkowe ma 1 i 2, a skrzydła mają 1 i 3 oraz 2 i 3. Pole widzące oba skrzydła nie może być trójką.',
    },
    tips: [
      'Szukaj najpierw pól z dwoma kandydatami. Tylko one mogą być polem środkowym i skrzydłami.',
      'Dokładnie sprawdź, czy oba skrzydła widzą pole środkowe. Cała logika tego układu opiera się na tym, co widzą pola.',
    ],
  },
  swordfish: {
    name: 'Swordfish',
    summary: 'X-Wing rozszerzony na trzy wiersze i trzy kolumny.',
    title: 'Swordfish (miecznik) – technika sudoku wyjaśniona | Sudoku Haven',
    description:
      'Poznaj technikę Swordfish (miecznik): układ jednej cyfry w trzech wierszach, który usuwa ją z reszty trzech kolumn.',
    intro: [
      'Swordfish (po polsku czasem miecznik) rozszerza X-Wing na trzy linie. Dla jednej cyfry weź trzy wiersze, w których ma ona dwa lub trzy pola kandydatów, wszystkie w tych samych trzech kolumnach. Cyfra musi zająć po jednym polu w każdym wierszu, więc wykorzysta wszystkie trzy kolumny.',
      'Każdego innego kandydata tej cyfry w tych kolumnach można usunąć. Układ działa też po zamianie wierszy i kolumn.',
    ],
    steps: [
      'Wybierz cyfrę i znajdź trzy wiersze, w których ma dwa lub trzy pola kandydatów.',
      'Sprawdź, czy wszystkie te pola leżą w tych samych trzech kolumnach.',
      'Usuń cyfrę ze wszystkich pozostałych pól w tych trzech kolumnach.',
      'Powtórz to z kolumnami jako liniami bazowymi.',
    ],
    example: {
      label: 'Plansza z sześcioma czwórkami kandydatami w trzech wierszach i trzech kolumnach oraz trzema innymi skreślonymi czwórkami',
      caption: 'Trzy wiersze mają czwórkę tylko w tych samych trzech kolumnach. Inne czwórki w tych kolumnach można usunąć.',
    },
    tips: [
      'Nie każdy wiersz musi używać wszystkich trzech kolumn. Wiersz może mieć tylko dwie z nich.',
      'Jeśli nie widzisz Swordfisha, poszukaj najpierw X-Winga. Zdarza się znacznie częściej.',
    ],
  },
};
