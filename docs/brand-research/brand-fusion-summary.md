# Fuzja wzorców — Co z Linear vs Co z agenciai.pl

> 2026-12-18 · Źródła: `brand-context-linear.app.md` (wzorzec wizualny i UI) oraz `brand-context-agenciai.pl.md` (wzorzec konwersji i UX).
> Wynik: `BRAND.md` (tokeny) i `brand-visual-hybrid.html` (podgląd). Nazwa naszej marki: **[DO UZUPEŁNIENIA]**.

## 1. Podział ról

| Obszar | Źródło | Co dokładnie bierzemy | Czego nie bierzemy |
|---|---|---|---|
| Kolory i kontrast | **Linear** | Prawie czarna baza z wąską drabiną teł (`#08090A` → `#191A1B`), 4 poziomy tekstu, hairline `rgba(255,255,255,.08)` zamiast cieni | Indygo `#5E6AD2` / `#7170FF` (sygnatura Linear) |
| Akcent | **Żadne z nich** | Własny akcent mięta/szmaragd `#3BE8B0` | Magenta `#F35FFF` agenciai.pl, bo to sygnatura bezpośredniego konkurenta |
| Semantyka Przed/Po | **agenciai.pl** (logika) | Para ból ↔ rozwiązanie z radialną poświatą w przeciwległych narożnikach | Ich odcienie `#FF5A5F` / `#3DDC84`. U nas PRZED = `#FF6B6B`, PO = akcent marki |
| Typografia | **Linear** (charakter) | Jeden geometryczny grotesk z ujemnym trackingiem, wagi 500/600, body 15–16px / 1.6, mono do danych | Inter / Berkeley Mono, Be Vietnam Pro. U nas Geist + Geist Mono (2 kroje) |
| Etykiety | **agenciai.pl** (forma) | Uppercase i tracking jako etykieta-odpowiedź | — (u nas w Geist Mono, tracking 0.08em, kolor muted lub akcent) |
| Nawigacja | **Linear** | Minimalizm: 4 linki 14px w kolorze muted, jedno CTA pill, blur 16px, hairline | Pływający pasek z gradientem magenty i kolorowym cieniem |
| Przyciski | **Linear** | Pill 9999px, cienie 1px inset/outer, krótkie przejścia 150ms | Gradientowe CTA i neonowy glow |
| Karty | **Linear** | Radius 16px, bg poziomu 1, hover = jaśniejsze tło | Gradient „glass” z magentą, cień `0 20px 44px -20px rgba(0,0,0,.8)` |
| Makiety produktowe | **Linear** | Rama 20px, chips 28px, inline code w mono, statusy w alfie 15–20%. Służą do makiet procesu, agenta AI, integracji i API/MCP | Zrzuty i układ aplikacji Linear |
| Rytm i siatka | **Linear** | 12 kolumn, sekcje 128 / 96 / 64px, gutter 24px | Ramka w białym body |
| Architektura sprzedaży | **agenciai.pl** | Hero z 2 CTA (rozmowa/wycena + kalkulator), Szybka diagnoza, typy rozwiązań, dualizm Biznes + Technologia, Przed/Po, proces po wysłaniu zgłoszenia, FAQ z obiekcjami | Teksty, liczby, logotypy, opinie, case studies, nazwy kroków 1:1 |
| Ton | **agenciai.pl** (forma „Ty”, szczerość) + **Linear** (zwięzłość) | Język bólu klienta → konkretna odpowiedź; nagłówek „teza. / rozwinięcie.”; liczby zamiast przymiotników | Wykrzykniki, „magia AI” |
| Wydajność | **Linear** | 0 wideo, 0 canvas/WebGL, `prefers-reduced-motion` | Animowany canvas w Hero (agenciai.pl), overflow na 375px, 3 rodziny fontów |

## 2. Ulepszenia względem wzorców (nasza wartość dodana)

1. **Szybka diagnoza z wynikiem.** U wzorca zaznaczenia nic nie dają. U nas licznik i rekomendacja filaru (Web / Mobile / AI) w `aria-live` oraz CTA „Przejdź do wyceny”, które przenosi zaznaczenia do konfiguratora.
2. **Prawdziwy suwak Przed/Po** (`input[type=range]`, klawiatura), animowany wyłącznie przez `transform`. U wzorca są tylko statyczne karty w zakładkach.
3. **Kalkulator w tym samym motywie i na tej samej stronie** (`#wycena`). Łączy wycenę projektu (SPEC) z szacunkiem oszczędności godzin. Bez subdomeny i bez zmiany motywu.
4. **Typy rozwiązań przełożone na nasze 3 filary.** Web (strona/platforma), Mobile (aplikacja/PWA), AI (automatyzacja regułowa / agent AI / integracja), z kolumną „kiedy ma sens / kiedy nie”.
5. **Hero Poster-First.** Statyczny diagram SVG „Web + Mobile + AI” poniżej 120 KB zamiast canvasu z kodem.

## 3. Decyzja o akcencie

