/**
 * Strony prawne i kontaktowe oraz sekcje polityki prywatności o reklamach i zgodzie.
 * `{email}` i `{site}` uzupełniają widoki na podstawie src/config.ts.
 */
export const legal = {
  /** Sekcje dodawane do polityki prywatności po sekcjach o danych na urządzeniu. */
  privacy: {
    sections: [
      {
        heading: 'Reklamy (Google AdSense)',
        paragraphs: [
          'Aby strona mogła być bezpłatna, wyświetlamy reklamy z Google AdSense. Zewnętrzni dostawcy, w tym Google, używają plików cookie, aby wyświetlać reklamy na podstawie wcześniejszych wizyt na tej i innych stronach.',
          'Dzięki reklamowym plikom cookie Google, w tym plikowi cookie DoubleClick DART, Google i jego partnerzy mogą wyświetlać Ci reklamy na podstawie odwiedzin tej strony i innych stron w internecie. Inne zewnętrzne sieci i dostawcy reklam działający przez AdSense mogą też zapisywać pliki cookie lub odczytywać identyfikatory z Twojej przeglądarki. Nie mamy nad nimi kontroli i obowiązują ich własne polityki prywatności.',
          'Personalizowane reklamy możesz wyłączyć w Ustawieniach reklam Google (adssettings.google.com) lub na stronie www.aboutads.info. Informacje o tym, jak Google wykorzystuje dane ze stron korzystających z jego usług, znajdziesz pod adresem policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Reklamy (Adsterra)',
        paragraphs: [
          'Na niektórych stronach wyświetlamy także reklamy Adsterra, sieci reklamowej. Adsterra i jej partnerzy mogą zapisywać pliki cookie lub odczytywać identyfikatory z Twojej przeglądarki, aby dostarczać reklamy i mierzyć ich skuteczność. Nie mamy nad nimi kontroli i obowiązują ich własne polityki prywatności (zob. adsterra.com/privacy-policy).',
          'Reklamy Adsterra ładują się tylko odwiedzającym spoza Europy, a w Europie wyłącznie wtedy, gdy pozwalają na to ustawienia zgody w Twojej przeglądarce. Sekcja dla dzieci nigdy ich nie ładuje. Niektóre strony zawierają też link oznaczony jako „Link sponsorowany”; otwiera on stronę reklamodawcy w nowej karcie tylko wtedy, gdy w niego klikniesz.',
        ],
      },
      {
        heading: 'Analityka (Google Tag Manager)',
        paragraphs: [
          'Do ładowania tagów pomiarowych używamy Google Tag Manager. Tagi zapisują zbiorcze dane o korzystaniu ze strony, takie jak wyświetlane strony, typ urządzenia i przybliżony region. Dane te przetwarza Google zgodnie z własną polityką prywatności, a my wykorzystujemy je wyłącznie do ulepszania strony.',
        ],
      },
      {
        heading: 'Twoje wybory dotyczące zgody',
        paragraphs: [
          'Jeśli jesteś w Europejskim Obszarze Gospodarczym, Wielkiej Brytanii lub Szwajcarii, komunikat o zgodzie poprosi o Twoje pozwolenie, zanim użyte zostaną spersonalizowane reklamy lub nieobowiązkowe pliki cookie. Wybór możesz zmienić w dowolnej chwili w ustawieniach prywatności dostępnych w tym komunikacie albo przez usunięcie plików cookie tej strony.',
        ],
      },
      {
        heading: 'Dzieci',
        paragraphs: [
          'W sekcji dla dzieci nie ma reklam i nie ładują się żadne tagi śledzące. Nie zbieramy świadomie danych osobowych dzieci poniżej 13. roku życia.',
        ],
      },
      {
        heading: 'Twoje prawa i kontakt',
        paragraphs: [
          'W zależności od miejsca zamieszkania możesz mieć prawo zapytać, jakie dane są o Tobie przechowywane, poprosić o ich poprawienie lub usunięcie oraz sprzeciwić się ich wykorzystywaniu. Ponieważ sami nie przechowujemy danych osobowych, prośby dotyczące danych reklamowych najlepiej kierować do Google przez linki powyżej. We wszystkich innych sprawach napisz na {email}.',
          'Jeśli ta polityka się zmieni, nowa wersja pojawi się na tej stronie z nową datą ostatniej aktualizacji.',
        ],
      },
    ],
  },

  terms: {
    title: 'Regulamin | Sudoku Toki',
    description: 'Zasady korzystania z Sudoku Toki: użytek osobisty, prawa autorskie, reklamy, brak gwarancji i kontakt z nami.',
    h1: 'Regulamin',
    updated: 'Ostatnia aktualizacja: 1 grudnia 2026',
    sections: [
      {
        heading: 'Akceptacja regulaminu',
        paragraphs: ['Korzystając z {site}, akceptujesz ten regulamin. Jeśli się z nim nie zgadzasz, nie korzystaj ze strony.'],
      },
      {
        heading: 'Korzystanie ze strony',
        paragraphs: [
          'Strona jest bezpłatna do użytku osobistego i niekomercyjnego. Prosimy nie kopiować hurtowo biblioteki łamigłówek, nie odsprzedawać jej, nie przeciążać serwerów i nie zakłócać działania strony. Widżet do osadzania można umieszczać na innych stronach zgodnie z opisem na stronie widżetu.',
        ],
      },
      {
        heading: 'Własność intelektualna',
        paragraphs: [
          'Teksty, poradniki, diagramy, kod i zbiór łamigłówek na tej stronie należą do {site}. Możesz swobodnie linkować do dowolnej podstrony i cytować krótkie fragmenty z odnośnikiem do nas. Wszystko poza tym wymaga naszej pisemnej zgody.',
        ],
      },
      {
        heading: 'Reklamy i podmioty trzecie',
        paragraphs: [
          'Strona wyświetla reklamy z Google AdSense i Adsterra oraz może zawierać linki do innych witryn. Nie mamy kontroli nad treściami podmiotów trzecich, a link lub reklama nie oznaczają naszej rekomendacji. Jak działają reklamy i pliki cookie, wyjaśnia Polityka prywatności.',
        ],
      },
      {
        heading: 'Brak gwarancji',
        paragraphs: [
          'Strona jest udostępniana w stanie, w jakim jest („as is”). Dbamy o jej poprawność i dostępność, ale nie obiecujemy, że będzie działać bez przerw ani bez błędów. Zapisane gry i statystyki znajdują się w Twojej przeglądarce i mogą przepaść po wyczyszczeniu jej danych.',
        ],
      },
      {
        heading: 'Ograniczenie odpowiedzialności',
        paragraphs: [
          'W zakresie dozwolonym przez prawo {site} nie ponosi odpowiedzialności za straty ani szkody wynikające z korzystania ze strony lub braku możliwości korzystania z niej.',
        ],
      },
      {
        heading: 'Zmiany i kontakt',
        paragraphs: [
          'Od czasu do czasu możemy aktualizować ten regulamin. Data powyżej wskazuje najnowszą wersję, a dalsze korzystanie ze strony oznacza jej akceptację. Pytania dotyczące regulaminu wysyłaj na {email}.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Zastrzeżenia prawne | Sudoku Toki',
    description: 'Ważne informacje o Sudoku Toki: poziomy trudności, dokładność solvera i podpowiedzi, linki zewnętrzne i reklamy.',
    h1: 'Zastrzeżenia prawne',
    updated: 'Ostatnia aktualizacja: 1 grudnia 2026',
    sections: [
      {
        heading: 'Dla rozrywki i nauki',
        paragraphs: ['{site} powstało dla zabawy i nauki sudoku. Nie jest to porada zawodowa żadnego rodzaju.'],
      },
      {
        heading: 'Poziomy trudności, podpowiedzi i solver',
        paragraphs: [
          'Poziom łamigłówki odzwierciedla potrzebne techniki rozwiązywania, a nie to, jak trudna wyda się Tobie. Podpowiedzi, wyjaśnienia i wyniki solvera są generowane automatycznie. Dokładnie je sprawdzamy, ale nie możemy obiecać, że są wolne od błędów.',
        ],
      },
      {
        heading: 'Linki zewnętrzne',
        paragraphs: [
          'Niektóre strony zawierają linki do innych witryn. Nie odpowiadamy za ich treść ani za sposób przetwarzania Twoich danych, a link nie oznacza naszej rekomendacji.',
        ],
      },
      {
        heading: 'Reklamy',
        paragraphs: [
          'Reklamy na tej stronie wyświetlają Google, Adsterra i ich partnerzy. Ich obecność nie oznacza rekomendacji żadnego produktu ani usługi, a my nie wybieramy, jakie reklamy widzisz.',
        ],
      },
      {
        heading: 'Pytania',
        paragraphs: ['Jeśli coś tutaj jest niejasne, napisz na {email}.'],
      },
    ],
  },

  contact: {
    title: 'Kontakt z Sudoku Toki | Pytania i opinie',
    description: 'Skontaktuj się z Sudoku Toki: pytania, poprawki, uwagi o łamigłówkach i prośby dotyczące prywatności wyślij e-mailem.',
    h1: 'Kontakt',
    lead: 'Pytania, poprawki, pomysły i prośby dotyczące prywatności są mile widziane. {site} prowadzi mały niezależny zespół, a każda wiadomość jest czytana.',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: 'O czym napisać',
        paragraphs: [
          'Napisz, jeśli jakaś łamigłówka wygląda błędnie, podpowiedź jest niezrozumiała, tłumaczenie można poprawić albo brakuje Ci jakiejś funkcji. Przy problemach ze stroną pomoże nazwa przeglądarki i urządzenia, bo łatwiej znajdziemy przyczynę.',
        ],
      },
      {
        heading: 'Kiedy odpowiadamy',
        paragraphs: ['Staramy się odpowiedzieć w ciągu trzech dni roboczych.'],
      },
      {
        heading: 'Prośby o prywatność i reklamy',
        paragraphs: [
          'Nie prowadzimy kont ani profili osobowych. W sprawach dotyczących Twoich danych lub reklam, które widzisz, najpierw przeczytaj Politykę prywatności, a jeśli nadal potrzebujesz pomocy, napisz do nas.',
        ],
      },
    ],
    issues: 'Wolisz zgłosić problem publicznie? Możesz {link} na stronie naszego projektu.',
    issuesLink: 'otworzyć zgłoszenie',
  },
};
