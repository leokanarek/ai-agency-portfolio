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
          href: "/sklep",
          title: "Warsztaty dla zespołów",
          description: "Praktyczne wdrożenie automatyzacji w codziennej pracy",
          icon: "graduation",
          soon: true,
          planned: true,
        },
      ],
      allLabel: "Zobacz całą ofertę",
      allHref: "/oferta",
    },
    links: [
      { href: "/sklep", label: "Szkolenia", planned: true },
      { href: "/o-nas#zespol", label: "Zespół" },
      { href: "/blog", label: "Blog", planned: true },
      { href: "/#realizacje", label: "Case Study" },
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
    eyebrow: "Szybka diagnoza",
    title: {
      strong: "Zaznacz, co brzmi znajomo.",
      muted: "Pokażemy, od czego zacząć.",
    },
    lead: "Wybierz sytuacje, które dotyczą Twojej firmy. Na tej podstawie podpowiemy kierunek i wstępnie uzupełnimy kalkulator wyceny.",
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
    eyebrow: "Usługi",
    title: {
      strong: "Trzy obszary, jeden zespół.",
      muted: "Wybieramy narzędzie do problemu, a nie odwrotnie.",
    },
    lead: "Łączymy stronę, aplikację i automatyzację tam, gdzie to się opłaca. Tam, gdzie wystarczy jedno z nich, mówimy to wprost.",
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
      eyebrow: "Automatyzacja, agent czy integracja",
      title: {
        strong: "Nie każdy proces potrzebuje AI.",
        muted: "Tak rozróżniamy trzy typy rozwiązań.",
      },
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
      eyebrow: "Biznes + Technologia",
      title: {
        strong: "Dwie perspektywy przy każdym projekcie.",
        muted: "Liczymy zwrot, zanim napiszemy kod.",
      },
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
  placeholders: {
    badge: "W przygotowaniu",
    cases: {
      eyebrow: "Realizacje",
      title: { strong: "Problem, rozwiązanie, wynik.", muted: "Case studies pojawią się w kolejnym etapie." },
      text: "Tu znajdą się realizacje z filtrem kategorii i porównaniem Przed / Po.",
    },
    process: {
      eyebrow: "Proces",
      title: { strong: "Cztery kroki współpracy.", muted: "Opis procesu pojawi się w kolejnym etapie." },
      text: "Analiza i specyfikacja, prototyp UX/UI, kodowanie i automatyzacja, wdrożenie i opieka.",
    },
    pricing: {
      eyebrow: "Wycena",
      title: { strong: "Kalkulator wyceny.", muted: "Konfigurator pojawi się w kolejnym etapie." },
      text: "Tu znajdzie się 4-krokowy konfigurator z orientacyjnym budżetem i czasem realizacji.",
      handoffTitle: "Dane przekazane z diagnozy",
      handoffEmpty: "Zrób szybką diagnozę powyżej, a wstępnie uzupełnimy wycenę.",
      projectTypeLabel: "Typ projektu",
      modulesLabel: "Moduły",
      noModules: "brak, dobierzesz je w kalkulatorze",
    },
  },
  pricing: {
    projectTypes: {
      website: "Strona",
      webPlatform: "Platforma Web",
      mobileApp: "Aplikacja mobilna",
      aiAutomation: "Automatyzacja AI",
      combined: "Pakiet łączony",
    },
    modules: {
      clientPanel: "Panel klienta",
      payments: "Płatności online",
      crmIntegration: "Integracja CRM/API",
      aiAgent: "Agent AI / chatbot",
      multilingual: "Wielojęzyczność",
      adminPanel: "Panel administracyjny",
    },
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
