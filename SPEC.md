\# Specyfikacja Strony Portfolio — Nexora Studio (nazwa robocza)



\## 1. Pozycjonowanie i cel

\- \*\*Firma:\*\* Nexora Studio (nazwa robocza, do weryfikacji dostępności przed publikacją) — studio tworzące nowoczesne serwisy i platformy webowe, aplikacje mobilne oraz automatyzacje biznesowe oparte na AI.

\- \*\*Identyfikacja wizualna:\*\* zgodnie z `BRAND.md` — ciemny motyw, akcent mięta `#3BE8B0`, kroje Geist + Geist Mono. Liczby `\[XX]` w materiałach to dane przykładowe do podmiany.

\- \*\*Grupa docelowa:\*\* Właściciele firm MŚP, startupy, branża usługowa i e-commerce szukający konkretnego zwrotu z inwestycji (oszczędność czasu, wyższa konwersja, skalowalne systemy).

\- \*\*Główny cel strony:\*\* Pozyskanie kwalifikowanych zapytań ofertowych (leadów B2B) poprzez prezentację realnych kompetencji oraz interaktywny konfigurator wyceny.

\- \*\*Dane kontaktowe:\*\* e-mail `\[kontakt@twojadomena.pl]`, WhatsApp/telefon `\[+48 ...]`, docelowa domena `\[https://twojadomena.pl]`.



\## 2. Struktura strony i wymagane moduły



\### A. Nawigacja i sekcja Hero

\- Minimalistyczny pasek nawigacji: Logo, 4 linki (Usługi, Realizacje, Proces, Wycena), przełącznik języka (PL/EN) oraz przycisk CTA „Wyceń projekt”.

\- Hero: konkretny nagłówek wartości (strony, aplikacje, automatyzacje AI w jednym miejscu), podtytuł z naciskiem na mierzalne efekty, dwa przyciski („Uruchom kalkulator wyceny” + „Zobacz realizacje”) oraz pasek zaufania (kluczowe metryki lub technologie).



\### A2. Szybka diagnoza (`#diagnoza`)

\- 6–9 kart „sytuacji” w języku klienta (cytat bólu → „Co z tym robimy”), każda przypisana do kategorii \*\*Web / Mobile / AI\*\*. Treści własne, oznaczone jako \[DO UZUPEŁNIENIA] do czasu weryfikacji.

\- Karty to duże pola wyboru (`role="checkbox"`, obsługa Space/Enter, widoczny focus ring).

\- Po zaznaczeniu ≥1 karty: licznik i rekomendacja dominującego filaru (przy kilku kategoriach — „pakiet łączony”) w regionie `aria-live="polite"` oraz CTA „Przejdź do wyceny”, które przewija do `#wycena` i wstępnie zaznacza typ projektu oraz moduły w krokach 1–2 konfiguratora.

\- Bez zbierania danych osobowych na tym etapie — stan trzymany wyłącznie po stronie klienta.



\### B. Trzy filary oferty (`#uslugi`)

1\. \*\*Serwisy i platformy internetowe\*\* — strony sprzedażowe, portale z panelami klienta, dedykowane systemy zamówień (Next.js, Supabase, Vercel).

2\. \*\*Aplikacje mobilne i PWA\*\* — szybkie aplikacje na iOS/Android oraz aplikacje webowe działające jak natywne na telefonie.

3\. \*\*Automatyzacja i Agenci AI\*\* — automatyczna obsługa leadów, łączenie CRM/poczty/formularzy, dedykowani asystenci AI (Claude API, Make.com, n8n, własne integracje).

\- W filarze AI rozróżnij wprost: \*\*automatyzacja regułowa\*\* (bez AI), \*\*agent AI\*\* i \*\*integracje\*\* — każde z jednym zdaniem „kiedy ma sens / kiedy nie”.

\- Pod filarami mały blok \*\*Biznes + Technologia\*\*: dwie kolumny (kto odpowiada za opłacalność procesu, kto za kod i AI).



\### C. Interaktywne Case Studies (`#realizacje`)

\- Filtrowanie po kategorii: `Wszystkie`, `Platformy Web`, `Mobile`, `Automatyzacje AI`.

