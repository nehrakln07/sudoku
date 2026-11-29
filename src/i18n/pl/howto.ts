export const howTo = {
  title: 'Jak grać w sudoku – zasady i przykłady | Sudoku Haven',
  description:
    'Dowiedz się, jak grać w sudoku, w kilka minut. Zasady, ilustrowane przykłady i prosta metoda na pierwsze ruchy, z wskazówkami dla początkujących.',
  h1: 'Jak grać w sudoku',
  lead: 'Sudoku ma jedną zasadę i nie wymaga liczenia. Oto wszystko, czego potrzebujesz na start.',
  howToName: 'Jak rozwiązać sudoku',
  steps: [
    {
      name: 'Przyjrzyj się planszy',
      text: 'Plansza sudoku ma 81 pól ułożonych w dziewięć wierszy, dziewięć kolumn i dziewięć bloków 3×3. W części pól stoją już cyfry. To cyfry dane i nigdy się nie zmieniają.',
    },
    {
      name: 'Zapamiętaj jedną zasadę',
      text: 'W każdym wierszu, każdej kolumnie i każdym bloku każda cyfra od 1 do 9 musi wystąpić dokładnie raz.',
    },
    {
      name: 'Znajdź pole z jedną możliwością',
      text: 'Wybierz puste pole i sprawdź cyfry, które są już w jego wierszu, kolumnie i bloku. Jeśli w całej trójce brakuje tylko jednej cyfry, to właśnie ona pasuje do tego pola.',
    },
    {
      name: 'Znajdź cyfrę z jednym miejscem',
      text: 'Wybierz cyfrę oraz wiersz, kolumnę lub blok. Jeśli wszystkie pozostałe puste pola blokują kopie tej cyfry, trafi ona do jedynego wolnego pola.',
    },
    {
      name: 'Użyj notatek, gdy łatwe ruchy się skończą',
      text: 'Zapisz w pustych polach możliwe cyfry jako notatki. Układy w notatkach pozwalają skreślać kandydatów, aż zostanie tylko jeden.',
    },
    {
      name: 'Sprawdź i dokończ',
      text: 'Graj dalej, aż wszystkie pola będą wypełnione. Jeśli kusi Cię zgadywanie, to prawdopodobnie wcześniej umknął Ci jakiś kandydat, więc przejrzyj notatki jeszcze raz.',
    },
  ],
  sectionsBefore: [
    {
      heading: 'Cel gry',
      paragraphs: [
        'Wypełnij całą planszę tak, aby w każdym wierszu, każdej kolumnie i każdym bloku 3×3 znalazły się cyfry od 1 do 9, każda tylko raz. Cyfry to tylko znaczki, więc nic nie trzeba liczyć. To czysta łamigłówka logiczna, a każde sudoku na tej stronie ma dokładnie jedno rozwiązanie.',
      ],
    },
  ],
  rulesHeading: 'Trzy reguły na obrazkach',
  rules: [
    {
      heading: 'Wiersze',
      text: 'W każdym z dziewięciu wierszy cyfry od 1 do 9 występują po jednym razie. W zaznaczonym wierszu są już 5, 3 i 7, więc żadna z nich nie może pojawić się w jego pustych polach.',
      label: 'Plansza sudoku z zaznaczonym górnym wierszem',
    },
    {
      heading: 'Kolumny',
      text: 'To samo dotyczy każdej kolumny. W zaznaczonej kolumnie są 5, 6, 8, 4 i 7, więc te cyfry odpadają w pozostałych jej polach.',
      label: 'Plansza sudoku z zaznaczoną lewą kolumną',
    },
    {
      heading: 'Bloki',
      text: 'Każdy blok 3×3 również musi zawierać każdą cyfrę raz. W zaznaczonym bloku są już 5, 3, 6, 9 i 8.',
      label: 'Plansza sudoku z zaznaczonym lewym górnym blokiem',
    },
  ],
  sectionsAfter: [
    {
      heading: 'Twój pierwszy ruch',
      paragraphs: [
        'Spójrz na środkowe pole na poniższym rysunku. W jego wierszu, kolumnie i bloku jest już razem 1, 2, 3, 4, 6, 7, 8 i 9. Brakuje tylko 5, więc 5 trafia właśnie tam. To pojedynczy kandydat, pierwsza technika, którą poznaje każdy gracz.',
      ],
    },
  ],
  firstMove: {
    label: 'Plansza sudoku z zaznaczonym środkowym polem oraz jego wierszem, kolumną i blokiem w cieniu',
    caption: 'W zaznaczone pole pasuje tylko 5.',
  },
  tipsSection: {
    heading: 'Wskazówki dla początkujących',
    paragraphs: [
      'Zacznij od cyfry, która najczęściej występuje na planszy, bo blokuje najwięcej pól. Sprawdzaj cyfry po kolei i wpisuj to, co wynika z blokad.',
      'Nie zgaduj. Każde sudoku da się rozwiązać logiką, a przycisk Podpowiedź podaje nazwę techniki, która wskazuje następne pole, gdy tylko chcesz się czegoś nauczyć. Gdy zapragniesz czegoś więcej, poradniki opisują dziesięć technik, od łatwych po eksperckie.',
    ],
  },
  faq: [
    {
      question: 'Czy trzeba być dobrym z matematyki, żeby grać w sudoku?',
      answer: 'Nie. Zamiast cyfr mogłyby być litery albo kolory. W sudoku liczy się logika i eliminowanie, a nie rachunki.',
    },
    {
      question: 'Czy wolno zgadywać?',
      answer: 'Nigdy nie jest to konieczne. Dobrze zrobione sudoku ma jedno rozwiązanie, do którego dochodzi się samym rozumowaniem, a zgadywanie zwykle kończy się sprzecznością.',
    },
    {
      question: 'Czym są notatki?',
      answer: 'To małe cyfry w polu, które pokazują, co jeszcze może tam trafić. Włączysz je przyciskiem Notatki albo klawiszem N.',
    },
    {
      question: 'Od jakiego poziomu zacząć?',
      answer: 'Zacznij od poziomu Łatwe. Gdy pojedyncze cyfry przestaną sprawiać kłopot, przejdź do poziomu Średnie, gdzie czekają pary i sztuczki z liniami.',
    },
  ],
};