- Sprawdzone kandydatury: indygo (Linear), magenta `#F35FFF` (agenciai.pl), błękit, szmaragd/mięta.
- **Wybór: mięta `#3BE8B0`** (hsl 161°, kontrast 12.5:1 na `#0A0B0D`, tekst `#04130D` na akcencie 12.1:1).
- Powody: (a) odróżnia nas od obu wzorców, bo indygo i magenta to ich sygnatury, a agenciai.pl działa w tej samej niszy i na tym samym rynku; (b) zieleń naturalnie oznacza wynik, oszczędność i „PO”, co spina akcent marki z logiką ROI; (c) bardzo wysoki kontrast w ciemnym motywie.
- Alternatywa, jeśli wolisz chłodniejszy ton: błękit `#6AA8FF` (8.1:1). Wtedy akcent i `--info` trzeba rozdzielić.

## 4. Przełożenie na moduły SPEC

| Moduł SPEC | Inspiracja układem (Linear) | Inspiracja logiką (agenciai.pl) |
|---|---|---|
| Nawigacja + Hero | Minimalny pasek, H1 + 2 CTA, makieta | 2 CTA (wycena + diagnoza), pasek zaufania pod CTA |
| **Szybka diagnoza** (nowy) | Karty 16px, hairline, chips | Karty bólu z checkboxem i odpowiedzią „co robimy” |
| 3 filary (`#uslugi`) | Filar = teza → makieta → szczegóły | Typy rozwiązań z „kiedy ma sens” |
| Dualizm Biznes + Technologia (nowy, mały) | Dwie kolumny z hairline | Wyróżnik „prowadzi biznes, buduje technologia” |
| Case Studies (`#realizacje`) | Metryki w skali 48–56px | Metryka w tytule case'a |
| **Przed / Po** (w modalu case study + osobna sekcja) | Rama makiety 20px | Para ból ↔ rozwiązanie |
| Konfigurator (`#wycena`) | Kafelki wyboru, pasek postępu | Kwalifikacja branży i procesu, szacunek oszczędności |
| Proces | Kroki 01–04 z linią | „Co się stanie po wysłaniu briefu” |
| FAQ | Accordion `<details>` | Pytania-obiekcje (5–6, nie 28) |

## 5. Uzupełnienia do `SPEC.md` (zaakceptowane i naniesione 2026-12-18)

Poniższe zmiany zostały wprowadzone do `SPEC.md` (sekcje A2, B, C, D, E).

**a) Nowy punkt w sekcji 2, między A i B:**

> ### A2. Szybka diagnoza (`#diagnoza`)
> - 6–9 kart „sytuacji” w języku klienta (cytat bólu → „Co z tym robimy”), każda z kategorią **Web / Mobile / AI**. Treści własne, oznaczone jako [DO UZUPEŁNIENIA] do czasu weryfikacji.
> - Karty to duże pola wyboru (`role="checkbox"`, obsługa Space/Enter, focus ring).
> - Po zaznaczeniu ≥1 karty: licznik i rekomendacja dominującego filaru w regionie `aria-live="polite"` oraz CTA „Przejdź do wyceny”, które przewija do `#wycena` i wstępnie zaznacza typ projektu i moduły w kroku 1–2 konfiguratora.
> - Bez zbierania danych osobowych na tym etapie. Stan trzymany wyłącznie po stronie klienta.

**b) Rozszerzenie sekcji C (Case Studies):**

> - Suwak **Przed / Po** jako współdzielony komponent `BeforeAfterSlider`, w 3 wariantach dopasowanych do filarów:
>   - **Web:** czas ładowania / konwersja / liczba kroków zamówienia (przed vs po).
>   - **Mobile:** czas obsługi zadania w terenie / liczba dokumentów papierowych (przed vs po).
>   - **AI:** czas ręcznego procesu (np. obsługa leada) vs czas zautomatyzowany + liczba ręcznych kroków.
> - Sterowanie przez `input[type=range]` (klawiatura, dotyk), animacja wyłącznie przez `transform`. Wartości to dane zastępcze z widocznym badge'em „Dane przykładowe”.
> - Ten sam komponent można wykorzystać w osobnej sekcji „Przed / Po” na stronie głównej (opcjonalnie, max 3 scenariusze w zakładkach).

**c) Rozszerzenie sekcji B (3 filary):**

> - W filarze AI rozróżnij wprost: **automatyzacja regułowa** (bez AI), **agent AI** i **integracje**, z jednym zdaniem „kiedy ma sens / kiedy nie”.
> - Pod filarami mały blok **Biznes + Technologia**: dwie kolumny (kto odpowiada za opłacalność procesu, kto za kod i AI).

**d) Rozszerzenie sekcji D (Konfigurator):**

> - Wynik (krok 4) pokazuje obok budżetu i czasu realizacji **orientacyjną oszczędność godzin miesięcznie** (tylko dla typów z automatyzacją/AI), liczoną z danych z diagnozy. Dopisek: „szacunek, nie oferta”.

**e) Rozszerzenie sekcji E (Proces):**

> - Nad 4 krokami: mikrosekcja „Co się stanie po wysłaniu briefu” (czas odpowiedzi [DO UZUPEŁNIENIA], forma kontaktu, bez automatycznych ofert).
