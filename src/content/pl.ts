import type { Dictionary } from "./types";

/**
 * Polish dictionary — the only source of UI copy.
 * Values in square brackets ([XX], [DO UZUPEŁNIENIA], [kontakt@...]) are placeholders to replace before launch.
 */
export const pl: Dictionary = {
  meta: {
    siteName: "Nexora Studio",
    title: "Nexora Studio — strony, aplikacje mobilne i automatyzacje AI",
    description:
      "Projektujemy i wdrażamy serwisy internetowe, aplikacje mobilne i automatyzacje AI, które skracają obsługę klienta, podnoszą konwersję i odciążają zespół.",
  },
  common: {
    skipToContent: "Przejdź do treści",
    sampleData: "Dane przykładowe",
    toFill: "[DO UZUPEŁNIENIA]",
  },
  nav: {
    homeLabel: "Nexora Studio, strona główna",
    primaryLabel: "Główna nawigacja",
    offer: {
      label: "Oferta",
      menuTitle: "Co budujemy",
      soonBadge: "Dostępne wkrótce",
      items: [
        {
          href: "/oferta#web",
          title: "Strony sprzedażowe",
          description: "Szybkie serwisy na Next.js, które zamieniają ruch w zapytania",
          icon: "globe",
        },
        {
          href: "/oferta#web",
          title: "Platformy z panelem klienta",
          description: "Portale, systemy zamówień i panele administracyjne",
          icon: "dashboard",
        },
        {
          href: "/oferta#mobile",
          title: "Aplikacje mobilne i PWA",
          description: "iOS, Android i aplikacje webowe działające jak natywne",
          icon: "smartphone",
        },
        {
          href: "/oferta#ai",
          title: "Automatyzacja procesów",
          description: "Leady, CRM, poczta i formularze połączone w jeden przepływ",
          icon: "workflow",
        },
        {
          href: "/oferta#ai",
          title: "Asystenci AI w Twoich systemach",
          description: "Agent, który kwalifikuje zapytania i przygotowuje odpowiedzi",
          icon: "bot",
          soon: true,
        },
        {
          href: "/sklep#warsztat-automatyzacje",
          title: "Warsztaty dla zespołów",
          description: "Praktyczne wdrożenie automatyzacji w codziennej pracy",
          icon: "graduation",
          soon: true,
        },
      ],
      allLabel: "Zobacz całą ofertę",
      allHref: "/oferta",
      moreLinks: [
        { href: "/nasze-wdrozenia", label: "Nasze wdrożenia" },
        { href: "/sklep", label: "Szkolenia i pakiety" },
      ],
    },
    links: [
      { href: "/sklep", label: "Szkolenia" },
      { href: "/o-nas#zespol", label: "Zespół" },
      { href: "/blog", label: "Blog", planned: true },
      { href: "/nasze-wdrozenia", label: "Case Study" },
      { href: "/#wycena", label: "Kontakt" },
    ],
    cta: "Wyceń projekt",
    ctaHref: "/#wycena",
    menuOpen: "Otwórz menu",
    menuClose: "Zamknij menu",
    mobileMenuLabel: "Menu",
    language: {
      label: "Język strony",
      current: "PL",
      options: [
        { code: "pl", label: "PL", available: true, unavailableHint: "" },
        { code: "en", label: "EN", available: false, unavailableHint: "Wersja angielska w przygotowaniu" },
      ],
    },
  },
  hero: {
    eyebrow: "Web · Mobile · Automatyzacje AI",
    title: {
      strong: "Strony, aplikacje i automatyzacje AI w jednym zespole.",
      muted: "Mierzymy efekt, nie liczbę funkcji.",
    },
    lead: "Budujemy serwisy, aplikacje mobilne i automatyzacje, które skracają obsługę klienta, podnoszą konwersję i odciążają Twój zespół. Każdy projekt zaczynamy od liczby, którą chcesz poprawić.",
    primaryCta: "Uruchom kalkulator wyceny",
    secondaryCta: "Zobacz realizacje",
    metricsLabel: "Wybrane wyniki",
    metrics: [
      { value: "4 min", label: "odpowiedź na lead zamiast 4 godzin" },
      { value: "[XX]%", label: "wyższa konwersja po przebudowie ścieżki" },
      { value: "[XX] h", label: "ręcznej pracy mniej co miesiąc" },
    ],
    stackLabel: "Technologie",
    stack: ["Next.js", "React Native", "Supabase", "Vercel", "Claude API", "n8n", "Make.com"],
    poster: {
      ariaLabel:
        "Schemat: strona internetowa, aplikacja mobilna i agent AI połączone w jeden proces obsługi klienta.",
      url: "twojafirma.pl",
      webLabel: "WEB",
      webCta: "Wyceń projekt",
      conversionLabel: "konwersja",
      mobileLabel: "MOBILE",
      mobileRows: ["Protokół #128", "Zdjęcia: 6", "Podpis klienta"],
      aiLabel: "AGENT AI",
      aiRows: ["lead zakwalifikowany", "zapis w CRM", "odpowiedź wysłana · 4 min"],
      hubLabel: "Twój proces",
    },
  },
  diagnosis: {
    badge: "Szybka diagnoza",
    title: "Zaznacz, co brzmi znajomo",
    lead: "Wybierz sytuacje, które dotyczą Twojej firmy. Pokażemy, od czego zacząć, i wstępnie uzupełnimy kalkulator wyceny.",
    draftNote: "[DO UZUPEŁNIENIA] Przykładowe sytuacje, do weryfikacji z realnymi rozmowami z klientami.",
    groupLabel: "Sytuacje do wyboru",
    solutionLabel: "Co z tym robimy",
    pillarBadges: { web: "WEB", mobile: "MOBILE", ai: "AI" },
    pillarNames: { web: "serwis internetowy", mobile: "aplikacja mobilna", ai: "automatyzacja i AI" },
    items: {
      "web-no-leads": {
        pain: "„Strona wygląda dobrze, ale prawie nikt przez nią do nas nie pisze.”",
        solution:
          "Przebudowujemy ścieżkę od wejścia do kontaktu: szybkie ładowanie, jasna oferta, krótki formularz i pomiar konwersji od pierwszego dnia.",
      },
      "web-manual-orders": {
        pain: "„Zamówienia przychodzą mailem i trafiają do arkusza, a potem przepisujemy je ręcznie.”",
        solution:
          "Budujemy system zamówień z płatnościami online i panelem administracyjnym, więc dane wpisuje klient, a nie Twój zespół.",
      },
      "web-status-calls": {
        pain: "„Klienci dzwonią, żeby zapytać, na jakim etapie jest ich zlecenie.”",
        solution:
          "Dajemy klientom panel ze statusem zlecenia, dokumentami i historią, a Twoim ludziom mniej telefonów.",
      },
      "mobile-paper-reports": {
        pain: "„Ekipa w terenie wypełnia protokoły na papierze, a biuro przepisuje je wieczorem.”",
        solution:
          "Tworzymy aplikację działającą bez zasięgu: zdjęcia, podpis klienta i gotowy PDF w biurze kilka minut po zakończeniu pracy.",
      },
      "mobile-returning-clients": {
        pain: "„Klienci regularnie do nas wracają, ale nie mamy dla nich nic na telefonie.”",
        solution:
          "Projektujemy aplikację lub PWA z rezerwacjami, przypomnieniami i historią usług, która skraca drogę do kolejnego zakupu.",
      },
      "ai-slow-lead-response": {
        pain: "„Odpisujemy na zapytania po kilku godzinach, a klient rozmawia już z konkurencją.”",
        solution:
          "Wdrażamy automatyczną kwalifikację leada: odpowiedź w kilka minut, zapis w CRM i powiadomienie handlowca o gorących tematach.",
      },
      "ai-repeated-questions": {
        pain: "„Codziennie odpowiadamy na te same pytania o ceny, terminy i dostępność.”",
        solution:
          "Uruchamiamy asystenta AI opartego na Twoich dokumentach, który odpowiada w granicach ustalonych reguł i przekazuje trudne sprawy człowiekowi.",
      },
      "ai-manual-copy-paste": {
        pain: "„Przeklejamy dane z formularzy, maili i faktur między systemami.”",
        solution:
          "Łączymy formularze, pocztę i CRM automatyzacją regułową. Często bez AI, bo prosta reguła jest tańsza i pewniejsza.",
      },
    },
    result: {
      emptyTitle: "Nie zaznaczono jeszcze żadnej sytuacji.",
      emptyHint: "Zaznacz co najmniej jedną kartę, żeby zobaczyć rekomendację.",
      countLabel: { one: "zaznaczona sytuacja", few: "zaznaczone sytuacje", many: "zaznaczonych sytuacji" },
      recommendationLabel: "Rekomendacja",
      recommendations: {
        web: {
          title: "Serwis lub platforma internetowa",
          text: "Największy efekt da uporządkowanie strony i procesów, które dziś obsługujesz ręcznie przez maila i arkusze.",
        },
        mobile: {
          title: "Aplikacja mobilna lub PWA",
          text: "Twoje problemy dotyczą pracy w terenie lub stałych klientów, a tu telefon jest najkrótszą drogą.",
        },
        ai: {
          title: "Automatyzacja i agenci AI",
          text: "Najwięcej czasu tracisz na powtarzalnej obsłudze. Zaczniemy od tego, co da się zautomatyzować regułami, a AI dodamy tam, gdzie ma sens.",
        },
        combined: {
          title: "Pakiet łączony",
          text: "Twoje sytuacje dotyczą kilku obszarów. Zaplanujemy wdrożenie etapami, tak żeby pierwszy etap zwrócił się najszybciej.",
        },
      },
      dominantHint: "Najwięcej sygnałów: {pillar}.",
      cta: "Przejdź do wyceny",
      ctaDisabledHint: "Zaznacz co najmniej jedną sytuację",
      privacyNote: "Nie zbieramy tu żadnych danych. Wybór zostaje w Twojej przeglądarce.",
    },
  },
  services: {
    badge: "Usługi",
    title: "Trzy obszary, jeden zespół",
    lead: "Dobieramy narzędzie do problemu, a nie odwrotnie. Łączymy stronę, aplikację i automatyzację tam, gdzie to się opłaca, a gdy wystarczy jedno z nich, mówimy to wprost.",
    outcomesLabel: "Co zyskujesz",
    makesSenseLabel: "Ma sens, gdy",
    stackLabel: "Technologie",
    pillars: [
      {
        id: "web",
        title: "Serwisy i platformy internetowe",
        description: "Strony sprzedażowe, portale z panelem klienta i dedykowane systemy zamówień.",
        outcomes: [
          "Strona ładuje się w mniej niż 2 sekundy na telefonie",
          "Zamówienia i zapytania trafiają prosto do systemu",
          "Panel klienta zamiast telefonów o status",
        ],
        makesSense:
          "strona ma sprzedawać, a nie tylko istnieć, albo obsługa zamówień i klientów wymaga dziś ręcznej pracy.",
        stack: ["Next.js", "Supabase", "Vercel", "TypeScript"],
      },
      {
        id: "mobile",
        title: "Aplikacje mobilne i PWA",
        description: "Szybkie aplikacje na iOS i Androida oraz aplikacje webowe działające jak natywne.",
        outcomes: [
          "Praca w terenie bez papieru i bez zasięgu",
          "Powiadomienia, które przypominają o Twojej usłudze",
          "Jedna baza kodu dla iOS i Androida",
        ],
        makesSense:
          "klienci lub pracownicy wracają do usługi regularnie albo pracują poza biurem. Przy jednorazowym kontakcie wystarczy dobra strona.",
        stack: ["React Native", "Expo", "PWA", "Supabase"],
      },
      {
        id: "ai",
        title: "Automatyzacja i agenci AI",
        description: "Automatyczna obsługa leadów, połączenie CRM, poczty i formularzy oraz dedykowani asystenci AI.",
        outcomes: [
          "Odpowiedź na zapytanie w minuty, nie w godziny",
          "Dane wpisane raz trafiają do wszystkich systemów",
          "Asystent AI z kontrolą i przekazaniem do człowieka",
        ],
        makesSense:
          "ten sam proces powtarzasz dziesiątki razy w tygodniu i potrafisz opisać, jak powinien przebiegać.",
        stack: ["Claude API", "n8n", "Make.com", "REST API"],
      },
    ],
    aiTypes: {
      badge: "Automatyzacja, agent czy integracja",
      title: "Nie każdy proces potrzebuje AI",
      lead: "Tak rozróżniamy trzy typy rozwiązań i tak decydujemy, które z nich ma sens w Twoim procesie.",
      whenLabel: "Kiedy ma sens",
      whenNotLabel: "Kiedy nie",
      items: [
        {
          id: "rules",
          name: "Automatyzacja regułowa",
          badge: "BEZ AI",
          description: "Stałe reguły: jeśli przyszedł formularz, utwórz wpis w CRM i wyślij potwierdzenie.",
          when: "Proces jest powtarzalny, a każdy przypadek wygląda podobnie.",
          whenNot: "Każde zgłoszenie wymaga przeczytania i oceny treści.",
        },
        {
          id: "agent",
          name: "Agent AI",
          badge: "AI",
          description: "Model językowy czyta, klasyfikuje i odpowiada w granicach, które ustalamy razem z Tobą.",
          when: "Masz dużo wiadomości w swobodnej formie i jasne zasady odpowiedzi.",
          whenNot: "Wystarczy prosta reguła albo pomyłka kosztuje więcej niż ręczna praca.",
        },
        {
          id: "integrations",
          name: "Integracje",
          badge: "API",
          description: "Łączymy CRM, pocztę, formularze i systemy księgowe przez API, żeby dane płynęły same.",
          when: "Te same dane wpisujesz w kilku miejscach.",
          whenNot: "Narzędzie ma gotowe połączenie, które w pełni wystarcza.",
        },
      ],
    },
    dual: {
      badge: "Biznes + Technologia",
      title: "Dwie perspektywy przy każdym projekcie",
      lead: "Liczymy zwrot, zanim napiszemy kod.",
      connector: "łączymy",
      columns: [
        {
          id: "business",
          badge: "BIZNES",
          title: "Czy ten proces się opłaca",
          points: [
            "Liczymy, ile dziś kosztuje proces wykonywany ręcznie",
            "Ustalamy miarę sukcesu przed pierwszą linijką kodu",
            "Mówimy wprost, gdy wdrożenie się nie zwróci",
          ],
        },
        {
          id: "technology",
          badge: "TECHNOLOGIA",
          title: "Czy to działa i jest bezpieczne",
          points: [
            "Kod, architektura i integracje w jednych rękach",
            "AI pod kontrolą: logi, limity i przekazanie do człowieka",
            "Kod i dostępy należą do Ciebie od pierwszego dnia",
          ],
        },
      ],
    },
  },
  cases: {
    badge: "Realizacje",
    title: "Problem, architektura, wynik",
    lead: "Trzy przykładowe wdrożenia, po jednym na filar. Kliknij kartę, żeby zobaczyć szczegóły techniczne i porównanie przed i po.",
    draftNote: "[DO UZUPEŁNIENIA] Scenariusze i liczby przykładowe, do podmiany na realne wdrożenia.",
    filterLabel: "Filtruj realizacje według kategorii",
    filters: { all: "Wszystkie", web: "Platformy Web", mobile: "Mobile", ai: "Automatyzacje AI" },
    categoryBadges: { web: "WEB", mobile: "MOBILE", ai: "AI" },
    problemLabel: "Problem klienta",
    architectureLabel: "Architektura i AI",
    resultLabel: "Wynik",
    openLabel: "Zobacz szczegóły",
    modal: {
      closeLabel: "Zamknij szczegóły realizacji",
      detailsLabel: "Szczegóły techniczne",
      stackLabel: "Technologie",
      comparisonTitle: "Ten sam proces przed i po wdrożeniu",
      comparisonHint: "Przesuń suwak albo użyj strzałek, żeby porównać.",
    },
    slider: {
      beforeLabel: "Przed",
      afterLabel: "Po",
      inputLabel: "Porównanie stanu przed i po wdrożeniu",
      valueText: "Widać {after}% stanu po wdrożeniu i {before}% stanu przed",
    },
    items: [
      {
        id: "b2b-orders",
        category: "web",
        client: "[DO UZUPEŁNIENIA] Hurtownia materiałów budowlanych",
        title: "Platforma zamówień B2B zamiast maili i telefonów",
        problem:
          "Zamówienia od stałych klientów przychodziły mailem i telefonem. Handlowcy przepisywali je ręcznie do systemu magazynowego, a klienci dzwonili, żeby dopytać o status.",
        architecture:
          "Next.js z panelem klienta, cenniki indywidualne z ERP przez API, płatności online i statusy zamówień aktualizowane automatycznie.",
        result: "Większość zamówień składana samodzielnie, bez przepisywania i bez telefonów o status.",
        resultMetric: { value: "[−70%]", label: "czasu obsługi zamówienia" },
        stack: ["Next.js", "Supabase", "Vercel", "REST API"],
        details: [
          "Synchronizacja cenników i stanów magazynowych z ERP co 15 minut",
          "Panel klienta: historia zamówień, faktury, ponowienie zamówienia jednym kliknięciem",
          "Role i uprawnienia dla kilku osób po stronie klienta",
          "Pomiar konwersji koszyka od pierwszego dnia",
        ],
        mockupLabel: "Makieta panelu zamówień B2B",
        comparison: {
          metrics: [
            { label: "Czas złożenia zamówienia", before: "[25 min]", after: "[4 min]" },
            { label: "Kroki do złożenia zamówienia", before: "[9]", after: "[3]" },
            { label: "Czas ładowania strony", before: "[4,8 s]", after: "[1,1 s]" },
          ],
          before: ["Zamówienie mailem lub telefonicznie", "Ręczne przepisywanie do ERP", "Pytania o status przez telefon"],
          after: ["Zamówienie w panelu, ceny z ERP", "Automatyczny zapis w systemie", "Status widoczny w panelu klienta"],
        },
      },
      {
        id: "field-service",
        category: "mobile",
        client: "[DO UZUPEŁNIENIA] Firma serwisująca klimatyzację",
        title: "Aplikacja dla serwisantów zamiast papierowych protokołów",
        problem:
          "Serwisanci wypełniali protokoły na papierze, a biuro przepisywało je wieczorem. Zdjęcia z realizacji ginęły w prywatnych telefonach, faktury wychodziły z kilkudniowym opóźnieniem.",
        architecture:
          "Aplikacja PWA działająca offline, protokół z podpisem klienta i zdjęciami, synchronizacja z panelem biura i automatyczna faktura po zamknięciu zlecenia.",
        result: "Protokół zamknięty na miejscu u klienta, faktura wysłana tego samego dnia.",
        resultMetric: { value: "[0]", label: "papierowych protokołów" },
        stack: ["PWA", "Next.js", "Supabase", "Offline sync"],
        details: [
          "Tryb offline z kolejką synchronizacji dla miejsc bez zasięgu",
          "Podpis klienta na ekranie i zdjęcia dołączane do zlecenia",
          "Panel biura z mapą zleceń i statusami w czasie rzeczywistym",
          "Instalacja z przeglądarki, bez sklepu z aplikacjami",
        ],
        mockupLabel: "Makieta aplikacji serwisowej",
        comparison: {
          metrics: [
            { label: "Czas obsługi zlecenia w terenie", before: "[55 min]", after: "[35 min]" },
            { label: "Papierowe dokumenty miesięcznie", before: "[320]", after: "[0]" },
            { label: "Czas do wystawienia faktury", before: "[3 dni]", after: "[2 h]" },
          ],
          before: ["Protokół na papierze", "Przepisywanie w biurze", "Zdjęcia w prywatnych telefonach"],
          after: ["Protokół w aplikacji z podpisem", "Dane od razu w panelu biura", "Zdjęcia przypięte do zlecenia"],
        },
      },
      {
        id: "lead-agent",
        category: "ai",
        client: "[DO UZUPEŁNIENIA] Firma szkoleniowa B2B",
        title: "Agent AI, który kwalifikuje leady w kilka minut",
        problem:
          "Zapytania z formularza, maila i LinkedIna trafiały do jednej skrzynki. Odpowiedź zajmowała średnio pół dnia, a część leadów nigdy nie trafiła do CRM.",
        architecture:
          "Webhook z formularzy do n8n, agent na Claude API klasyfikuje zapytanie i przygotowuje odpowiedź, a lead z notatką trafia do CRM. Handlowiec zatwierdza wiadomość jednym kliknięciem.",
        result: "Każdy lead w CRM w kilka minut, z gotowym szkicem odpowiedzi do akceptacji.",
        resultMetric: { value: "[4 min]", label: "zamiast 4 godzin na pierwszą odpowiedź" },
        stack: ["Claude API", "n8n", "Webhook", "CRM API"],
        details: [
          "Klasyfikacja zapytania: temat, budżet, pilność, dopasowanie do oferty",
          "Szkic odpowiedzi na podstawie bazy wiedzy firmy, zatwierdzany przez człowieka",
          "Dane osobowe nie trafiają do trenowania modelu, logi przechowywane w UE",
          "Raport tygodniowy: liczba leadów, czas odpowiedzi, źródła",
        ],
        mockupLabel: "Makieta panelu leadów z agentem AI",
        comparison: {
          metrics: [
            { label: "Czas pierwszej odpowiedzi", before: "[4 h]", after: "[4 min]" },
            { label: "Ręczne kroki na jeden lead", before: "[7]", after: "[1]" },
            { label: "Leady zapisane w CRM", before: "[60%]", after: "[100%]" },
          ],
          before: ["Ręczne sortowanie skrzynki", "Kopiowanie danych do CRM", "Odpowiedź pisana od zera"],
          after: ["Agent klasyfikuje zapytanie", "Lead w CRM automatycznie", "Gotowy szkic do akceptacji"],
        },
      },
    ],
  },
  process: {
    badge: "Proces",
    title: "Od briefu do wdrożenia w czterech krokach",
    lead: "Na każdym etapie wiesz, co dostajesz i ile to trwa. Bez czarnej skrzynki między wyceną a startem.",
    afterBrief: {
      title: "Co się stanie po wysłaniu briefu",
      lead: "Brief z kalkulatora to początek rozmowy, a nie zamówienie.",
      items: [
        {
          id: "response",
          label: "01",
          title: "Odpowiedź w ciągu [DO UZUPEŁNIENIA] h roboczych",
          text: "Brief czyta osoba, która poprowadzi projekt, a nie automat.",
        },
        {
          id: "call",
          label: "02",
          title: "Rozmowa 30 minut",
          text: "Telefon lub wideo, w zależności od tego, jaki kontakt zostawisz. Dopytujemy o proces i cele.",
        },
        {
          id: "offer",
          label: "03",
          title: "Wycena pod Twój zakres",
          text: "Pisemna propozycja z etapami i budżetem. Bez automatycznych ofert z szablonu.",
        },
      ],
    },
    stepsLabel: "Etapy współpracy",
    durationLabel: "Czas",
    deliverableLabel: "Dostajesz",
    steps: [
      {
        id: "analysis",
        icon: "search",
        title: "Analiza i specyfikacja",
        text: "Rozkładamy proces na kroki, liczymy, gdzie ucieka czas i pieniądze, i ustalamy mierzalny cel.",
        duration: "[1–2 tyg.]",
        deliverable: "Specyfikacja z zakresem i budżetem",
      },
      {
        id: "prototype",
        icon: "layout",
        title: "Prototyp UX/UI",
        text: "Klikalny prototyp kluczowych ekranów. Testujesz go przed pierwszą linijką kodu.",
        duration: "[1–2 tyg.]",
        deliverable: "Prototyp do akceptacji",
      },
      {
        id: "build",
        icon: "code",
        title: "Kodowanie i automatyzacja AI",
        text: "Budujemy w krótkich etapach z wersją testową dostępną co tydzień, razem z integracjami i agentami.",
        duration: "[2–10 tyg.]",
        deliverable: "Wersja testowa co tydzień",
      },
      {
        id: "launch",
        icon: "rocket",
        title: "Wdrożenie, testy i opieka",
        text: "Testy, wdrożenie produkcyjne, szkolenie zespołu i opieka po starcie z jasnym czasem reakcji.",
        duration: "[1 tydz. + opieka]",
        deliverable: "Działający system i dokumentacja",
      },
    ],
  },
  pricing: {
    badge: "Wycena",
    title: "Sprawdź orientacyjny budżet w minutę",
    lead: "Cztery krótkie kroki. Szacunek liczy się na bieżąco, a na końcu możesz wysłać brief, jeśli chcesz porozmawiać o szczegółach.",
    projectTypes: {
      website: "Strona",
      webPlatform: "Platforma Web",
      mobileApp: "Aplikacja mobilna",
      aiAutomation: "Automatyzacja AI",
      combined: "Pakiet łączony",
    },
    projectTypeHints: {
      website: "Strona firmowa lub sprzedażowa z formularzem i pomiarem konwersji",
      webPlatform: "Portal, system zamówień lub panel dla klientów",
      mobileApp: "Aplikacja iOS/Android lub PWA działająca jak natywna",
      aiAutomation: "Obsługa leadów, integracje i agenci AI w Twoich systemach",
      combined: "Kilka filarów naraz, np. platforma z automatyzacją",
    },
    modules: {
      clientPanel: "Panel klienta",
      payments: "Płatności online",
      crmIntegration: "Integracja CRM/API",
      aiAgent: "Agent AI / chatbot",
      multilingual: "Wielojęzyczność",
      adminPanel: "Panel administracyjny",
    },
    moduleHints: {
      clientPanel: "Logowanie, historia, dokumenty, statusy",
      payments: "Przelewy, BLIK, karty, subskrypcje",
      crmIntegration: "Połączenie z CRM, ERP, pocztą lub formularzami",
      aiAgent: "Kwalifikacja zapytań i odpowiedzi na bazie wiedzy",
      multilingual: "Wersje językowe treści i interfejsu",
      adminPanel: "Zarządzanie treścią, użytkownikami i danymi",
    },
    timelines: {
      express: { label: "Ekspres", hint: "2–4 tygodnie, węższy zakres na start" },
      standard: { label: "Standard", hint: "1–2 miesiące, pełny zakres" },
      longTerm: { label: "Długofalowy rozwój", hint: "Pierwszy etap, potem rozwój co miesiąc" },
    },
    steps: [
      { label: "Typ", title: "Co chcesz zbudować?", hint: "Wybierz jedną opcję." },
      { label: "Moduły", title: "Jakie moduły są potrzebne?", hint: "Zaznacz dowolne albo przejdź dalej bez modułów." },
      { label: "Harmonogram", title: "Jak szybko i w jakim trybie?", hint: "Wybierz jedną opcję." },
      { label: "Wynik", title: "Twój szacunek i brief", hint: "Sprawdź wynik i wyślij brief, jeśli chcesz porozmawiać." },
    ],
    progressLabel: "Krok {current} z {total}",
    prefilledNote: "Wstępnie zaznaczyliśmy typ projektu i moduły na podstawie Twojej diagnozy. Możesz je zmienić.",
    requiredHint: "Wybierz jedną opcję, żeby przejść dalej.",
    back: "Wstecz",
    next: "Dalej",
    showResult: "Pokaż wynik",
    summary: {
      title: "Orientacyjny szacunek",
      liveLabel: "Aktualizuje się na bieżąco",
      emptyHint: "Wybierz typ projektu, a pokażemy orientacyjny budżet i czas realizacji.",
      budgetLabel: "Budżet",
      timeLabel: "Czas realizacji",
      hoursLabel: "Oszczędność czasu",
      hoursNote: "szacunek, nie oferta",
      budgetValue: "{min}–{max} tys. zł netto",
      weeksValue: "{min}–{max} tyg.",
      hoursValue: "{min}–{max} h / mies.",
      longTermNote: "Dotyczy pierwszego etapu. Dalszy rozwój rozliczamy miesięcznie.",
      disclaimer: "Przedział orientacyjny na podstawie typowych projektów. Dokładną wycenę przygotujemy po rozmowie.",
      typeLabel: "Typ",
      modulesLabel: "Moduły",
      timelineLabel: "Harmonogram",
      noModules: "bez dodatkowych modułów",
      notSelected: "nie wybrano",
    },
    form: {
      title: "Wyślij brief",
      lead: "Odezwiemy się z pytaniami i wyceną pod Twój zakres. Wybrane opcje dołączymy automatycznie.",
      optional: "(opcjonalnie)",
      name: { label: "Imię", placeholder: "np. Anna" },
      company: { label: "Firma", placeholder: "Nazwa firmy" },
      contact: {
        label: "E-mail lub WhatsApp",
        placeholder: "anna@firma.pl lub +48 600 000 000",
        hint: "Odpowiemy tam, gdzie wolisz.",
      },
      message: { label: "Krótki opis", placeholder: "Co chcesz usprawnić i po czym poznasz, że się udało?" },
      consentText: "Zgadzam się na kontakt w sprawie tej wyceny. Dane przetwarzamy zgodnie z",
      consentLink: "polityką prywatności",
      honeypotLabel: "Strona internetowa (zostaw puste)",
      submit: "Wyślij brief",
      sending: "Wysyłanie…",
      errors: {
        name: "Podaj imię (2–80 znaków).",
        company: "Nazwa firmy może mieć maksymalnie 120 znaków.",
        contact: "Podaj poprawny e-mail albo numer telefonu.",
        message: "Opisz projekt w kilku słowach (min. 10 znaków).",
        consent: "Zgoda na kontakt jest wymagana, żebyśmy mogli odpowiedzieć.",
      },
      errorSummary: "Popraw zaznaczone pola.",
      success: {
        title: "Brief wysłany",
        text: "Dziękujemy. Odezwiemy się w ciągu [DO UZUPEŁNIENIA] h roboczych na podany kontakt.",
        again: "Wyślij kolejny brief",
      },
      failure: {
        generic: "Nie udało się wysłać briefu. Spróbuj ponownie albo napisz na [kontakt@twojadomena.pl].",
        rate_limited: "Wysłano już kilka briefów z tego urządzenia. Spróbuj ponownie za kilka minut.",
        network: "Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie.",
      },
    },
  },
  faq: {
    badge: "FAQ",
    title: "Pytania, które słyszymy najczęściej",
    lead: "Jeśli Twojego pytania tu nie ma, wpisz je w briefie. Odpowiemy przy pierwszym kontakcie.",
    items: [
      {
        id: "cost",
        question: "Ile kosztuje projekt i od czego zależy cena?",
        answer:
          "Od zakresu, liczby integracji i tempa. Kalkulator powyżej pokazuje orientacyjny przedział. Po rozmowie dostajesz pisemną wycenę z podziałem na etapy, więc wiesz, za co płacisz.",
      },
      {
        id: "ownership",
        question: "Do kogo należy kod i dane?",
        answer:
          "Do Ciebie. Po odbiorze przekazujemy repozytorium, dostępy i dokumentację. Konta w usługach chmurowych zakładamy na Twoją firmę.",
      },
      {
        id: "time",
        question: "Jak długo trwa wdrożenie?",
        answer:
          "Prosta strona to zwykle 2–4 tygodnie, platforma lub aplikacja 1–3 miesiące. Automatyzację jednego procesu często uruchamiamy w 2–3 tygodnie. Wersję testową widzisz co tydzień.",
      },
      {
        id: "ai-data",
        question: "Czy moje dane są bezpieczne, gdy korzystacie z AI?",
        answer:
          "Używamy API modeli w trybie, w którym dane nie służą do trenowania. Przekazujemy tylko to, czego agent potrzebuje, logi trzymamy w UE, a decyzje wysyłane do klientów zatwierdza człowiek.",
      },
      {
        id: "need-ai",
        question: "Skąd mam wiedzieć, czy potrzebuję AI?",
        answer:
          "Często nie potrzebujesz. Jeśli proces ma stałe reguły, wystarczy automatyzacja regułowa, która jest tańsza i przewidywalna. AI proponujemy tam, gdzie trzeba rozumieć treść, np. maile lub zapytania.",
      },
      {
        id: "support",
        question: "Co po starcie projektu?",
        answer:
          "Oferujemy opiekę z jasnym czasem reakcji, aktualizacjami i monitoringiem. Możesz też przejąć projekt we własnym zespole, bo dostajesz pełną dokumentację.",
      },
    ],
  },
  cookies: {
    triggerLabel: "Ustawienia plików cookie",
    title: "Pliki cookie",
    text: "Ta strona korzysta wyłącznie z technicznie niezbędnych plików cookie. Nie używamy narzędzi analitycznych ani reklamowych.",
    draftNote: "[DO UZUPEŁNIENIA] Zaktualizuj po dodaniu analityki lub zewnętrznych skryptów.",
    privacyLabel: "Polityka prywatności",
    closeLabel: "Zamknij",
  },
  offerPage: {
    metaTitle: "Oferta",
    metaDescription:
      "Serwisy i platformy internetowe, aplikacje mobilne oraz automatyzacje z agentami AI. Zobacz, w czym pomagamy firmom z sektora MŚP.",
    badge: "Oferta",
    title: "Co możemy dla Ciebie zbudować",
    lead: "Zaczynamy od procesu, który chcesz usprawnić, a dopiero potem dobieramy technologię. Strona, aplikacja albo automatyzacja: każda ma mierzalny cel.",
    moreLabel: "Dowiedz się więcej",
    cards: [
      {
        id: "web",
        title: "Serwisy i platformy internetowe",
        description:
          "Strony sprzedażowe, portale z panelem klienta i dedykowane systemy zamówień. Szybkie, przygotowane pod SEO i łatwe do rozwijania razem z firmą.",
        href: "/#uslugi",
        illustrationLabel: "Ilustracja: okno przeglądarki z układem strony i wykresem konwersji",
      },
      {
        id: "mobile",
        title: "Aplikacje mobilne i PWA",
        description:
          "Aplikacje na iOS i Android oraz aplikacje webowe, które działają jak natywne. Dla klientów, dla zespołów w terenie i wszędzie tam, gdzie liczy się szybkość.",
        href: "/#uslugi",
        illustrationLabel: "Ilustracja: telefon z listą zadań i powiadomieniem",
      },
      {
        id: "ai",
        title: "Automatyzacja i agenci AI",
        description:
          "Automatyczna obsługa leadów, połączenie CRM, poczty i formularzy oraz asystenci AI. Mówimy wprost, kiedy wystarczy automatyzacja regułowa, a kiedy potrzebny jest agent.",
        href: "/#uslugi",
        illustrationLabel: "Ilustracja: schemat przepływu z węzłem agenta AI łączącym formularz, CRM i pocztę",
      },
    ],
  },
  shopPage: {
    metaTitle: "Szkolenia i pakiety",
    metaDescription:
      "Warsztaty, kurs online i pakiety wdrożeniowe z automatyzacji i AI dla zespołów firm MŚP. Program, format i cena każdego pakietu w jednym miejscu.",
    badge: "Szkolenia i pakiety",
    title: "Naucz zespół automatyzacji, zanim zamówisz wdrożenie",
    lead: "Krótkie, praktyczne formaty dla firm, które chcą same zacząć od automatyzacji i AI. Każdy kończy się działającym przepływem, a nie prezentacją.",
    draftNote: "[DO UZUPEŁNIENIA] Programy, terminy i ceny przykładowe. Do czasu uruchomienia sklepu przycisk prowadzi do formularza kontaktowego.",
    soonBadge: "Dostępne wkrótce",
    includesLabel: "W pakiecie",
    cta: "Sprawdź ofertę",
    products: [
      {
        id: "warsztat-automatyzacje",
        mockup: "workshop",
        badge: "Warsztat na żywo",
        title: "Automatyzacja obsługi leadów w jeden dzień",
        description:
          "Cały zespół sprzedaży przy jednym stole. Mapujemy drogę zapytania od formularza do CRM i na miejscu budujemy pierwszy działający przepływ na Waszych narzędziach.",
        points: [
          "Mapa obecnego procesu obsługi zapytań i miejsc, w których ginie czas",
          "Pierwszy przepływ: formularz → CRM → powiadomienie, uruchomiony na warsztacie",
          "Lista kolejnych automatyzacji z szacunkiem oszczędności godzin",
          "30 dni wsparcia mailowego po warsztacie",
        ],
        meta: [
          { label: "Format", value: "Stacjonarnie lub online" },
          { label: "Czas", value: "[1 dzień, 6 h]" },
          { label: "Cena", value: "[DO UZUPEŁNIENIA] zł netto" },
        ],
        mockupLabel: "Makieta pakietu warsztatowego: agenda dnia i schemat przepływu leadów",
        href: "/#wycena",
        soon: true,
      },
      {
        id: "kurs-ai-zespol",
        mockup: "course",
        badge: "Kurs online",
        title: "AI w codziennej pracy zespołu",
        description:
          "Kurs wideo dla osób, które piszą maile, oferty i raporty. Uczy pracy z asystentem AI na realnych zadaniach firmy, z zasadami bezpieczeństwa danych od pierwszej lekcji.",
        points: [
          "[XX] lekcji wideo po 10–15 minut z zadaniami do wykonania",
          "Gotowe instrukcje dla asystenta AI do ofert, maili i podsumowań",
          "Zasady pracy z danymi klientów i dokumentami firmowymi",
          "Certyfikat ukończenia dla każdego uczestnika",
        ],
        meta: [
          { label: "Format", value: "Online, we własnym tempie" },
          { label: "Dostęp", value: "[12 miesięcy]" },
          { label: "Cena", value: "[DO UZUPEŁNIENIA] zł netto / osoba" },
        ],
        mockupLabel: "Makieta kursu online: odtwarzacz wideo i lista lekcji",
        href: "/#wycena",
        soon: true,
      },
      {
        id: "pakiet-n8n",
        mockup: "kit",
        badge: "Pakiet wdrożeniowy",
        title: "Start z n8n: gotowe przepływy i konfiguracja",
        description:
          "Dla firm, które chcą mieć automatyzacje u siebie. Konfigurujemy n8n na Twoim serwerze, dostarczamy zestaw sprawdzonych przepływów i uczymy jedną osobę, jak je rozwijać.",
        points: [
          "Instalacja i zabezpieczenie n8n na Twojej infrastrukturze",
          "[XX] gotowych przepływów: leady, faktury, powiadomienia, raporty",
          "Dokumentacja każdego przepływu w języku polskim",
          "2 godziny konsultacji dla osoby, która będzie utrzymywać system",
        ],
        meta: [
          { label: "Format", value: "Wdrożenie zdalne" },
          { label: "Czas", value: "[5 dni roboczych]" },
          { label: "Cena", value: "[DO UZUPEŁNIENIA] zł netto" },
        ],
        mockupLabel: "Makieta pakietu wdrożeniowego: zestaw połączonych węzłów automatyzacji",
        href: "/#wycena",
      },
    ],
  },
  caseStudiesPage: {
    metaTitle: "Nasze wdrożenia",
    metaDescription:
      "Przykładowe wdrożenia Nexora Studio: platforma zamówień B2B, aplikacja dla serwisantów i agent AI do kwalifikacji leadów. Problem, architektura i mierzalny wynik.",
    badge: "Case Study",
    title: "Nasze wdrożenia",
    lead: "Każde wdrożenie opisujemy tak samo: problem klienta, zastosowana architektura i liczba, która się zmieniła. Otwórz case study, żeby porównać proces przed i po.",
    draftNote: "[DO UZUPEŁNIENIA] Klienci, domeny i liczby przykładowe, do podmiany na realne wdrożenia.",
    domainLabel: "Domena projektu",
    cta: "Zobacz Case Study",
    items: [
      {
        caseId: "b2b-orders",
        domain: "[hurtownia-klienta].pl",
        summary:
          "Panel zamówień z cennikami z ERP i płatnościami online. Klienci składają zamówienia sami, a handlowcy przestali przepisywać maile.",
      },
      {
        caseId: "field-service",
        domain: "[serwis-klienta].pl",
        summary:
          "Aplikacja PWA działająca offline. Protokół z podpisem i zdjęciami zamykany u klienta, faktura wychodzi tego samego dnia.",
      },
      {
        caseId: "lead-agent",
        domain: "[szkolenia-klienta].pl",
        summary:
          "Agent na Claude API klasyfikuje zapytania i przygotowuje odpowiedź do akceptacji. Każdy lead trafia do CRM w kilka minut.",
      },
    ],
    nextCard: {
      badge: "Twój projekt",
      title: "Tu może być Twoje wdrożenie",
      text: "Opisz proces, który zabiera Twojemu zespołowi najwięcej czasu. W kalkulatorze zobaczysz orientacyjny budżet i termin.",
      cta: "Wyceń projekt",
      href: "/#wycena",
    },
  },
  aboutPage: {
    metaTitle: "O nas",
    metaDescription:
      "Poznaj zespół Nexora Studio: specjalizacje, doświadczenie we wdrożeniach web, mobile i AI oraz dane firmy.",
    hero: {
      badge: "O nas",
      title: "Mały zespół, który odpowiada za cały proces",
      lead: "Łączymy projektowanie, programowanie i automatyzację AI. Rozmawiasz z osobami, które potem piszą kod i wdrażają rozwiązanie, bez pośredników i przekazywania projektu dalej.",
      cta: "Porozmawiajmy o projekcie",
      ctaHref: "/#wycena",
      statsLabel: "Nexora Studio w liczbach (dane przykładowe)",
      stats: [
        { value: "[XX]+", label: "wdrożonych projektów" },
        { value: "[XX]+", label: "godzin ręcznej pracy oszczędzonych miesięcznie" },
        { value: "[XX]", label: "lat doświadczenia zespołu" },
      ],
      backgroundNote: "[DO UZUPEŁNIENIA: zdjęcie zespołu w tle]",
      press: {
        label: "Wycinek prasowy",
        outlet: "[DO UZUPEŁNIENIA: nazwa redakcji]",
        headline: "[DO UZUPEŁNIENIA: tytuł publikacji o studiu]",
        excerpt:
          "[DO UZUPEŁNIENIA] Krótki fragment artykułu lub wywiadu. Dodaj tylko publikację, która rzeczywiście się ukazała, z datą i źródłem.",
        date: "[DO UZUPEŁNIENIA: data]",
        annotation: "tu wstaw prawdziwą publikację",
      },
    },
    specializations: {
      badge: "Specjalizacje",
      title: "W czym jesteśmy naprawdę dobrzy",
      lead: "Sześć obszarów, w których prowadzimy projekt od analizy po utrzymanie. Poza nimi mówimy wprost, że lepiej poszukać innego wykonawcy.",
      items: [
        {
          id: "web",
          icon: "layout",
          title: "Serwisy i platformy web",
          description: "Strony sprzedażowe, portale z panelem klienta i systemy zamówień na Next.js.",
        },
        {
          id: "mobile",
          icon: "smartphone",
          title: "Aplikacje mobilne i PWA",
          description: "Aplikacje dla klientów i zespołów w terenie, także offline.",
        },
        {
          id: "automation",
          icon: "workflow",
          title: "Automatyzacja regułowa",
          description: "Przepływy w n8n i Make.com tam, gdzie AI nie jest potrzebne.",
        },
        {
          id: "agents",
          icon: "bot",
          title: "Agenci AI",
          description: "Asystenci, którzy kwalifikują zapytania i przygotowują odpowiedzi pod kontrolą człowieka.",
        },
        {
          id: "integrations",
          icon: "plug",
          title: "Integracje i API",
          description: "Łączymy CRM, pocztę, płatności i systemy wewnętrzne w jeden proces.",
        },
        {
          id: "security",
          icon: "shield",
          title: "Bezpieczeństwo i utrzymanie",
          description: "Logi, limity, kopie zapasowe i opieka po starcie, z jasnym zakresem.",
        },
      ],
    },
    team: {
      badge: "Zespół",
      title: "Ludzie, z którymi będziesz pracować",
      lead: "Każda osoba odpowiada za konkretny etap projektu. Wiesz, do kogo pisać i kto podejmuje decyzję.",
      listLabel: "Członkowie zespołu",
      draftNote: "[DO UZUPEŁNIENIA] Imiona, role, zdjęcia i opisy do podmiany na dane zespołu.",
      members: [
        {
          id: "strategy",
          name: "[Imię Nazwisko]",
          role: "Strategia i analiza procesów",
          bio: "[DO UZUPEŁNIENIA] Liczy, ile kosztuje proces wykonywany ręcznie, i ustala miarę sukcesu przed startem projektu.",
          photoAlt: "[DO UZUPEŁNIENIA] Portret: strategia i analiza procesów",
        },
        {
          id: "design",
          name: "[Imię Nazwisko]",
          role: "Projektowanie UX/UI",
          bio: "[DO UZUPEŁNIENIA] Projektuje ścieżki, które prowadzą klienta od wejścia na stronę do wysłania zapytania.",
          photoAlt: "[DO UZUPEŁNIENIA] Portret: projektowanie UX/UI",
        },
        {
          id: "engineering",
          name: "[Imię Nazwisko]",
          role: "Web i mobile",
          bio: "[DO UZUPEŁNIENIA] Odpowiada za architekturę, kod i wydajność serwisów oraz aplikacji mobilnych.",
          photoAlt: "[DO UZUPEŁNIENIA] Portret: web i mobile",
        },
        {
          id: "ai",
          name: "[Imię Nazwisko]",
          role: "Automatyzacje i agenci AI",
          bio: "[DO UZUPEŁNIENIA] Buduje przepływy i agentów AI z logami, limitami i przekazaniem sprawy do człowieka.",
          photoAlt: "[DO UZUPEŁNIENIA] Portret: automatyzacje i agenci AI",
        },
      ],
    },
    experience: {
      badge: "Doświadczenie",
      title: "Wybrane wdrożenia",
      lead: "Przykładowe projekty pokazujące, jak pracujemy. Do podmiany na realne wdrożenia po zgodzie klientów.",
      logosLabel: "Klienci (do uzupełnienia)",
      logoPlaceholder: "[LOGO]",
      logoCount: 5,
      counterSeparator: "/",
      cases: [
        {
          id: "orders",
          pillar: "web",
          client: "[DO UZUPEŁNIENIA: klient, branża]",
          title: "Platforma zamówień B2B z panelem klienta",
          points: [
            "Zamówienia online zamiast telefonów i maili",
            "Panel klienta z historią i fakturami",
            "Integracja z systemem magazynowym",
            "Czas złożenia zamówienia: [XX] min mniej",
          ],
          mockupLabel: "Makieta tabletu: panel zamówień z listą produktów i koszykiem",
        },
        {
          id: "field",
          pillar: "mobile",
          client: "[DO UZUPEŁNIENIA: klient, branża]",
          title: "Aplikacja do protokołów serwisowych w terenie",
          points: [
            "Protokół ze zdjęciami i podpisem klienta",
            "Praca offline i synchronizacja po powrocie zasięgu",
            "Raport PDF wysyłany automatycznie",
            "[XX] dokumentów papierowych mniej miesięcznie",
          ],
          mockupLabel: "Makieta tabletu: formularz protokołu ze zdjęciami i podpisem",
        },
        {
          id: "leads",
          pillar: "ai",
          client: "[DO UZUPEŁNIENIA: klient, branża]",
          title: "Agent AI do kwalifikacji leadów",
          points: [
            "Kwalifikacja zapytań według kryteriów handlowców",
            "Automatyczny zapis leada w CRM",
            "Szkic odpowiedzi do akceptacji przez człowieka",
            "Odpowiedź w [XX] min zamiast [XX] h",
          ],
          mockupLabel: "Makieta tabletu: skrzynka leadów z oceną agenta AI",
        },
      ],
    },
    education: {
      badge: "Edukacja",
      title: "Dzielimy się tym, czego się nauczyliśmy",
      lead: "Prowadzimy warsztaty i publikujemy praktyczne materiały o automatyzacji i AI dla firm.",
      photoNote: "[DO UZUPEŁNIENIA: zdjęcie z warsztatów]",
      photoAlt: "Miejsce na zdjęcie z warsztatów zespołu",
      statsLabel: "Edukacja w liczbach (dane przykładowe)",
      stats: [
        { value: "[XX]", label: "przeprowadzonych warsztatów" },
        { value: "[XX]+", label: "uczestników" },
        { value: "[XX]", label: "opublikowanych poradników" },
      ],
      socialLabel: "Znajdziesz nas tutaj",
      social: [
        { id: "linkedin", label: "LinkedIn", handle: "[DO UZUPEŁNIENIA]" },
        { id: "youtube", label: "YouTube", handle: "[DO UZUPEŁNIENIA]" },
        { id: "newsletter", label: "Newsletter", handle: "[DO UZUPEŁNIENIA]" },
      ],
    },
    company: {
      badge: "Dane firmy",
      title: "Dane firmy i kontakt",
      lead: "Wszystko, czego potrzebujesz do umowy i faktury.",
      items: [
        { id: "name", label: "Nazwa", value: "[DO UZUPEŁNIENIA: pełna nazwa firmy]" },
        { id: "nip", label: "NIP", value: "[DO UZUPEŁNIENIA]" },
        { id: "registry", label: "KRS / REGON", value: "[DO UZUPEŁNIENIA]" },
        { id: "address", label: "Adres", value: "[DO UZUPEŁNIENIA: ulica, kod, miasto]" },
        { id: "phone", label: "Telefon / WhatsApp", value: "[+48 ...]" },
        {
          id: "email",
          label: "E-mail",
          value: "[kontakt@twojadomena.pl]",
          href: "mailto:kontakt@twojadomena.pl",
        },
      ],
      cta: "Wyceń projekt",
      ctaHref: "/#wycena",
    },
  },
  seo: {
    // [DO UZUPEŁNIENIA] Docelowa domena. Na produkcji nadpisywana zmienną środowiskową SITE_URL.
    siteUrl: "https://twojadomena.pl",
    locale: "pl_PL",
    language: "pl",
    ogImage: {
      alt: "Nexora Studio: strony, aplikacje mobilne i automatyzacje AI",
      eyebrow: "Web · Mobile · Automatyzacje AI",
      title: "Strony, aplikacje i automatyzacje AI w jednym zespole",
      footer: "Mierzymy efekt, nie liczbę funkcji",
    },
    organization: {
      // [DO UZUPEŁNIENIA] Pełna nazwa prawna; pola z nawiasami kwadratowymi nie trafiają do JSON-LD.
      legalName: "[DO UZUPEŁNIENIA: pełna nazwa firmy]",
      email: "kontakt@twojadomena.pl",
      telephone: "[+48 ...]",
      areaServed: "Polska",
      priceRange: "[DO UZUPEŁNIENIA]",
      knowsAbout: [
        "Tworzenie stron internetowych",
        "Platformy webowe",
        "Aplikacje mobilne",
        "Progressive Web Apps",
        "Automatyzacja procesów biznesowych",
        "Agenci AI",
        "Integracje CRM i API",
      ],
      catalogName: "Usługi Nexora Studio",
    },
  },
  footer: {
    tagline: "Strony, aplikacje mobilne i automatyzacje AI dla firm, które liczą efekty.",
    nameNote: "Nexora Studio to nazwa robocza.",
    contactTitle: "Kontakt",
    email: "[kontakt@twojadomena.pl]",
    emailHref: "mailto:kontakt@twojadomena.pl",
    phone: "[+48 ...]",
    domain: "[https://twojadomena.pl]",
    navTitle: "Na stronie",
    legalTitle: "Informacje",
    privacyLabel: "Polityka prywatności",
    copyright: "© 2026 Nexora Studio. Wszelkie prawa zastrzeżone.",
  },
  privacy: {
    metaTitle: "Polityka prywatności",
    metaDescription: "Zasady przetwarzania danych osobowych w serwisie Nexora Studio.",
    eyebrow: "Informacje prawne",
    title: "Polityka prywatności",
    draftNote:
      "[DO UZUPEŁNIENIA] Bazowa wersja dokumentu. Przed publikacją uzupełnij dane administratora i zweryfikuj treść z prawnikiem.",
    updated: "Ostatnia aktualizacja: [DO UZUPEŁNIENIA]",
    backLabel: "Wróć na stronę główną",
    sections: [
      {
        heading: "1. Administrator danych",
        paragraphs: [
          "Administratorem danych osobowych jest [DO UZUPEŁNIENIA: pełna nazwa firmy, adres, NIP]. Kontakt w sprawie danych: [kontakt@twojadomena.pl].",
        ],
      },
      {
        heading: "2. Jakie dane zbieramy",
        paragraphs: [
          "Przez formularz briefu zbieramy imię, nazwę firmy, adres e-mail lub numer WhatsApp oraz opis projektu, który sam podajesz.",
          "Szybka diagnoza i kalkulator wyceny działają w Twojej przeglądarce. Wybrane odpowiedzi zapisujemy tylko w pamięci sesji przeglądarki (sessionStorage) i nie wysyłamy ich, dopóki nie wyślesz briefu.",
        ],
      },
      {
        heading: "3. Cel i podstawa przetwarzania",
        paragraphs: [
          "Dane z formularza przetwarzamy, aby odpowiedzieć na zapytanie i przygotować ofertę (art. 6 ust. 1 lit. b RODO) na podstawie Twojej zgody na kontakt (art. 6 ust. 1 lit. a RODO).",
          "Możemy też przetwarzać dane w celu ustalenia lub obrony roszczeń (art. 6 ust. 1 lit. f RODO).",
        ],
      },
      {
        heading: "4. Odbiorcy danych",
        paragraphs: [
          "Dane mogą trafić do dostawców usług, z których korzystamy: hostingu, poczty e-mail, CRM i narzędzi automatyzacji. [DO UZUPEŁNIENIA: lista dostawców i informacja o przekazaniu poza EOG].",
        ],
      },
      {
        heading: "5. Okres przechowywania",
        paragraphs: [
          "Dane z zapytań przechowujemy przez czas potrzebny do obsługi zapytania, a następnie przez [DO UZUPEŁNIENIA] lub do wycofania zgody.",
        ],
      },
      {
        heading: "6. Twoje prawa",
        paragraphs: [
          "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz wycofania zgody w dowolnym momencie. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.",
        ],
      },
      {
        heading: "7. Pliki cookies",
        paragraphs: [
          "Na tym etapie serwis nie używa plików cookies analitycznych ani marketingowych. [DO UZUPEŁNIENIA po dodaniu analityki].",
        ],
      },
    ],
  },
};
