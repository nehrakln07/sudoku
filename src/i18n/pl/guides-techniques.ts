/**
 * Rozbudowane poradniki, po jednym na technikę. Każdy fakt dotyczy tego, jak działa technika;
 * każda liczba na stronie (jak często potrzebują jej nasze łamigłówki, przykład na planszy)
 * jest liczona podczas budowania strony z biblioteki łamigłówek i nigdy nie jest wpisana ręcznie.
 */
export const techniqueGuides = {
  'naked-single': {
    title: 'Pojedynczy kandydat w sudoku: jak go znaleźć',
    description:
      'Czym jest pojedynczy kandydat w sudoku, jak znaleźć go w kilka sekund, przykład z oznaczeniami pól i błędy, których warto unikać.',
    h1: 'Pojedynczy kandydat w sudoku',
    definition:
      'Pojedynczy kandydat to puste pole sudoku, w którym została tylko jedna możliwa cyfra, ponieważ wszystkie pozostałe są już w jego wierszu, kolumnie lub bloku. Ta ostatnia cyfra musi tam trafić. To najprostsza technika sudoku i ta, po którą gracze sięgają najczęściej, wypełniając planszę.',
    whenToUse: [
      'Wokół pola plansza jest prawie pełna: jego wiersz, kolumna i blok zawierają już po kilka cyfr.',
      'Po wpisaniu cyfry chcesz sprawdzić, na które sąsiednie pola wpłynęła.',
      'Korzystasz z notatek i jedno pole ma już tylko jedną notatkę.',
      'Zacinasz się na trudniejszym układzie, więc czas jeszcze raz przejrzeć planszę pod kątem podstaw.',
    ],
    spot: [
      'Wybierz puste pole, najlepiej takie, którego wiersz, kolumna i blok są już dość zapełnione.',
      'Wypisz cyfry z wiersza tego pola, a potem dodaj te z jego kolumny i bloku.',
      'Skreśl te cyfry z listy od 1 do 9.',
      'Jeśli została dokładnie jedna cyfra, wpisz ją. Jeśli zostały dwie lub więcej, przejdź do innego pola.',
      'Po wpisaniu cyfry spójrz na 20 pól, które dzielą z nią wiersz, kolumnę lub blok. Każde z nich mogło stracić kandydata i stać się pojedynczym kandydatem.',
    ],
    why: [
      'W sudoku każda cyfra występuje dokładnie raz w każdym wierszu, kolumnie i bloku. Pole widzi 20 innych pól: osiem w swoim wierszu, osiem w swojej kolumnie i jeszcze cztery w bloku, które nie leżą w tym wierszu ani w tej kolumnie. Każda cyfra, która pojawia się wśród tych 20 pól, jest dla niego wykluczona.',
      'Gdy wykluczonych jest osiem różnych cyfr, dziewiąta jest jedyną dozwoloną wartością. Nie ma czego porównywać ani zgadywać: pole jest wymuszone tym, co już stoi na planszy.',
      'Pojedynczy kandydat nie wymaga żadnych przygotowań, wystarczy plansza przed oczami. W naszej drabince trudności stoi na samym dole, bo łatwe sudoku nigdy nie potrzebuje niczego trudniejszego niż pojedynczy kandydat albo ukryta jedynka.',
      'Gdy dostrzegasz pojedynczych kandydatów szybko, kolejna umiejętność to zauważenie, że już ich nie ma. To moment, by włączyć notatki i poszukać ukrytych jedynek, a potem eliminacji, takich jak pary.',
    ],
    facts: { cells: '1 pole', effect: 'Wpisuje jedną cyfrę' },
    compare:
      'Pojedynczy kandydat zaczyna od jednego pola i pyta, jakie cyfry jeszcze w nim mogą stanąć. Ukryta jedynka zaczyna od jednego obszaru i pyta, które pole może jeszcze przyjąć daną cyfrę. Oba spojrzenia prowadzą do tego samego rodzaju wymuszonego ruchu z przeciwnych stron, dlatego doświadczeni gracze naprzemiennie z nich korzystają.',
    mistakes: [
      'Pominięcie cyfry w bloku. Wiersz i kolumnę sprawdza się starannie, a o bloku łatwo zapomnieć, choć też wyklucza cyfry.',
      'Wliczenie cyfry, która jest tylko notatką. Inne cyfry wykluczają wyłącznie cyfry wpisane, nigdy notatki.',
      'Wpisanie cyfry bez ponownego sprawdzenia po długim przeglądzie. Jeśli na planszy tkwi wcześniejszy błąd, „pojedynczy kandydat” może być fałszywy.',
      'Zatrzymanie się po jednym wpisaniu. Każda nowa cyfra może stworzyć kolejnego pojedynczego kandydata w sąsiednim polu.',
    ],
    tips: [
      'Zacznij od pól w najpełniejszym bloku. Im więcej cyfr jest już w bloku, tym mniej kandydatów może mieć każde z jego pustych pól.',
      'Patrz na planszę cyfra po cyfrze, a nie tylko pole po polu. Pytanie, gdzie w bloku może jeszcze stanąć 7, to spojrzenie ukrytej jedynki i znajduje ruchy, które umykają przy patrzeniu na pola.',
      'Po wpisaniu cyfry od razu sprawdź jej 20 powiązanych pól zamiast zaczynać przegląd od początku. Pojedynczy kandydaci często pojawiają się łańcuszkiem.',
    ],
    faq: [
      {
        question: 'Czym różni się pojedynczy kandydat od ukrytej jedynki?',
        answer:
          'Pojedynczy kandydat to pole, w którym została tylko jedna możliwa cyfra. Ukryta jedynka to cyfra, która ma tylko jedno możliwe pole w wierszu, kolumnie lub bloku, nawet jeśli to pole ma jeszcze innych kandydatów. Obie techniki wpisują cyfrę, ale szuka się ich, patrząc na co innego: na pole w pierwszym przypadku, na obszar w drugim.',
      },
      {
        question: 'Czy do znalezienia pojedynczych kandydatów potrzebne są notatki?',
        answer:
          'Nie. Możesz je znaleźć, przeglądając w myślach wiersz, kolumnę i blok pola. Notatki to ułatwiają, bo pole z jedną notatką od razu widać jako pojedynczego kandydata, a opcja auto-notatek w grze uzupełnia je za Ciebie.',
      },
      {
        question: 'Czy całe sudoku można rozwiązać samymi pojedynczymi kandydatami?',
        answer:
          'Niektóre bardzo łatwe tak. Większość wymaga też ukrytych jedynek, a trudniejsze technik eliminacji, takich jak pary. Nasze łatwe sudoku są tak zbudowane, że wystarczą w nich zawsze oba rodzaje pojedynczych cyfr.',
      },
      {
        question: 'Dlaczego solver zaczyna od pojedynczych kandydatów?',
        answer:
          'To najprostszy ruch i nigdy nie wymaga notatek. Solver, który zawsze wybiera najprostszy dostępny krok, ocenia łamigłówkę po najtrudniejszej technice, jakiej naprawdę wymaga, i właśnie tak przypisujemy poziomy trudności.',
      },
    ],
  },
  'hidden-single': {
    title: 'Ukryta jedynka w sudoku: technika krok po kroku',
    description:
      'Jak znaleźć ukrytą jedynkę w sudoku: jedyne pole, do którego cyfra może jeszcze trafić w wierszu, kolumnie lub bloku. Z przykładem na planszy.',
    h1: 'Ukryta jedynka w sudoku',
    definition:
      'Ukryta jedynka to cyfra, która może stanąć tylko w jednym polu wiersza, kolumny lub bloku, choć to pole może mieć jeszcze kilku kandydatów. Skoro cyfra musi gdzieś wystąpić w obszarze, trafia właśnie tam. Ukryte jedynki rozwiązują większość łatwych i wiele średnich sudoku.',
    whenToUse: [
      'W bloku, wierszu lub kolumnie brakuje cyfry, a kilka jej kopii stoi już gdzie indziej na planszy.',
      'Przegląd pod kątem pojedynczych kandydatów przestał dawać ruchy.',
      'Masz włączone notatki i cyfra występuje w notatkach tylko jednego pola w obszarze.',
      'Chcesz szybkiego przeglądu: wybierz jedną cyfrę i sprawdź dla niej wszystkie dziewięć bloków.',
    ],
    spot: [
      'Wybierz cyfrę, na przykład 5, oraz blok, w którym jej jeszcze nie ma.',
      'Znajdź każdą piątkę poza blokiem, która leży w wierszu lub kolumnie tego bloku. Skreśl te wiersze i kolumny wewnątrz bloku.',
      'Skreśl też każde pole bloku, które jest już wypełnione.',
      'Jeśli zostało dokładnie jedno puste pole, trafia tam 5. Jeśli dwa lub więcej, spróbuj innego bloku albo innej cyfry.',
      'Powtórz ten sam przegląd dla wierszy i kolumn, co ujawnia ukryte jedynki niewidoczne w blokach.',
    ],
    why: [
      'Każdy obszar musi zawierać każdą cyfrę dokładnie raz. Jeśli cyfra jest zablokowana we wszystkich polach obszaru oprócz jednego, jest tylko jeden sposób, by obszar dostał swoją kopię tej cyfry.',
      'Pole może nadal wyglądać na zatłoczone innymi kandydatami, dlatego jedynka jest „ukryta”. Pozostali kandydaci nie mają znaczenia: skoro cyfra jest tam wymuszona, to pole jest tą cyfrą.',
      'Ukryte jedynki to główny powód, dla którego łatwe sudoku wydają się proste. Niektórych łatwych łamigłówek z tej biblioteki nie da się dokończyć samymi pojedynczymi kandydatami, ale razem z ukrytymi jedynkami wystarczą do każdej z nich.',
      'Technika dobrze się skaluje. W rozwiązywaniu z notatkami ukryta jedynka to cyfra, która w obszarze występuje w notatkach dokładnie jednego pola, i można jej szukać systematycznie, bez żadnego zgadywania.',
    ],
    facts: { cells: '1 pole w wierszu, kolumnie lub bloku', effect: 'Wpisuje jedną cyfrę' },
    compare:
      'Pojedynczy kandydat zaczyna od pola i stwierdza, że pasuje do niego tylko jedna cyfra. Ukryta jedynka zaczyna od obszaru i stwierdza, że cyfra pasuje tylko do jednego pola. Pole może być ukrytą jedynką, mając pięciu kandydatów, a przegląd pod kątem pojedynczych kandydatów nigdy by go nie wskazał.',
    mistakes: [
      'Przeglądanie samych bloków. Wiersze i kolumny kryją jedynki, których widok blokowy nie pokaże.',
      'Zapominanie, że wpisana cyfra blokuje w bloku cały swój wiersz i całą kolumnę, a nie tylko własne pole.',
      'Uznanie przeglądu za zakończony po jednej cyfrze. Różne cyfry chowają się w różnych obszarach, więc sprawdź wszystkie dziewięć.',
      'Mylenie notatek. Ukryta jedynka wymaga, by cyfry nie było u żadnego innego kandydata w obszarze, a nie tylko w Twoich notatkach.',
    ],
    tips: [
      'Zacznij od bloków. Blok, wokół którego stoją już trzy lub cztery kopie cyfry, zwykle ma dla niej tylko jedną lukę.',
      'Bierz po jednej cyfrze i przejrzyj wszystkie dziewięć bloków, zanim przejdziesz do następnej. Najbardziej opłacają się cyfry, które na planszy są już liczne.',
      'Jeśli w wierszu lub kolumnie zostało dla cyfry tylko jedno puste pole, to także ukryta jedynka. Sprawdź linie, gdy przegląd bloków się wyczerpie.',
    ],
    faq: [
      {
        question: 'Dlaczego to się nazywa ukryta jedynka?',
        answer:
          'Zwycięskie pole nadal ma kilku kandydatów, więc właściwa cyfra jest ukryta wśród nich. Zobaczysz ją dopiero, sprawdzając cały obszar i zauważając, że żadne inne pole nie może jej przyjąć.',
      },
      {
        question: 'Co łatwiej znaleźć: pojedynczego kandydata czy ukrytą jedynkę?',
        answer:
          'Większość graczy najpierw znajduje pojedynczych kandydatów, bo dotyczą jednego pola. Ukryte jedynki wymagają trochę więcej przeglądania, ale są równie pewne. Doświadczeni gracze szukają ich najpierw w blokach, bo blok z trzema lub czterema zablokowanymi wierszami i kolumnami często ma jedną lukę.',
      },
      {
        question: 'Czy ukryte jedynki występują w trudnych sudoku?',
        answer:
          'Tak. Korzysta z nich każdy poziom, bo to najtańszy sposób na postęp, gdy plansza zaczyna się zapełniać. Udział łamigłówek z naszej biblioteki, które ich potrzebują, pokazuje tabela na tej stronie, poziom po poziomie.',
      },
      {
        question: 'Czy ukryta jedynka może być błędna?',
        answer:
          'Nie, jeśli plansza jest poprawna. Technika tylko przypomina jedną z zasad sudoku. Jeśli ukryta jedynka przeczy czemuś innemu, wcześniej wpisano błędną cyfrę, a sprzeczność to sygnał, by cofnąć się i poszukać błędu.',
      },
    ],
  },
  'naked-pair': {
    title: 'Naga para w sudoku: technika krok po kroku',
    description:
      'Naga para w sudoku: dwa pola z tymi samymi dwoma kandydatami. Jak ją znaleźć, przykład na prawdziwej planszy i najczęstsze błędy.',
    h1: 'Naga para w sudoku',
    definition:
      'Naga para to dwa pola w tym samym wierszu, kolumnie lub bloku, które mają dokładnie tych samych dwóch kandydatów i nikogo więcej. Te dwie cyfry muszą wypełnić te dwa pola, więc można je usunąć ze wszystkich pozostałych pól obszaru. Nagie pary to pierwsza technika eliminacji, jaką poznaje większość graczy.',
    whenToUse: [
      'Pojedyncze cyfry przestały działać, a w całej planszy masz uzupełnione notatki.',
      'W wierszu, kolumnie lub bloku jest kilka pustych pól i większość z nich ma tylko dwóch lub trzech kandydatów.',
      'Dwa pola w obszarze pokazują te same dwie cyfry i nic więcej.',
      'Obszar ma już tylko kilka pustych pól, bo wtedy pary widać najłatwiej.',
    ],
    spot: [
      'Uzupełnij kandydatów we wszystkich pustych polach albo włącz auto-notatki.',
      'Wybierz jeden wiersz, kolumnę lub blok i poszukaj pól z dokładnie dwoma kandydatami.',
      'Znajdź w tym obszarze dwa takie pola z tymi samymi dwiema cyframi, na przykład 3 i 8.',
      'Usuń te dwie cyfry z notatek wszystkich pozostałych pól obszaru.',
      'Sprawdź, czy któreś pole zostało sprowadzone do jednego kandydata, i poszukaj nowej pary w sąsiednich obszarach.',
    ],
    why: [
      'Dwa pola, które mogą mieć tylko cyfry 3 i 8, zużyją obie te cyfry. Jedno pole będzie trójką, drugie ósemką, choć jeszcze nie wiadomo, które jak.',
      'Obszar potrzebuje jednej trójki i jednej ósemki, a para już je zajęła. Żadne inne pole obszaru nie może być trójką ani ósemką, więc tych kandydatów można bezpiecznie skreślić.',
      'Naga para to pierwsza technika, która usuwa kandydatów zamiast wpisywać cyfrę. Ta zmiana sposobu myślenia jest ważna: od tego miejsca postęp zwykle oznacza zmniejszanie notatek, aż pojawi się pojedyncza cyfra.',
      'Wprowadza też ideę stojącą za każdą techniką podzbiorów. Jeśli n pól w obszarze może mieć razem tylko n cyfr, to te cyfry należą do tych pól. Naga trójka i techniki ukryte to ten sam pomysł w innym rozmiarze.',
    ],
    facts: { cells: '2 pola w jednym wierszu, kolumnie lub bloku', effect: 'Usuwa 2 cyfry z reszty obszaru' },
    compare:
      'Nagą parę widać w notatkach: dwa pola pokazują te same dwie cyfry i nic więcej. Ukryta para jest jej lustrzanym odbiciem: dwie cyfry występują tylko w dwóch polach, ale te pola mają też innych kandydatów. Naga para usuwa cyfry z innych pól, a ukryta para usuwa cyfry z własnych pól pary.',
    mistakes: [
      'Uznanie dwóch pól za parę, gdy mają wspólną tylko jedną cyfrę. Oba pola muszą mieć dokładnie tych samych dwóch kandydatów.',
      'Wliczenie pola z trzema kandydatami. Pole pary ma dwóch kandydatów i ani jednego więcej, inaczej to część innego układu.',
      'Usuwanie cyfr z pól samej pary. Eliminacja dotyczy wyłącznie pozostałych pól obszaru.',
      'Stosowanie pary do dwóch obszarów, które tylko wyglądają na ustawione w jednej linii. Pola muszą leżeć w tym samym wierszu, tej samej kolumnie lub tym samym bloku.',
    ],
    tips: [
      'Zacznij od obszarów z najmniejszą liczbą pustych pól. Pary najłatwiej dostrzec, gdy zostają tylko cztery lub pięć pól.',
      'Najpierw szukaj pól z dwoma kandydatami i porównuj każde z pozostałymi takimi polami w jego wierszu, kolumnie i bloku.',
      'Po każdej parze sprawdź pola, które zmieniono. Naga para często zostawia w tym samym obszarze pojedynczą cyfrę.',
    ],
    faq: [
      {
        question: 'Czym jest naga para w sudoku?',
        answer:
          'To dwa pola w jednym wierszu, kolumnie lub bloku, których jedynymi kandydatami są te same dwie cyfry. Razem muszą zużyć obie cyfry, więc możesz je skreślić w pozostałych polach obszaru.',
      },
      {
        question: 'Czy naga para może leżeć jednocześnie w bloku i w wierszu?',
        answer:
          'Tak. Jeśli oba pola leżą w tym samym bloku i tym samym wierszu, para działa w obu obszarach i możesz usunąć te dwie cyfry z reszty wiersza oraz z reszty bloku.',
      },
      {
        question: 'Czym różni się naga para od wskazującej pary?',
        answer:
          'Naga para to dwa pola z identycznymi kandydatami w jednym obszarze. Wskazująca para to jedna cyfra ograniczona w bloku do jednej linii. Nazwy są podobne, ale logika inna: w pierwszym przypadku chodzi o dwie cyfry w dwóch polach, w drugim o jedną cyfrę na linii.',
      },
      {
        question: 'Czy do nagich par potrzebuję notatek?',
        answer:
          'W praktyce tak. Pary trudno dostrzec, gdy kandydaci nie są zapisani. Zanim zaczniesz ich szukać, włącz notatki albo auto-notatki.',
      },
    ],
  },
  'pointing-pair': {
    title: 'Wskazująca para w sudoku: technika wyjaśniona',
    description:
      'Wskazujące pary i trójki w sudoku: gdy cyfra w bloku leży na jednej linii, usuń ją z reszty tej linii. Z przykładem na planszy.',
    h1: 'Wskazująca para w sudoku',
    definition:
      'Wskazująca para to cyfra, której jedyni kandydaci w bloku leżą w jednym wierszu lub jednej kolumnie. Skoro blok musi mieć tę cyfrę na tej linii, można ją usunąć z reszty linii poza blokiem. Gdy w jednej linii są trzy pola, ten sam układ nazywa się wskazującą trójką.',
    whenToUse: [
      'Pojedyncze cyfry się skończyły, a na planszy masz notatki.',
      'W bloku jest cyfra, której kandydaci leżą wszyscy w jednym wierszu lub jednej kolumnie tego bloku.',
      'Wiersz lub kolumna przecinająca blok ma tę samą cyfrę jako kandydata w wielu polach i podejrzewasz, że winny jest blok.',
      'Chcesz eliminacji, która nie wymaga pary identycznych pól.',
    ],
    spot: [
      'Wybierz blok i cyfrę, której jeszcze w nim nie ma.',
      'Zaznacz wszystkie pola bloku, w których ta cyfra nadal jest kandydatem.',
      'Sprawdź, czy wszystkie te pola leżą w tym samym wierszu albo w tej samej kolumnie.',
      'Jeśli tak, przejdź wzdłuż tej linii poza blok i usuń cyfrę ze wszystkich innych pól.',
      'Przejrzyj zmienione pola pod kątem nowych pojedynczych cyfr i powtórz to dla pozostałych cyfr bloku.',
    ],
    why: [
      'Blok musi mieć tę cyfrę gdzieś, a wszystkie dozwolone miejsca leżą na jednej linii. Które pole ją dostanie, ono i tak leży na tej linii.',
      'Linia też potrzebuje dokładnie jednej kopii cyfry i dostarczy ją blok. Każde inne pole tej linii poza blokiem dałoby linii drugą kopię, więc cyfra jest tam niemożliwa.',
      'Wskazujące pary i redukcja blok-linia nazywają się technikami przecięć, bo działają tam, gdzie blok i linia się krzyżują. Nie potrzebują par identycznych pól, tylko cyfry wciśniętej w część wspólną.',
      'Wiele średnich sudoku zacina się właśnie tutaj: notatki są pełne, pojedyncze cyfry się skończyły i nie ma żadnej pary, ale jedna cyfra siedzi w bloku na jednej linii. Dostrzeżenie tego często odblokowuje resztę łamigłówki.',
    ],
    facts: { cells: '2–3 pola w jednym bloku, na jednej linii', effect: 'Usuwa 1 cyfrę z reszty tej linii' },
    compare:
      'Wskazująca para i redukcja blok-linia to dwa kierunki tego samego pomysłu. We wskazującej parze blok ogranicza cyfrę do linii, a eliminacja zachodzi wzdłuż linii poza blokiem. W redukcji blok-linia linia ogranicza cyfrę do bloku, a eliminacja zachodzi w bloku poza linią.',
    mistakes: [
      'Usuwanie cyfry wewnątrz bloku. Eliminacja zachodzi na linii poza blokiem, bo cyfra nadal gdzieś w bloku należy.',
      'Uznanie układu za poprawny, gdy kandydaci leżą na dwóch różnych liniach. Wszystkie pola bloku muszą leżeć na tej samej linii.',
      'Przeoczenie trzeciego pola. Jeśli trzecie pole bloku też ma tę cyfrę, musi leżeć na tej samej linii, inaczej układu nie ma.',
      'Stosowanie techniki do cyfry, która jest już wpisana w bloku. Wpisana cyfra nie zostawia kandydatów do rozważania.',
    ],
    tips: [
      'Pracuj blok po bloku, cyfra po cyfrze. Dla każdej cyfry zaznacz jej pozostałe pola w bloku i sprawdź, czy leżą w jednej linii.',
      'Najlepiej szukać w bloku, w którym dla cyfry zostały tylko dwa lub trzy pola.',
      'Gdy wiersz lub kolumna jest zatłoczona notatkami jednej cyfry, sprawdź, jaki blok przecina. Przyczyną często jest wskazująca para w tym bloku.',
    ],
    faq: [
      {
        question: 'Dlaczego to się nazywa wskazująca para?',
        answer:
          'Dwa pola kandydatów w bloku „wskazują” wzdłuż wspólnego wiersza lub kolumny. Linia, w którą wskazują, to miejsce eliminacji, poza blokiem.',
      },
      {
        question: 'Czy wskazująca trójka różni się od wskazującej pary?',
        answer:
          'Tylko liczbą pól. Jeśli trzy pola bloku leżą na jednej linii, logika jest dokładnie taka sama. Traktujemy obie jako jedną technikę i nazywamy ją wskazującą parą.',
      },
      {
        question: 'Jak wskazująca para ma się do redukcji blok-linia?',
        answer:
          'To lustrzane odbicia. Wskazująca para zaczyna w bloku i eliminuje wzdłuż linii. Redukcja blok-linia zaczyna na linii i eliminuje w bloku. Razem nazywa się je często usuwaniem przecięć albo zablokowanymi kandydatami.',
      },
      {
        question: 'Czy do znalezienia wskazującej pary potrzebuję notatek?',
        answer:
          'Notatki bardzo pomagają. Bez nich musiałbyś trzymać w głowie wszystkich kandydatów jednej cyfry w całym bloku. Z notatkami widać, że cyfra leży na jednej linii.',
      },
    ],
  },
  'box-line-reduction': {
    title: 'Redukcja blok-linia w sudoku: technika wyjaśniona',
    description:
      'Redukcja blok-linia w sudoku: gdy cyfra w wierszu lub kolumnie jest ograniczona do jednego bloku, usuń ją z reszty bloku. Z przykładem.',
    h1: 'Redukcja blok-linia w sudoku',
    definition:
      'Redukcja blok-linia działa, gdy wszyscy kandydaci cyfry w wierszu lub kolumnie leżą w jednym bloku. Linia musi umieścić swoją kopię tej cyfry właśnie w tym bloku, więc cyfrę można usunąć z pozostałych pól bloku, które nie leżą na tej linii. To lustrzane odbicie wskazującej pary.',
    whenToUse: [
      'Masz notatki na planszy, a pojedyncze cyfry i wskazujące pary przestały dawać ruchy.',
      'W bloku jest wielu kandydatów na jedną cyfrę i podejrzewasz, że jakiś wiersz lub jakaś kolumna rości sobie prawo do tej cyfry.',
      'W wierszu lub kolumnie zostały dla cyfry tylko dwa lub trzy pola, wszystkie w jednym bloku.',
      'Chcesz uporządkować zatłoczony blok bez szukania pary identycznych pól.',
    ],
    spot: [
      'Wybierz wiersz lub kolumnę i cyfrę, której jeszcze na niej nie ma.',
      'Zaznacz pola tej linii, w których cyfra nadal jest kandydatem.',
      'Sprawdź, czy wszystkie te pola leżą w tym samym bloku.',
      'Jeśli tak, usuń cyfrę z każdego pola tego bloku, które nie leży na tej linii.',
      'Przejrzyj zmienione pola pod kątem nowych pojedynczych cyfr, a potem powtórz to dla pozostałych cyfr i linii.',
    ],
    why: [
      'Linia potrzebuje jednej kopii cyfry, a każde pole, w którym mogłaby stanąć, leży w jednym bloku. Kopia cyfry należąca do linii będzie więc w tym bloku.',
      'Blok ma każdą cyfrę dokładnie raz. Jeśli kopia linii jest już w bloku, żadne inne pole bloku nie może mieć tej cyfry. Tych kandydatów w reszcie bloku można skreślić.',
      'Większość graczy uczy się redukcji blok-linia jako drugiej z pary, bo patrzy na planszę z punktu widzenia linii. Jest równie częsta jak wskazująca para i razem skutecznie odblokowują wiele zacięć w średnich sudoku.',
      'Dobry nawyk to traktować obie jako jedno poszukiwanie. Dla każdej cyfry sprawdź, czy jest ograniczona do linii w bloku, czy do bloku w linii, i zastosuj to, co znajdziesz.',
    ],
    facts: { cells: '2–3 pola w jednym wierszu lub jednej kolumnie, w jednym bloku', effect: 'Usuwa 1 cyfrę z reszty bloku' },
    compare:
      'Obie techniki dotyczą cyfry ograniczonej do części wspólnej bloku i linii. Redukcja blok-linia zaczyna od linii i czyści blok. Wskazująca para zaczyna od bloku i czyści linię. Jeśli znasz jedną, drugą dostrzeżesz, zmieniając obszar, który sprawdzasz jako pierwszy.',
    mistakes: [
      'Czyszczenie linii zamiast bloku. Eliminacja zachodzi w bloku, w polach, które nie leżą na linii.',
      'Przeoczenie, że wszyscy kandydaci linii muszą leżeć w jednym bloku. Jeśli rozchodzą się na dwa bloki, nic z tego nie wynika.',
      'Czytanie układu dla złej cyfry. Każdą cyfrę sprawdza się osobno, po jednej.',
      'Pominięcie układu, bo pola nie sąsiadują. Redukcja blok-linia działa niezależnie od tego, czy pola się stykają.',
    ],
    tips: [
      'Wybierz wiersz lub kolumnę i cyfrę, a potem zapytaj, ile pól linii może jeszcze ją mieć. Najlepsze są dwa lub trzy.',
      'Jeśli wszystkie te pola leżą w jednym bloku, układ jest. Zanotuj, które pola bloku nie leżą na linii.',
      'Przeglądaj linie przecinające blok z wieloma notatkami. Zatłoczony blok często ma linię, która go redukuje.',
    ],
    faq: [
      {
        question: 'Czym jest redukcja blok-linia w sudoku?',
        answer:
          'To technika, w której wszyscy kandydaci cyfry w wierszu lub kolumnie leżą w jednym bloku. Blok jest wtedy jedynym miejscem, w którym linia może umieścić cyfrę, więc usuwa się ją z reszty bloku.',
      },
      {
        question: 'Czy redukcja blok-linia to to samo co wskazująca para?',
        answer:
          'Nie, ale są blisko spokrewnione. Wskazująca para usuwa cyfrę z linii poza blokiem. Redukcja blok-linia usuwa cyfrę z bloku poza linią. Niektóre poradniki nazywają obie „zablokowanymi kandydatami”.',
      },
      {
        question: 'Jak zapamiętać, w którą stronę to działa?',
        answer:
          'Zapytaj, który obszar ogranicza cyfrę. Jeśli blok ogranicza ją do linii, wyczyść resztę linii. Jeśli linia ogranicza ją do bloku, wyczyść resztę bloku.',
      },
      {
        question: 'Dlaczego ta technika pojawia się w średnich sudoku?',
        answer:
          'Wymaga notatek i trochę przeglądania, ale tylko jednej cyfry naraz i bez dopasowanych par. To stawia ją o stopień wyżej niż pojedyncze cyfry i o stopień niżej niż pary pól z identycznymi kandydatami, i właśnie tak umieszczamy ją w naszej drabince trudności.',
      },
    ],
  },
  'hidden-pair': {
    title: 'Ukryta para w sudoku: jak to działa',
    description:
      'Jak znaleźć ukrytą parę w sudoku: dwie cyfry, które mieszczą się tylko w dwóch polach obszaru. Z przykładem na planszy i częstymi błędami.',
    h1: 'Ukryta para w sudoku',
    definition:
      'Ukryta para to dwie cyfry, które mogą stanąć tylko w tych samych dwóch polach wiersza, kolumny lub bloku. Te dwa pola muszą mieć właśnie te dwie cyfry, więc wszystkich pozostałych kandydatów w nich można usunąć. Nazywa się ją ukrytą, bo para jest zakopana wśród innych kandydatów w tych dwóch polach.',
    whenToUse: [
      'Masz notatki na planszy i nie zostały już ani pojedyncze cyfry, ani wskazujące pary, ani nagie pary.',
      'Dwie cyfry występują w notatkach tylko dwóch pól obszaru, a te pola mają też inne cyfry.',
      'Obszar ma garstkę pustych pól, a kilka cyfr wciąż pojawia się w tych samych miejscach.',
      'Podejrzewasz nagą parę, ale nie możesz znaleźć identycznych pól.',
    ],
    spot: [
      'Wybierz wiersz, kolumnę lub blok z kilkoma pustymi polami i uzupełnij wszystkich kandydatów.',
      'Dla każdej cyfry, której brakuje w obszarze, policz pola obszaru, które nadal mają ją jako kandydata.',
      'Poszukaj dwóch cyfr, z których każda występuje w dokładnie dwóch polach i są to te same dwa pola.',
      'W tych dwóch polach skreśl wszystkich kandydatów poza dwiema cyframi pary.',
      'Sprawdź, czy w polach z mniejszą liczbą kandydatów nie pojawiły się nowe pojedyncze cyfry lub pary.',
    ],
    why: [
      'Obszar potrzebuje po jednej kopii każdej z tych dwóch cyfr, a każda z nich ma do wyboru tylko te same dwa pola. Jedno pole przyjmie jedną cyfrę, a drugie drugą.',
      'Oba pola są więc już zajęte. Cokolwiek jeszcze na nich widnieje, nigdy tam nie trafi, więc tych dodatkowych kandydatów można usunąć.',
      'Ukryte pary odzwierciedlają nagie pary, a w obszarze z niewielką liczbą pustych pól oba spojrzenia się uzupełniają. Jeśli obszar ma sześć pustych pól, ukryta para wśród nich odpowiada nagiej czwórce w pozostałych czterech, dlatego w zatłoczonym obszarze ukrytą postać często łatwiej dostrzec.',
      'Nasze trudne sudoku jako pierwsze wymagają tej techniki, bo potrzeba do niej pełnych notatek i świadomego liczenia. Ćwiczenie jej na pozycjach z zestawu ćwiczeń to najszybszy sposób, by zobaczyć, jak ukryta para wygląda w prawdziwych notatkach.',
    ],
    facts: { cells: '2 pola w jednym wierszu, kolumnie lub bloku', effect: 'Usuwa pozostałych kandydatów z tych 2 pól' },
    compare:
      'Naga para usuwa swoje dwie cyfry z innych pól obszaru. Ukryta para robi odwrotnie i usuwa wszystko poza parą z własnych dwóch pól. Nagą parę łatwo zobaczyć, gdy notatki są uzupełnione, a ukryta wymaga policzenia, w ilu polach widnieje każda cyfra.',
    mistakes: [
      'Mylenie ukrytej pary z nagą. Zanim zdecydujesz, skąd usuwać cyfry, sprawdź, które pola mają dodatkowych kandydatów.',
      'Uznanie dwóch cyfr, które mają wspólne tylko jedno pole. Obie cyfry muszą być ograniczone do tych samych dwóch pól.',
      'Usuwanie cyfr pary z reszty obszaru. Eliminacja zachodzi wewnątrz dwóch pól pary.',
      'Liczenie pól z nieaktualnych notatek. Jeden przestarzały kandydat potrafi zepsuć układ albo wymyślić fałszywy.',
    ],
    tips: [
      'Licz, a nie tylko przeglądaj. Dla każdej cyfry brakującej w obszarze policz pola, które nadal ją mają, i szukaj cyfr występujących w dokładnie dwóch polach.',
      'Dwie takie cyfry, które mają te same dwa pola, tworzą parę. Zapisz je, zanim zaczniesz skreślać.',
      'Jeśli utkniesz, odwróć problem: naga para w pozostałych polach obszaru często oznacza ukrytą parę we własnych polach tej pary.',
    ],
    faq: [
      {
        question: 'Czym ukryta para różni się od nagiej?',
        answer:
          'W nagiej parze dwa pola mają tylko dwóch kandydatów i usuwasz te cyfry gdzie indziej. W ukrytej parze dwa pola mają też dodatkowych kandydatów i usuwasz właśnie ich. Ukryte pary to odwrotne spojrzenie na tę samą logikę.',
      },
      {
        question: 'Czy istnieje ukryta jedynka, para i trójka?',
        answer:
          'Tak. Ukryte podzbiory występują w rozmiarach od jednego do czterech. Ukryta jedynka to przypadek rozmiaru jeden, a ukryta para wymaga dwóch cyfr ograniczonych do dwóch pól. W naszych poradnikach opisujemy ukrytą jedynkę i ukrytą parę oraz pojedynczego kandydata, nagą parę i nagą trójkę.',
      },
      {
        question: 'Dlaczego ukryta para jest trudniejsza od nagiej?',
        answer:
          'Pola nagiej pary na pierwszy rzut oka wyglądają identycznie. Pola ukrytej pary mają inne cyfry, więc trzeba policzyć, gdzie może stanąć każda cyfra. To dodatkowe liczenie sprawia, że oceniamy ją o stopień wyżej.',
      },
      {
        question: 'Czy ukryta para może leżeć w bloku, wierszu i kolumnie jednocześnie?',
        answer:
          'Żyje w tym obszarze, który zawiera oba pola. Jeśli te dwa pola dzielą wiersz i blok, układ działa w obu obszarach, a znajdzie go każde z tych spojrzeń.',
      },
    ],
  },
  'naked-triple': {
    title: 'Naga trójka w sudoku: technika wyjaśniona',
    description:
      'Czym jest naga trójka w sudoku: trzy pola ze wspólnymi trzema cyframi kandydatów. Jak ją znaleźć, z przykładem na prawdziwej planszy.',
    h1: 'Naga trójka w sudoku',
    definition:
      'Naga trójka to trzy pola w tym samym wierszu, kolumnie lub bloku, których kandydaci razem tworzą tylko trzy cyfry. Te trzy cyfry muszą wypełnić te trzy pola, więc można je usunąć ze wszystkich pozostałych pól obszaru. Nie każde pole musi mieć wszystkie trzy cyfry.',
    whenToUse: [
      'Masz na planszy pełne notatki, a pary przestały działać.',
      'W obszarze jest kilka pól z dwoma lub trzema kandydatami, pochodzącymi z niewielkiego zestawu cyfr.',
      'Trzy pola obszaru wspominają we wszystkich swoich notatkach tylko trzy różne cyfry.',
      'Potrzebujesz eliminacji w zatłoczonym obszarze z niewielką liczbą pustych pól.',
    ],
    spot: [
      'Wybierz obszar z co najmniej pięcioma pustymi polami i uzupełnij wszystkich kandydatów.',
      'Wypisz pola, które mają dwóch lub trzech kandydatów.',
      'Poszukaj trzech takich pól, których połączeni kandydaci to tylko trzy różne cyfry, na przykład 1/4, 4/7 i 1/4/7.',
      'Usuń te trzy cyfry ze wszystkich pozostałych pól obszaru.',
      'Sprawdź zmienione pola pod kątem pojedynczych cyfr lub innych układów.',
    ],
    why: [
      'Trzy pola, które razem mogą mieć tylko trzy cyfry, zużyją wszystkie trzy. Nie ma zapasowej cyfry, więc każda z nich ląduje w jednym z tych trzech pól.',
      'Obszar potrzebuje jednej kopii każdej z tych cyfr, a trójka zajęła już wszystkie trzy. Pozostałe pola obszaru nie mogą mieć żadnej z nich.',
      'Naga trójka to miejsce, w którym układy notatek przestają być oczywiste. Nie wystarczy już szukać dwóch identycznych pól: trzeba porównać kilka pól i zobaczyć, że ich notatki pochodzą z niewielkiej wspólnej puli.',
      'W naszej bibliotece to też najrzadsza z technik podzbiorów. Większość łamigłówek wymagających eliminacji korzysta z par i przecięć, a trójka pojawia się tylko wtedy, gdy łamigłówka jest zbudowana tak, by jej wymagać.',
    ],
    facts: { cells: '3 pola w jednym wierszu, kolumnie lub bloku', effect: 'Usuwa 3 cyfry z reszty obszaru' },
    compare:
      'Naga trójka to trzypolowa wersja nagiej pary. Jest trudniejsza, bo pola nie muszą być takie same: 1/4, 4/7 i 1/4/7 tworzą trójkę, choć żadne dwa pola nie są identyczne. Ten luźniejszy kształt sprawia, że trójki łatwo przeoczyć.',
    mistakes: [
      'Wymaganie, by każde pole miało wszystkie trzy cyfry. Poprawna trójka potrzebuje tylko tego, by połączeni kandydaci tworzyli trzy cyfry.',
      'Uznanie czterech cyfr w trzech polach. Suma kandydatów musi mieć dokładnie trzy cyfry.',
      'Zapominanie o polach obszaru poza trójką. Eliminacja dotyczy ich wszystkich.',
      'Szukanie w obszarze, który jest prawie pusty. Trójki są praktyczne, gdy kilka pól ma już niewielu kandydatów.',
    ],
    tips: [
      'Szukaj pól z dwoma lub trzema kandydatami i grupuj te, które korzystają z tych samych trzech cyfr.',
      'W razie potrzeby zapisz te trzy cyfry na kartce. Trójkę łatwo zgubić w głowie.',
      'Sprawdzaj obszary z pięcioma lub więcej pustymi polami. W obszarze z czterema pustymi polami ukryłaby się raczej para albo pojedyncza cyfra.',
    ],
    faq: [
      {
        question: 'Czy każde pole nagiej trójki musi mieć trzech kandydatów?',
        answer:
          'Nie. Pole może mieć dwóch lub trzech kandydatów, o ile wszystkie trzy pola razem używają tylko trzech różnych cyfr. Na przykład pola z 2/5, 5/9 i 2/9 tworzą poprawną trójkę.',
      },
      {
        question: 'Jak częste są nagie trójki?',
        answer:
          'W naszej bibliotece są rzadkie w porównaniu z parami i pojedynczymi cyframi. Dokładny udział łamigłówek, które z nich korzystają, pokazuje tabela na tej stronie.',
      },
      {
        question: 'Czym różni się naga trójka od ukrytej trójki?',
        answer:
          'Nagą trójkę widać w kandydatach trzech pól. Ukryta trójka to trzy cyfry ograniczone do trzech pól, które mają też innych kandydatów. Opisujemy wersję nagą, a ukryta para to dwupolowa wersja ukryta.',
      },
      {
        question: 'Czy nagą trójkę można znaleźć bez notatek?',
        answer:
          'Realnie nie. Układ wymaga kandydatów kilku pól naraz, więc zapisz je albo użyj auto-notatek.',
      },
    ],
  },
  'x-wing': {
    title: 'X-Wing w sudoku: zasady techniki i przykład',
    description:
      'Jak działa X-Wing w sudoku: prostokąt jednej cyfry w dwóch wierszach i dwóch kolumnach. Przykład, porównanie z Swordfishem i pytania.',
    h1: 'X-Wing w sudoku',
    definition:
      'X-Wing to układ jednej cyfry w czterech polach tworzących prostokąt. Jeśli cyfra ma tylko dwa możliwe pola w każdym z dwóch wierszy i są to te same dwie kolumny, musi zająć przeciwległe rogi. Można ją wtedy usunąć z reszty obu kolumn.',
    whenToUse: [
      'Masz włączone notatki, a łatwiejsze techniki przestały znajdować ruchy.',
      'Jedna cyfra występuje tylko w dwóch polach w każdym z dwóch wierszy albo w dwóch kolumnach.',
      'Dwa pola w jednym wierszu stoją w tych samych kolumnach co dwa pola w innym wierszu.',
      'Zacinasz się na trudnym sudoku i chcesz eliminacji, która nie opiera się na parach pól.',
    ],
    spot: [
      'Wybierz cyfrę i przejrzyj jej kandydatów wiersz po wierszu.',
      'Znajdź wiersz, w którym cyfra ma dokładnie dwa pola kandydatów. Zanotuj ich kolumny.',
      'Znajdź drugi wiersz, w którym cyfra ma dokładnie dwóch kandydatów w tych samych dwóch kolumnach.',
      'Te cztery pola tworzą prostokąt. Usuń cyfrę ze wszystkich pozostałych pól tych dwóch kolumn.',
      'Powtórz to z kolumnami jako liniami bazowymi, co usuwa cyfrę z reszty dwóch wierszy.',
    ],
    why: [
      'Każdy z dwóch wierszy bazowych potrzebuje jednej kopii cyfry w jednym ze swoich dwóch pól. Bez wstawiania dwóch kopii do jednej kolumny są tylko dwa sposoby: cyfra stoi na jednej przekątnej prostokąta albo na drugiej.',
      'Tak czy inaczej obie kolumny dostają swoją kopię cyfry z prostokąta. Żadne inne pole w tych kolumnach nie może jej mieć, więc tych kandydatów usuwamy.',
      'X-Wing to pierwsza technika, która działa na całej planszy, a nie wewnątrz jednego obszaru. Dwa wiersze mogą być daleko od siebie, a pola nie muszą się stykać, dlatego trudno go dostrzec, patrząc na planszę, a łatwo znaleźć, wypisując kandydatów.',
      'To także wejście do rodziny układów typu fish. Gdy X-Wing stanie się zrozumiały, Swordfish jest tym samym pomysłem z trzema liniami, a Jellyfish z czterema.',
    ],
    facts: { cells: '4 pola w 2 wierszach i 2 kolumnach', effect: 'Usuwa 1 cyfrę z reszty 2 linii' },
    compare:
      'X-Wing to Swordfish o rozmiarze dwa. Swordfish używa trzech wierszy i trzech kolumn zamiast dwóch, a jego wiersze mogą mieć po dwóch lub trzech kandydatów. Gdy działa, usuwa więcej kandydatów, ale znacznie trudniej go dostrzec i pojawia się dużo rzadziej.',
    mistakes: [
      'Używanie wierszy z trzema kandydatami. Każdy wiersz bazowy musi mieć dla cyfry dokładnie dwóch kandydatów.',
      'Używanie kolumn, które się nie zgadzają. Oba wiersze muszą mieć swoich dwóch kandydatów w tych samych dwóch kolumnach.',
      'Usuwanie cyfry z własnych pól prostokąta. Eliminacja dotyczy pozostałych pól tych dwóch kolumn.',
      'Zapominanie o wersji odwróconej. Ten sam układ działa z kolumnami jako liniami bazowymi i wierszami jako liniami pokrywającymi.',
    ],
    tips: [
      'Wybierz cyfrę, która ma na planszy najmniej kandydatów. Układy typu fish najłatwiej dostrzec dla cyfr prawie w pełni wpisanych.',
      'Wypisz dla tej cyfry wiersze, w których ma dokładnie dwóch kandydatów. Jeśli dwa z nich używają tych samych dwóch kolumn, masz X-Winga.',
      'Zrób to samo z kolumnami. Układ jest symetryczny, więc warto sprawdzić oba kierunki.',
    ],
    faq: [
      {
        question: 'Czym jest X-Wing w sudoku?',
        answer:
          'X-Wing to prostokąt czterech pól, w którym jedna cyfra może stanąć tylko w dwóch polach każdego z dwóch wierszy, a te pola leżą w tych samych dwóch kolumnach. Cyfra musi stać w przeciwległych rogach, więc usuwamy ją z reszty obu kolumn.',
      },
      {
        question: 'Dlaczego nazywa się X-Wing?',
        answer:
          'Gdy połączysz dwie możliwe przekątne prostokąta, tworzą literę X. Cyfra stoi dokładnie na jednej z tych dwóch przekątnych.',
      },
      {
        question: 'Czy X-Wing działa z kolumnami zamiast wierszy?',
        answer:
          'Tak. Jeśli cyfra ma dwóch kandydatów w każdej z dwóch kolumn, a oni leżą w tych samych dwóch wierszach, usuwamy ją z reszty tych dwóch wierszy.',
      },
      {
        question: 'Czym różni się X-Wing od Swordfisha?',
        answer:
          'X-Wing używa dwóch wierszy i dwóch kolumn. Swordfish używa trzech wierszy i trzech kolumn. Logika jest ta sama, ale Swordfish jest rzadszy i trudniejszy do dostrzeżenia.',
      },
    ],
  },
  'xy-wing': {
    title: 'XY-Wing w sudoku: jak go znaleźć',
    description:
      'Jak działa XY-Wing w sudoku: pole środkowe i dwa skrzydła, które wymuszają usunięcie wspólnej cyfry. Przykład z oznaczeniami pól.',
    h1: 'XY-Wing w sudoku',
    definition:
      'XY-Wing korzysta z trzech pól, z których każde ma dokładnie dwóch kandydatów: pola środkowego z cyframi X i Y oraz dwóch skrzydeł, które widzą pole środkowe i mają X z Z oraz Y z Z. Jedno ze skrzydeł musi być Z, więc Z usuwamy z każdego pola widzącego oba skrzydła.',
    whenToUse: [
      'Masz pełne notatki i wiele pól z dokładnie dwoma kandydatami.',
      'Pojedyncze cyfry, pary i układy typu fish przestały działać.',
      'Pole z dwoma kandydatami widzi dwa inne takie pola, z których każde ma z nim jedną wspólną cyfrę.',
      'Chcesz eliminacji, która działa między różnymi obszarami, a nie wewnątrz jednego wiersza, kolumny lub bloku.',
    ],
    spot: [
      'Wypisz pola z dokładnie dwoma kandydatami, zwane polami dwuwartościowymi.',
      'Wybierz jedno jako pole środkowe z kandydatami X i Y.',
      'Znajdź pole, które widzi pole środkowe i ma X oraz Z, i drugie, które widzi pole środkowe i ma Y oraz to samo Z.',
      'Znajdź pola, które widzą oba skrzydła i mają Z jako kandydata.',
      'Usuń Z z tych pól. Jeśli ich nie ma, spróbuj z innym polem środkowym.',
    ],
    why: [
      'Pole środkowe jest albo X, albo Y. Jeśli to X, skrzydło z X i Z nie może być X, więc staje się Z. Jeśli to Y, drugie skrzydło nie może być Y, więc staje się Z.',
      'W obu przypadkach jedno ze skrzydeł jest Z. Pole widzące oba skrzydła zobaczyłoby to Z, którąkolwiek drogą pójdzie pole środkowe, więc nie może być Z.',
      'XY-Wing to łańcuch rozumowania z trzema ogniwami: pole środkowe jest jedną cyfrą albo drugą, a każdy wybór wymusza tę samą cyfrę w jednym ze skrzydeł. To najprostszy układ, w którym trzeba myśleć o tym, co musi być prawdą w każdej gałęzi.',
      'W naszej bibliotece XY-Wing to technika, która najbardziej odróżnia sudoku na poziomie ekspert od trudnych. Szybkie znajdowanie pól dwuwartościowych popłaca daleko poza tym jednym układem.',
    ],
    facts: { cells: '3 pola: środkowe i 2 skrzydła', effect: 'Usuwa 1 cyfrę z pól widzących oba skrzydła' },
    compare:
      'X-Wing składa się z jednej cyfry powtórzonej w prostokącie. XY-Wing składa się z trzech różnych cyfr w trzech polach, a pola nie muszą tworzyć prostokąta ani leżeć w jednym obszarze. Potrzebuje tylko pól dwuwartościowych, więc przy pełnych notatkach łatwiej go znaleźć niż układ typu fish.',
    mistakes: [
      'Wybór skrzydeł, które nie widzą pola środkowego. Każde skrzydło musi dzielić wiersz, kolumnę lub blok z polem środkowym.',
      'Użycie skrzydeł z różnymi cyframi Z. Oba skrzydła muszą mieć tę samą trzecią cyfrę.',
      'Usuwanie Z z pól, które widzą tylko jedno skrzydło. Pole musi widzieć oba skrzydła, by stracić Z.',
      'Użycie pola z trzema kandydatami jako pola środkowego lub skrzydła. Wszystkie trzy pola muszą być dwuwartościowe.',
    ],
    tips: [
      'Zaznacz każde pole z dokładnie dwoma kandydatami. Przy auto-notatkach to pola pokazujące dwie małe cyfry.',
      'Dla każdego takiego pola spójrz na pola z dwoma kandydatami, które ono widzi. Dobre pole środkowe widzi dwóch partnerów, z których każdy ma z nim jedną wspólną cyfrę i tę samą trzecią cyfrę.',
      'Sprawdź pola, które widzą oba skrzydła. Tylko one tracą wspólną cyfrę.',
    ],
    faq: [
      {
        question: 'Czym jest XY-Wing w sudoku?',
        answer:
          'To układ trzech pól: dwuwartościowego pola środkowego i dwóch dwuwartościowych skrzydeł. Pole środkowe ma X i Y, jedno skrzydło ma X i Z, drugie Y i Z. Jedno ze skrzydeł musi być Z, więc Z usuwamy z pól widzących oba.',
      },
      {
        question: 'Czym jest XYZ-Wing?',
        answer:
          'XYZ-Wing to odmiana, w której pole środkowe ma trzech kandydatów, X, Y i Z, a skrzydła mają X z Z oraz Y z Z. Z usuwamy z pól, które widzą pole środkowe i oba skrzydła. Nasze podpowiedzi i oceny łamigłówek korzystają wyłącznie z XY-Winga, a każde sudoku na tej stronie da się rozwiązać bez XYZ-Winga.',
      },
      {
        question: 'Czy XY-Wing musi tworzyć prostokąt?',
        answer:
          'Nie. Trzy pola muszą się tylko widzieć w układzie pole środkowe i skrzydło. Mogą leżeć w różnych wierszach, kolumnach i blokach.',
      },
      {
        question: 'Dlaczego XY-Wing jest techniką eksperta?',
        answer:
          'Wymaga śledzenia trzech różnych cyfr w trzech polach w różnych obszarach. Nie biegnie wzdłuż jednego wiersza ani jednej kolumny, więc trudniej go zauważyć. Nasze sudoku na poziomie ekspert to te, które jej wymagają.',
      },
    ],
  },
  swordfish: {
    title: 'Swordfish w sudoku: zasady techniki i przykład',
    description:
      'Swordfish w sudoku wyjaśniony: jedna cyfra w trzech wierszach i trzech kolumnach. Przykład, porównanie z X-Wingiem i najczęstsze pytania.',
    h1: 'Swordfish w sudoku',
    definition:
      'Swordfish to układ jednej cyfry w trzech wierszach i trzech kolumnach. Jeśli cyfra ma tylko dwa lub trzy możliwe pola w każdym z trzech wierszy i wszystkie te pola leżą w tych samych trzech kolumnach, można ją usunąć z reszty tych kolumn. To rozszerzenie X-Winga z dwóch linii na trzy.',
    whenToUse: [
      'Masz notatki na planszy, a poszukiwanie X-Winga niczego nie znalazło.',
      'Jedna cyfra ma dwa lub trzy pola kandydatów w każdym z trzech wierszy.',
      'Pola kandydatów tych trzech wierszy leżą razem w zaledwie trzech kolumnach.',
      'Pracujesz nad sudoku na poziomie ekspert i każda prostsza technika przestała działać.',
    ],
    spot: [
      'Wybierz cyfrę i wypisz kolumny jej kandydatów w każdym wierszu.',
      'Wybierz wiersze, w których cyfra ma dwóch lub trzech kandydatów.',
      'Znajdź trzy takie wiersze, których kandydaci razem leżą w zaledwie trzech kolumnach.',
      'Usuń cyfrę ze wszystkich pozostałych pól tych trzech kolumn.',
      'Powtórz to z kolumnami jako liniami bazowymi, co usuwa cyfrę z reszty trzech wierszy.',
    ],
    why: [
      'Każdy z trzech wierszy potrzebuje kopii cyfry, a jedyne pozostałe miejsca leżą w trzech kolumnach. Trzy wiersze muszą wykorzystać wszystkie trzy kolumny dokładnie po razie, bez dzielenia kolumny, bo kolumna może mieć tylko jedną kopię cyfry.',
      'Trzy kolumny dostają więc swoje kopie cyfry z tych trzech wierszy. Żadne inne pole w tych kolumnach nie może jej mieć.',
      'W praktyce Swordfish jest rzadki: w naszej bibliotece to najrzadsza z dziesięciu technik i korzystają z niego tylko sudoku na poziomie ekspert.',
      'Rozumowanie jest takie samo jak w X-Wingu: linie bazowe zużywają linie pokrywające, więc nic innego w liniach pokrywających nie może mieć cyfry. Gdy to zaskoczy, większy rozmiar to już tylko więcej księgowania.',
    ],
    facts: { cells: '6–9 pól w 3 wierszach i 3 kolumnach', effect: 'Usuwa 1 cyfrę z reszty 3 linii' },
    compare:
      'Swordfish to trzyliniowa wersja X-Winga. Logika jest identyczna, ale wiersze mogą mieć po dwóch lub trzech kandydatów i nie muszą tworzyć zgrabnego prostokąta, więc układ jest znacznie trudniejszy do dostrzeżenia. Pojawia się dużo rzadziej, a gdy się pojawi, może usunąć kilku kandydatów naraz.',
    mistakes: [
      'Wymaganie, by każdy wiersz miał trzech kandydatów. Wiersze z dwoma lub trzema kandydatami są w porządku, o ile suma kolumn wynosi trzy.',
      'Naliczenie czterech kolumn. Jeśli kandydaci rozchodzą się na cztery kolumny, Swordfisha nie ma.',
      'Usuwanie cyfry z samych pól układu. Eliminacja dotyczy pozostałych pól trzech kolumn.',
      'Szukanie go przed sprawdzeniem X-Wingów, które są łatwiejsze i częstsze.',
    ],
    tips: [
      'Najpierw sprawdź X-Winga. Wiele pozycji wyglądających na Swordfisha zawiera mniejszy układ typu fish, który łatwiej zastosować.',
      'Dla jednej cyfry wypisz kolumny kandydatów każdego wiersza i poszukaj trzech wierszy, których kolumny razem pokrywają tylko trzy kolumny.',
      'Pamiętaj, że wiersze mogą mieć po dwóch lub trzech kandydatów. Swordfish nie musi używać wszystkich dziewięciu pól.',
    ],
    faq: [
      {
        question: 'Czym jest Swordfish w sudoku?',
        answer:
          'Swordfish to układ typu fish dla jednej cyfry. Gdy trzy wiersze mają cyfrę tylko w tych samych trzech kolumnach, można ją usunąć z reszty tych kolumn. Ten sam układ działa z kolumnami jako bazą i wierszami jako pokryciem.',
      },
      {
        question: 'Czym Swordfish różni się od X-Winga?',
        answer:
          'X-Wing używa dwóch wierszy i dwóch kolumn. Swordfish używa trzech wierszy i trzech kolumn. Logika jest ta sama, ale Swordfish jest większy, rzadszy i trudniejszy do zobaczenia.',
      },
      {
        question: 'Dlaczego nazywa się Swordfish?',
        answer:
          'Nazwa pochodzi z rodziny układów typu fish w teorii sudoku. Układ rozmiaru dwa to X-Wing, rozmiaru trzy to Swordfish (polscy gracze mówią czasem „miecznik”), a rozmiaru cztery to Jellyfish.',
      },
      {
        question: 'Jak rzadki jest Swordfish w naszych łamigłówkach?',
        answer:
          'To najrzadsza z naszych dziesięciu technik. Tabela na tej stronie pokazuje dokładnie, ile łamigłówek na każdym poziomie z niej korzysta, policzone z biblioteki łamigłówek.',
      },
    ],
  },
};
