# Polskie frazy wyszukiwania dla każdej strony

Każda strona ma własną frazę główną, która pojawia się w tytule (lub w `h1`), w pierwszym zdaniu albo definicji i w opisie meta. Żadna fraza nie jest główną dla dwóch stron.
Tytuły mają najwyżej 60 znaków (razem z „| Sudoku Haven”), opisy 70-155 znaków. Nazwa gry to „sudoku” (zgodnie z `GLOSSARY.md`).

| Strona | Fraza główna | Gdzie występuje | Uzasadnienie |
| --- | --- | --- | --- |
| Strona główna `/` | sudoku online (za darmo, graj w sudoku) | tytuł („Sudoku online za darmo – graj bez rejestracji”), h1 („Graj w sudoku online za darmo”), lead, opis | Najszersze i najczęstsze zapytanie; „za darmo” i „graj w sudoku” to jego typowe warianty, więc stoją obok frazy głównej. |
| `/easy` | sudoku łatwe | tytuł, lead, opis; h1 „Sudoku łatwe” | Gracze wpisują „sudoku łatwe” i „sudoku dla początkujących”; poziomy tworzą jedną serię (łatwe, średnie, trudne, ekspert). |
| `/medium` | sudoku średnie | tytuł, lead, opis | Zwykła forma nazwy poziomu, spójna z pozostałymi trzema stronami poziomów. |
| `/hard` | sudoku trudne | tytuł, lead, opis | „sudoku trudne” to popularna fraza; „trudny” w liczbie pojedynczej jest rzadsze (do sprawdzenia przez native speakera). |
| `/expert` | sudoku ekspert | tytuł, lead, opis; h1 „Sudoku ekspert” | Nazwa poziomu w grze; „sudoku diabelskie” bywa używane, ale nie trafiło do tekstu (patrz REVIEW.md). |
| `/daily` | sudoku dnia | tytuł, h1, lead, opis | Naturalna forma („sudoku dnia”, „codzienne sudoku”); archiwum (tytuł „Sudoku dnia – {date}”) celuje w wyszukiwania z datą. |
| `/solver` | rozwiązywanie sudoku / solver sudoku, z wyjaśnieniem krok po kroku | tytuł strony („Rozwiązywanie sudoku – krok po kroku”), tytuł poradnika i h1 („Solver sudoku z wyjaśnieniem każdego kroku”), pierwsze zdanie definicji | Wyjaśnienie każdego kroku odróżnia stronę od solverów podających samą odpowiedź. |
| `/strategy` (centrum) | strategie sudoku (też triki) | tytuł poradnika („Strategie sudoku: 10 technik i trików wyjaśnionych”), h1, definicja; strona indeksu: „Strategie sudoku – wszystkie techniki” | „Strategie” i „triki” to formy wyszukiwania; triki stoją w tytule i opisie. |
| `/strategy/naked-single` | pojedynczy kandydat sudoku | tytuł, h1, definicja | Nazwa techniki plus „sudoku”, jedna strona na technikę. |
| `/strategy/hidden-single` | ukryta jedynka sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/naked-pair` | naga para sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/pointing-pair` | wskazująca para sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/box-line-reduction` | redukcja blok-linia sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/hidden-pair` | ukryta para sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/naked-triple` | naga trójka sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/x-wing` | X-Wing sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/xy-wing` | XY-Wing sudoku | tytuł, h1, definicja | j. w. |
| `/strategy/swordfish` | Swordfish sudoku (miecznik) | tytuł, h1, definicja; „miecznik” tylko w odpowiedzi FAQ i w starszym tytule | Polscy gracze zwykle używają angielskiej nazwy. |
| `/how-to-play` | zasady sudoku (jak grać w sudoku) | tytuł poradnika („Zasady sudoku: jak grać w sudoku dla początkujących”), h1, definicja; starszy tytuł „Jak grać w sudoku – zasady i przykłady” | Początkujący wpisują „zasady sudoku” i „jak grać w sudoku”; strona główna używa „sudoku online”, więc ta fraza zostaje tutaj. |
| `/printable` | sudoku do druku | tytuł, h1, lead, opis | Stała fraza wyszukiwania. |
| `/printable/<level>` | sudoku do druku {poziom} | tytuł („Sudoku do druku ({difficulty})”), h1, lead („Sudoku do druku, poziom: …”) | Wariant long tail głównej strony dla każdego poziomu. |
| `/kids` | sudoku dla dzieci | tytuł, h1, lead, opis | Zwykła forma; plansze 4×4 i 6×6 są dodatkiem w tytule. |
| `/learn` | nauka sudoku | tytuł, h1, lead, opis | Oddziela lekcje od ćwiczeń („ćwiczenia sudoku”). |
| `/glossary` | słownik sudoku | tytuł („Słownik sudoku: pojęcia, które warto znać”), h1 | Własna fraza, która nie konkuruje z żadną techniką. |
| `/difficulty-levels` | poziomy trudności sudoku | tytuł („Poziomy trudności sudoku: jak oceniamy łamigłówki”), h1, definicja | Celuje w „poziomy trudności sudoku” i „stopnie trudności sudoku”. |

## Częsta literówka

Wpis `guides.home.faqExtra` wspomina jedną typową polską literówkę, „sudoko”, w pytaniu („Czy „sudoko” to ta sama gra co sudoku?”) i raz w odpowiedzi, a nigdzie indziej w tekstach tej wersji językowej. Odpowiedź spokojnie potwierdza, że chodzi o tę samą łamigłówkę, i w jednym zdaniu opisuje liczbową łamigłówkę 9×9.
