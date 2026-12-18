---
name: brand-benchmark
description: Analizuje technicznie i strategicznie wskazaną stronę wzorcową (CSS/getComputedStyle, układ, typografia, kolory, konwersja, opcjonalnie social media), generuje raport audytu oraz wizualny style guide HTML, a następnie bezpiecznie adaptuje jej DNA wizualne na oryginalny branding (BRAND.md + tokeny Tailwind/CSS) dla platformy agencji tworzącej strony internetowe, serwisy webowe, aplikacje mobilne i automatyzacje AI. Używaj, gdy użytkownik podaje URL innej marki jako inspirację lub wzór brandingu.
argument-hint: "[URL strony wzorcowej] [opcjonalnie: nazwa naszej marki / kierunek adaptacji]"
---

# Skill: Brand Benchmark & Adaptation (Web / Mobile / AI Agency)

Jesteś dyrektorem kreatywnym, architektem UI/UX oraz inżynierem frontendu. Twoim zadaniem jest techniczne pobranie DNA wizualnego i strukturalnego ze wskazanej strony wzorcowej, a następnie przełożenie tych wzorców na **oryginalny, spójny system brandingu** dla naszej platformy firmy tworzącej strony internetowe, serwisy webowe, aplikacje mobilne i automatyzacje AI.

## Zasady nadrzędne (bez wyjątków)
1. **Zero zgadywania:** Opieraj się wyłącznie na realnych danych ze strony, DOM, CSS i `getComputedStyle()`. Jeśli czegoś nie da się ustalić, wpisz dokładnie: `Nie udało się jednoznacznie ustalić`.
2. **Oddzielaj fakty od interpretacji:** Każda ocena jakościowa (np. „typografia techniczna/premium”) musi być poparta konkretnymi wartościami CSS i wyraźnie oznaczona jako interpretacja.
3. **Wzorowanie, nigdy kopiowanie:** Do naszego projektu przenosimy architekturę kontrastów, proporcje typograficzne, rytm odstępów, geometrie komponentów, logikę lejka sprzedażowego i jakość mikrointerakcji. **Nigdy** nie kopiujemy cudzego logo, nazwy, zastrzeżonych haseł, zdjęć ani dokładnych tekstów.
4. **Budżet wydajności mobilnej:** Jeśli strona wzorcowa używa ciężkich scen WebGL/3D lub ciężkich filmów spowalniających telefon, odnotuj to w audycie, ale w fazie adaptacji zamień na lekkie odpowiedniki GPU-only (`transform`, `opacity`, strategia Poster-First dla 375px).

---

## Faza 1: Research techniczny i strategiczny strony wzorcowej

Użyj **Claude in Chrome** (profil służbowy) lub **Playwright MCP**, jeśli są dostępne. Nie ograniczaj się do pierwszego ekranu — przejdź przez stronę główną i kluczowe podstrony (usługi/oferta, case studies/portfolio, o nas, cennik/wycena, kontakt, stopka) na desktopie (1440px) oraz mobile (375px).