\- Na start 3 realistyczne karty w strukturze: \*\*Problem klienta → Zastosowana architektura i AI → Mierzalny wynik (ROI)\*\* (dane zastępcze oznaczone jako do podmiany na realne wdrożenia).

\- Kliknięcie karty otwiera podstronę lub modal ze szczegółami technicznymi i suwakiem porównawczym \*Przed / Po\* (np. czas procesu ręcznego vs zautomatyzowanego).

\- Suwak \*\*Przed / Po\*\* jako współdzielony komponent `BeforeAfterSlider` w 3 wariantach dopasowanych do filarów:

&#x20; - \*\*Web:\*\* czas ładowania / konwersja / liczba kroków zamówienia (przed vs po).

&#x20; - \*\*Mobile:\*\* czas obsługi zadania w terenie / liczba dokumentów papierowych (przed vs po).

&#x20; - \*\*AI:\*\* czas ręcznego procesu (np. obsługa leada) vs zautomatyzowanego + liczba ręcznych kroków.

\- Sterowanie przez `input\[type=range]` (klawiatura, dotyk), animacja wyłącznie przez `transform`. Wartości to dane zastępcze z widocznym badge'em „Dane przykładowe”.

\- Ten sam komponent może posłużyć w osobnej sekcji „Przed / Po” na stronie głównej (opcjonalnie, maks. 3 scenariusze w zakładkach).



\### D. Interaktywny Konfigurator / Kalkulator AI (`#wycena`) — Proof of Work

4-krokowy formularz z natychmiastowym szacunkiem:

1\. \*\*Typ projektu:\*\* Strona / Platforma Web / Aplikacja mobilna / Automatyzacja AI / Pakiet łączony.

2\. \*\*Kluczowe moduły:\*\* Panel klienta, płatności online, integracja CRM/API, agent AI / chatbot, wielojęzyczność, panel administracyjny.

3\. \*\*Harmonogram i priorytet:\*\* Ekspres (2–4 tyg.) / Standard (1–2 mies.) / Długofalowy rozwój.

4\. \*\*Wynik + Brief:\*\* Wyświetlenie orientacyjnego przedziału budżetu i czasu realizacji + formularz kontaktowy (Imię, Firma, E-mail/WhatsApp, krótki opis, checkbox RODO).

\- Wynik (krok 4) pokazuje obok budżetu i czasu realizacji \*\*orientacyjną oszczędność godzin miesięcznie\*\* (tylko dla typów z automatyzacją/AI), liczoną z danych z Szybkiej diagnozy i wybranych modułów, z dopiskiem „szacunek, nie oferta”.

\- Wysyłka przez Next.js API Route (`/api/brief`) w ustrukturyzowanym formacie JSON gotowym do podpięcia pod webhook Make.com/n8n (w trybie lokalnym bez zmiennej `LEAD\_WEBHOOK\_URL` zapisuje czytelny log w konsoli serwera i zwraca potwierdzenie sukcesu).



\### E. Proces współpracy, FAQ i Stopka

\- Nad krokami mikrosekcja „Co się stanie po wysłaniu briefu” (czas odpowiedzi \[DO UZUPEŁNIENIA], forma kontaktu, bez automatycznych ofert z szablonu).

\- 4 kroki współpracy: 1. Analiza i specyfikacja → 2. Prototyp UX/UI → 3. Kodowanie i automatyzacja AI → 4. Wdrożenie, testy i opieka.

\- Sekcja FAQ (5–6 pytań: koszty, własność kodu, czas wdrożenia, bezpieczeństwo danych w AI, utrzymanie po starcie).

\- Stopka z danymi firmy, linkami i bazową podstroną Polityki Prywatności (`/polityka-prywatnosci`).



\## 3. Wymagania SEO i wdrożeniowe

\- Poprawne tagi `title`, `description`, OpenGraph, `robots.txt` oraz `sitemap.xml` (Next.js Metadata API).

\- Dane strukturalne JSON-LD typu `Organization` / `ProfessionalService`.

\- Brak błędów konsoli i 100% poprawna nawigacja z klawiatury oraz na ekranie dotykowym.