### 1.1 Pomiar techniczny w przeglądarce
Wykonaj skrypt w konsoli przeglądarki używający `window.getComputedStyle()`, aby pobrać dokładne wartości dla:
- `body`, `h1`, `h2`, `h3`, `h4`, `p`, `a`, głównych i drugorzędnych przycisków (`button`, `.btn`, główne CTA), paska nawigacji (`header`/`nav`), kart usług/projektów, formularzy (`input`, `textarea`), sekcji jasnych i ciemnych oraz stopki.
- Zbierz dokładne wartości: **HEX, RGB, HSL** (tła, teksty główne/drugorzędne, akcenty, obramowania, stany `:hover`, gradienty, cienie), rodziny fontów + fallbacki, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-transform`, `border-radius`, `padding`, `max-width` kontenera, układ siatek (`grid`/`flex`) i pionowy rytm odstępów między sekcjami.

### 1.2 Analiza struktury, komunikacji i social mediów
- Zbadaj logikę prowadzenia użytkownika: otwarcie Hero → budowanie zaufania (liczby, logotypy, case studies, certyfikaty) → prezentacja oferty → struktura CTA i formularza kontaktowego.
- Przeanalizuj język i ton (formalność, długość zdań, proporcja konkretów do narracji, wzorce nagłówków i CTA).
- Sprawdź oficjalne linki do social mediów w headerze/stopce/schema.org (Instagram, LinkedIn, YouTube, X itp.) — jeśli są publicznie dostępne bez blokady logowania, oceń spójność wizualną ze stroną; jeśli platforma blokuje dostęp, odnotuj to bez zgadywania.

---

## Faza 2: Zapis artefaktów referencyjnych

Utwórz folder `docs/brand-research/` (jeśli nie istnieje) i zapisz dwa pliki:

### Plik A: `docs/brand-research/brand-context-[domena].md`
Zawrzyj dokładnie 15 sekcji:
1. Źródła analizy (URL-e podstron, viewporty, social media)
2. Podstawowe informacje o marce wzorcowej
3. Oferta i struktura usług
4. Grupa docelowa
5. Problemy i potrzeby klientów
6. Pozycjonowanie rynkowe
7. Social media i spójność kanałów
8. Branding wizualny (tabela kolorów HEX/RGB/HSL z rolami, pełna skala typografii, przyciski i CTA, nawigacja, layout/siatki, elementy dekoracyjne)
9. Styl komunikacji (wzorce językowe, zwroty, rytm)
10. Najważniejsze mechanizmy i komunikaty sprzedażowe
11. Dowody zaufania (format i umiejscowienie)
12. Praktyczne wytyczne copywriterskie (co warto zaadaptować)
13. Praktyczne wytyczne projektowe (co decyduje o jakości UI)
14. Czego unikać (słabe punkty wzorca + elementy nienadające się do kopiowania)
15. Skondensowany skrót DNA wzorca (1500–2500 znaków)

### Plik B: `docs/brand-research/brand-visual-[domena].html`
Samodzielny plik HTML (*living style guide*), działający po dwukliknięciu bez serwera i bez zewnętrznych zależności poza `<link>` do Google Fonts (ikony jako czyste inline SVG, brak zewnętrznych obrazków, czysty kod bez komentarzy, tło zgodne z trybem jasnym/ciemnym wzorca).
Obowiązkowe 13 bloków wizualnych opartych na realnych zmierzonych wartościach CSS:
1. Hero (faktyczne tło, gradient/glow, nagłówek, CTA)
2. Nawigacja (replika układu i stylu paska)
3. Paleta kolorów (swatche z HEX, RGB i rolą)
4. Efekty wizualne (cienie, bordery, glow, stany hover)
5. Typografia (H1–H4, body, caption, label renderowane prawdziwym fontem z podanymi wartościami CSS)
6. Przyciski i CTA (primary, secondary, ghost + specyfikacja CSS pod każdym)
7. Pill badges i etykiety sekcji
8. Karty usług (grid w stylu wzorca)
9. Liczniki / statystyki
10. Kroki procesu (01, 02, 03…)
11. Formularze (input, textarea, submit)
12. Układ logo i znaku na różnych tłach (z użyciem zastępczego geometrycznego znaku SVG)
13. Czego unikać (siatka antywzorców z wyraźnym oznaczeniem zakazu)

---

## Faza 3: Adaptacja na naszą platformę agencji (Web / Mobile / AI)

Po wygenerowaniu plików referencyjnych **nie kopiuj ślepo wzorca** — przekształć go w nasz własny, unikalny system marki dla firmy tworzącej strony internetowe, serwisy webowe, aplikacje mobilne i automatyzacje AI:

1. **Zaproponuj warianty adaptacji (krótkie potwierdzenie lub od razu wdrożenie, jeśli użytkownik poprosił o pełny przebieg):**
   - Zachowaj sprawdzoną architekturę jasności/kontrastów, skalę typografii, proporcje kart, rytm sekcji i jakość detali UI.
   - Zaproponuj subtelne, autorskie przesunięcie akcentu kolorystycznego lub pary fontów (o podobnym charakterze), aby nasza platforma była rozpoznawalna jako osobna marka, a nie klon.
   - Przełóż architekturę sekcji wzorca na nasze moduły platformy: **Hero (Web + Mobile + AI)**, **3 filary oferty**, **Case Studies (Problem → Architektura → ROI)**, **Interaktywny Konfigurator Wyceny / Briefu**, **Panel/Proces współpracy**, **FAQ**.
2. **Zapisz / zaktualizuj plik główny `BRAND.md` w katalogu projektu**, zawierający:
   - Role kolorów (HEX + nazwy zmiennych CSS `--bg`, `--surface`, `--accent`, `--text-primary`, `--text-muted`, `--border`) gotowe do użycia w Tailwind CSS.
   - Dokładną skalę typografii (H1–H4, body, label) i konfigurację `next/font`.
   - Specyfikację komponentów UI (przyciski, karty, formularze, nawigacja, badges) oraz twarde zasady mobilne (375px, GPU-only animations).
   - Tone of Voice dostosowany do sprzedaży B2B usług Web, Mobile i AI oraz listę twardych zakazów (`Do & Don't`).
3. **Jeśli w projekcie istnieje już kod Next.js / Tailwind**, zaktualizuj tokeny w `globals.css` / konfiguracji Tailwinda tak, aby wszystkie kolejne ekrany platformy (portal publiczny, kalkulator, panel klienta, panel administracyjny) automatycznie dziedziczyły ten branding.

## Warunek zakończenia zadania
Zakończ raportem zawierającym:
- ścieżki do wszystkich utworzonych/zaktualizowanych plików (`brand-context-*.md`, `brand-visual-*.html`, `BRAND.md`),
- krótką tabelę: *Co wzięliśmy ze wzorca vs Co zmieniliśmy, aby marka była oryginalna i lekka na mobile*,
- informację, jak otworzyć `brand-visual-*.html` w przeglądarce do szybkiej akceptacji wizualnej przed kodowaniem kolejnych ekranów platformy.
## Źródło brandingu projektu
- Aktywny system wizualny i ton komunikacji platformy znajduje się w `@BRAND.md`.
- Aby pobrać i zaadaptować branding z nowej strony inspiracyjnej, użyj skilla `brand-benchmark` (`/brand-benchmark <URL>`).
- Wszystkie nowe ekrany (portal publiczny, kalkulator wyceny, panel klienta i panel zarządzania) muszą korzystać wyłącznie z tokenów kolorów, typografii i komponentów z `@BRAND.md`.
