# Brand Context — linear.app (strona wzorcowa)

> Audyt wykonany 2026-12-18 przez Playwright MCP (Chromium). Wartości oznaczone jako **[pomiar]** pochodzą z `getComputedStyle()` lub reguł CSS odczytanych z `document.styleSheets`. Oceny oznaczone jako **[interpretacja]** są wnioskami opartymi na tych pomiarach.
> Cel dokumentu: referencja do adaptacji DNA wizualnego dla naszej agencji (nazwa: [DO UZUPEŁNIENIA]). W trybie fuzji Linear jest **głównym wzorcem wizualnym i UI** — zob. `brand-fusion-summary.md`. Żadne logo, nazwy, hasła, zdjęcia ani dokładne teksty Linear nie są przenoszone do naszego projektu.

---

## 1. Źródła analizy

| Źródło | URL | Viewport |
|---|---|---|
| Strona główna | https://linear.app/ | 1440×900, 375×812 |
| Cennik | https://linear.app/pricing | 1440×900 |
| Klienci (case studies) | https://linear.app/customers | 1440×900 |

- Zrzuty ekranu: `.playwright-mcp/linear-desktop.png`, `.playwright-mcp/linear-mobile.png`.
- Social media znalezione w stopce **[pomiar]**: `https://x.com/linear`, `https://github.com/linear`, `https://www.youtube.com/@linear`. Treści profili nie były analizowane (X wymaga logowania do pełnego podglądu) — spójność kanałów: `Nie udało się jednoznacznie ustalić`.
- Strona kontaktowa / formularz marketingowy: nie mierzono — style pól formularza pochodzą z makiety produktu osadzonej w Hero.
- JSON-LD na stronie głównej: brak (0 bloków `application/ld+json`) **[pomiar]**.

## 2. Podstawowe informacje o marce wzorcowej

- Nazwa: Linear. Kategoria: SaaS — system planowania i budowania oprogramowania dla zespołów produktowych i agentów AI.
- Meta description **[pomiar]**: „Linear is the product development system for teams and agents…”.
- Fonty ładowane **[pomiar]**: `Inter Variable` (100–900) oraz `Berkeley Mono` (100–900). Zdefiniowany, ale nieobecny w Hero: `Tiempos Headline` (`--font-serif-display`).
- Motyw: trzy zestawy tokenów — `[data-theme="dark"]`, `[data-theme="light"]`, `[data-theme="glass"]`. Strona główna renderuje ciemną „ramkę” (`#08090A`, radius 20px) osadzoną w białym `body` (`#FFFFFF`) z jasnym paskiem ogłoszeń na górze.

## 3. Oferta i struktura usług

Kolejność sekcji strony głównej **[pomiar — nagłówki H1/H2]**:
1. Hero: nagłówek + 2 CTA + pełnoekranowa makieta aplikacji (HTML, nie wideo).
2. „Build on a shared foundation” — 4 etapy: Intake → Plan → Build → Review.
3. „The best place to build with AI” — moduł agentów.
4. Cytat klienta (testimonial).
5. „Review more than just code” — moduł review.
6. „Self-driving product operations” — automatyzacje (badge „Coming soon”).
7. „A platform you can build on” — integracje.
8. Drugi testimonial.
9. Finalne CTA „Built for the future. Available today.” + Get started / Talk to sales.
10. Stopka: 5 kolumn (Core product, Features, Company, Resources, Connect).

Każdy filar produktu ma ten sam szablon: dwuliniowy H2 (teza + rozwinięcie), etykieta statusu (Beta / Coming soon), interaktywna makieta UI.

## 4. Grupa docelowa

**[interpretacja na podstawie treści]** Zespoły inżynieryjne i produktowe w firmach technologicznych, od startupów po enterprise (logotypy: OpenAI, Vercel, ElevenLabs, Salesforce, Figma, Coinbase, Ramp — **[pomiar, atrybuty alt]**). Decydenci: CTO, Head of Engineering, Product Leads.

## 5. Problemy i potrzeby klientów

**[interpretacja]** Rozproszony kontekst (feedback, plany, kod, review w osobnych narzędziach), wolne cykle wydawnicze, chaos przy wdrażaniu agentów AI, migracja z ciężkich narzędzi (case: „How teams at Oscar left one of the world's most complex Jira instances” **[pomiar]**).

## 6. Pozycjonowanie rynkowe

**[interpretacja]** Premium, „opinionated” narzędzie dla zespołów, które cenią szybkość i jakość. Pozycjonowanie oparte na rzemiośle (craft) i wydajności, a nie na liczbie funkcji. Silny zwrot w stronę AI/agentów przy zachowaniu tożsamości narzędzia „dla inżynierów”.

## 7. Social media i spójność kanałów

- Kanały w stopce **[pomiar]**: X (Twitter), GitHub, YouTube. Brak LinkedIn i Instagram w stopce.
- Ocena spójności wizualnej profili: `Nie udało się jednoznacznie ustalić` (profile nie były otwierane; X ogranicza dostęp bez logowania).

## 8. Branding wizualny

### 8.1 Kolory — motyw ciemny (tokeny `[data-theme="dark"]` + wartości obliczone) **[pomiar]**

| Rola | Token | HEX | RGB | HSL | Kontrast vs `#08090A` |
|---|---|---|---|---|---|
| Tło główne / ramka | `--color-bg-primary`, `--color-bg-level-0` | `#08090A` | rgb(8, 9, 10) | hsl(210, 11%, 4%) | — |
| Tło marketingowe | `--color-bg-marketing` | `#010102` | rgb(1, 1, 2) | hsl(240, 33%, 1%) | — |
| Panel / karta | `--color-bg-panel`, `--color-bg-level-1` | `#0F1011` | rgb(15, 16, 17) | hsl(210, 6%, 6%) | — |
| Poziom 2 | `--color-bg-level-2` | `#141516` | rgb(20, 21, 22) | hsl(210, 5%, 8%) | — |
| Poziom 3 | `--color-bg-level-3` | `#191A1B` | rgb(25, 26, 27) | hsl(210, 4%, 10%) | — |
| Tło secondary | `--color-bg-secondary` | `#1C1C1F` | rgb(28, 28, 31) | hsl(240, 5%, 12%) | — |
| Tło translucent | `--color-bg-translucent` | `#FFFFFF0D` | rgba(255, 255, 255, 0.05) | — | — |
| Tekst główny | `--color-text-primary` | `#F7F8F8` | rgb(247, 248, 248) | hsl(180, 7%, 97%) | 18.73:1 |
| Tekst drugorzędny | `--color-text-secondary` | `#D0D6E0` | rgb(208, 214, 224) | hsl(217, 21%, 85%) | 13.64:1 |
| Tekst trzeciorzędny (nav, linki stopki) | `--color-text-tertiary` | `#8A8F98` | rgb(138, 143, 152) | hsl(219, 6%, 57%) | 6.13:1 |
| Tekst czwartorzędny (daty, meta) | `--color-text-quaternary` | `#62666D` | rgb(98, 102, 109) | hsl(218, 5%, 41%) | 3.45:1 |
| Border primary | `--color-border-primary` | `#23252A` | rgb(35, 37, 42) | hsl(223, 9%, 15%) | — |
| Border secondary | `--color-border-secondary` | `#34343A` | rgb(52, 52, 58) | hsl(240, 5%, 22%) | — |
| Border translucent (najczęstszy, 19×) | `--color-border-translucent-strong` | `#FFFFFF14` | rgba(255, 255, 255, 0.08) | — | — |
| Brand / skip-link | `--color-brand-bg` | `#5E6AD2` | rgb(94, 106, 210) | hsl(234, 56%, 60%) | 4.24:1 |
| Akcent | `--color-accent` | `#7170FF` | rgb(113, 112, 255) | hsl(240, 100%, 72%) | 5.18:1 |
| Akcent hover / link | `--color-accent-hover`, `--color-link-primary` | `#828FFF` | rgb(130, 143, 255) | hsl(234, 100%, 75%) | 6.95:1 |
| Przycisk odwrócony | `--color-button-invert-bg` | `#E5E5E6` | rgb(229, 229, 230) | hsl(240, 2%, 90%) | 15.83:1 |
| Przycisk odwrócony hover | `--color-button-invert-bg-hover` | `#FFFFFF` | rgb(255, 255, 255) | hsl(0, 0%, 100%) | — |
| Header (blur 20px) | `--header-bg` | `#0B0B0BCC` | rgba(11, 11, 11, 0.8) | — | — |
| Statusy | `--color-red` / `--color-green` / `--color-blue` / `--color-yellow` / `--color-orange` / `--color-teal` | `#EB5757` / `#27A644` / `#4EA7FC` / `#F0BF00` / `#FC7840` / `#00B8CC` | — | — | 5.73 / 6.29 / 7.84 / 11.54 / 7.50 / 8.28 |

Gradienty **[pomiar]**: header `linear-gradient(rgba(11,11,11,.8) 0%, …/.76 100%)`; karta makiety `radial-gradient(300px at 0 0, rgba(255,255,255,.03), transparent)`. Brak dużych kolorowych gradientów i glow w Hero.

### 8.2 Typografia **[pomiar]**

Font: `"Inter Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, … sans-serif`; `font-feature-settings: "cv01", "ss03"`. Wagi niestandardowe: 400 / **510** (medium) / **590** (semibold) / 680 (bold).

| Element | Desktop 1440 | Mobile 375 |
|---|---|---|
| H2 finalne CTA (display) | 72px / 72px / 510 / −1.44px | 38px / 41.8px / −0.836px |
| H1 podstrony (Pricing, Customers) | 48px / 48px / 510 / −1.056px | nie mierzono |
| H1 Hero | 44px / 44px / 590 / −0.44px | 24px / 31.92px / −0.288px |
| H2 sekcji | 32px / 40px / 590 / −0.16px | 20px / 28px / −0.1px |
| H3 karta / plan | 24px / 32px / 590 / −0.288px | — |
| H4 | 19px / 24px / 590 | — |
| Etykieta etapu (H3 „Intake”) | 15px / 24px / 510 / −0.165px, `#D0D6E0` | — |
| Lead („Why teams switch…”) | 20px / 26.6px / 510 / −0.24px | — |
| Statystyka („2.0x”) | 48px / 48px / 510 / −1.056px | — |
| Body | 15px / 24px / 400 (`--text-regular`: 0.9375rem/1.6, −0.011em) | 15px / 24px |
| Nav link | 13px / 19.5px / 400, `#8A8F98` | — |
| Stopka nagłówek / link | 13px / 22px / 510 ; 13px / 20px / 400 / −0.13px | — |
| Meta / data | 12px / 20px, `#62666D` | — |

Text-transform: brak uppercase w nagłówkach i etykietach.

### 8.3 Przyciski i CTA **[pomiar]**

| Wariant | Tło | Tekst | Rozmiar | Radius | Cień |
|---|---|---|---|---|---|
| Primary (Get started) | `#E5E5E6` (hover `#FFF`) | `#08090A`, 15px/510 | h 40px, padding 0 16px | 9999px | wielowarstwowy, 0–8px, alfa 0–0.08 |
| Primary small (Sign up) | `#E5E5E6` | `#08090A`, 13px/510 | h 32px, padding 0 12px | 9999px | jw. |
| Secondary (Request a demo) | `rgba(255,255,255,.05)` | `#F7F8F8`, 15px/510 | h 40px, padding 0 16px | 9999px | `inset 0 0 0 1px rgba(255,255,255,.03), inset 0 1px 0 rgba(255,255,255,.04), 0 0 0 1px rgba(0,0,0,.6), 0 4px 4px rgba(0,0,0,.1)` |
| Ghost (nav link) | transparent | `#8A8F98`, 13px/400 | h 32px, padding 0 12px | 9999px | brak |
| Skip-link (brand) | `#5E6AD2` | `#FFF`, 14px/510 | h 32px | 0 | brak |

Przejścia **[pomiar]**: `background-color .15s`, `color .1s cubic-bezier(.25,.46,.45,.94)`, łączone `… .16s cubic-bezier(.25,.46,.45,.94)` (także `transform`, `opacity`, `filter`). Focus ring: `2px solid var(--color-indigo)`, offset 2px. W CSS: 69 reguł `@media (prefers-reduced-motion)`.

### 8.4 Nawigacja **[pomiar]**

- Wysokość 72px (`--header-height`), tło `#0B0B0BCC` z `backdrop-filter` blur 20px, dolna linia `#FFFFFF14`.
- Układ: logo po lewej; 6 linków tekstowych po prawej (13px, `#8A8F98`); separator; „Log in” (ghost) + „Sign up” (pill, jasny).
- Mobile 375: logo + Log in + Sign up + hamburger; linki ukryte w menu.

### 8.5 Layout i siatki **[pomiar]**

- `--homepage-max-width: calc(1344px + 46px*2)` = 1436px; outer padding 46px; `--grid-columns: 12`; `--page-max-width: 1024px`; `--prose-max-width: 624px`.
- Rytm sekcji: `padding: 128px 0` (desktop). Mobile: `--orbit-mobile-section-top: 96px`, `bottom: 48px`, gutter 24px.
- Duże panele makiet: 1320×720, radius 20px, border `1px solid rgba(255,255,255,.08)`, cień `0 12px 64px #08090A`.
- Skala promieni: 4 / 6 / 8 / 12 / 16 / 20 / 24 / 32 / 9999px.
- `--min-tap-size: 44px`.
- 375px: brak poziomego przewijania (`scrollWidth` 360 przy 15px scrollbara) **[pomiar]**.

### 8.6 Elementy dekoracyjne

- Brak wideo (`<video>`: 0) i brak `<canvas>`/WebGL (0) **[pomiar]**. Hero to makieta UI zbudowana w HTML/CSS + 34 obrazy.
- Dekoracja = mikro-detale: hairline borders, wewnętrzne cienie 1px, delikatny radial-gradient 3% bieli, karuzela logotypów klientów.

### 8.7 Makiety produktowe (dashboard / agent / kod) **[pomiar 2026-12-18, drugi przebieg]**

| Element makiety | Wartości |
|---|---|
| Rama makiety | 1320×720, radius 20px, bg `#08090A`/`#101112`, border `1px rgba(255,255,255,.08)`, cień `0 12px 64px #08090A` |
| Panel wewnętrzny | radius 12px, bg `#0F1011` + `radial-gradient(300px at 0 0, rgba(255,255,255,.03), transparent)` |
| Zakładka aktywna (chip „Overview”) | h 28px, padding 0 10px, radius 9999px, 12px/510, bg `lch(18.634 1.075 272)` ≈ `#2D2D2F`, tekst ≈ `#FFFFFF`, ring `0 0 0 1px` biel 22.9% |
| Zakładka nieaktywna | bg `lch(10.149 0.689 272)` ≈ `#1B1C1D`, tekst `lch(61.803 1.2 272)` ≈ `#959597`, ring 13.7% bieli + `0 .5px 1px 1px rgba(0,0,0,.3)` |
| Inline code (nazwa pliku) | Berkeley Mono 14px, kolor `#828FFF`, bg `rgba(255,255,255,.05)`, border `1px rgba(255,255,255,.08)`, radius 6px, padding `2px 3px 3px 4px` |
| Meta w makiecie (repo, separator) | Berkeley Mono 11–12px, `#8A8F98` / `#62666D` |
| Dymek czatu agenta | 15px/24px, `#D0D6E0`, bg `rgba(255,255,255,.05)`, radius 12px, padding `10px 12px`, max-width 380px |
| Statusy w makiecie | tła statusów jako kolor przy alfie 15–20% (np. `color(srgb .92 .34 .34 / .15)`, `color(srgb .15 .65 .27 / .2)`) |
| Karty sekcji „Integrations / platform” | `Nie udało się jednoznacznie ustalić` (selektor nie zwrócił kart ≥200×120 z radiusem) |

**[interpretacja]** Makiety budują wiarygodność „produktu w akcji”. Są zbudowane z tych samych tokenów co UI marketingowy (chips 28px, mono dla danych technicznych, statusy w 15–20% alfy), dzięki czemu strona i produkt wyglądają jak jeden system.

## 9. Styl komunikacji

**[pomiar — teksty]** Nagłówki dwuliniowe w schemacie „Teza. / Rozwinięcie.”: „Review more than just code. / Understand what's changed and why.” Krótkie zdania, tryb rozkazujący i bezosobowy, zero wykrzykników, zero emoji.
**[interpretacja]** Ton: pewny siebie, techniczny, minimalistyczny. Narracja skupiona na przepływie pracy (Intake → Plan → Build → Review), a nie na funkcjach.

## 10. Najważniejsze mechanizmy i komunikaty sprzedażowe

1. Hero = produkt w akcji (makieta UI zamiast ilustracji) — „pokaż, nie mów”.
2. Dwa CTA o różnej wadze: samoobsługowy start (jasny pill) + rozmowa sprzedażowa (ciemny pill).
3. Etykiety statusu (Beta / Coming soon / New) budujące poczucie tempa rozwoju.
4. Powtarzalny szablon filaru: teza → makieta → szczegóły.
5. Finalne CTA w skali display (72px) tuż przed stopką.
6. Case studies z twardymi liczbami („2.0x”, „3.3x”, „50%”, „75% of Ramp's merged PRs”).

## 11. Dowody zaufania

- Karuzela logotypów (7 marek, powielona 3× dla płynnej pętli) **[pomiar]** — pod Hero.
- 2 testimoniale pełnej szerokości z imieniem, stanowiskiem i firmą, przeplatane między filarami.
- Podstrona Customers: 3 metryki w skali 48px + karty case study 380×336 z CTA „Read story →” / „Watch video →”.

## 12. Praktyczne wytyczne copywriterskie (do adaptacji)

- Schemat nagłówka „Teza. / Rozwinięcie.” — po polsku, np. „Automatyzacja, która zwraca czas. / Agenci AI obsługują leady za Ciebie.”
- Krótkie, konkretne CTA (1–3 słowa).
- Każdy filar oferty kończ mierzalnym wynikiem (case study z liczbą).
- Etykiety statusu/kategorii jako mikro-kontekst nad nagłówkami.
- Brak przymiotników typu „najlepszy”, „rewolucyjny” — zamiast nich liczby.

## 13. Praktyczne wytyczne projektowe (co decyduje o jakości UI)

- Wąska drabina luminancji teł (`#08090A` → `#0F1011` → `#141516` → `#191A1B`) i podział warstw borderami 8% bieli zamiast cieni.
- Hierarchia tekstu na 4 poziomach jasności (18.7 / 13.6 / 6.1 / 3.5:1).
- Niestandardowe wagi zmiennego fontu (510/590) i ujemny letter-spacing rosnący z rozmiarem (−0.022em dla display).
- Pill buttons z warstwowymi cieniami 1px — wrażenie „fizyczności” bez ciężkich efektów.
- Spójne, krótkie przejścia 100–160 ms z jedną krzywą ease-out-quad.
- Hojny rytm sekcji (128px) przy gęstych, małych tekstach UI (13–15px).

## 14. Czego unikać

- **Nie kopiować:** logo, nazwy, haseł („Built for the future. Available today.”), makiet produktu Linear, zrzutów UI, logotypów klientów, fontu Berkeley Mono (licencja komercyjna).
- **Słabe punkty wzorca [interpretacja]:**
  - Tekst czwartorzędny `#62666D` (3.45:1) nie spełnia WCAG AA dla zwykłego tekstu.
  - H1 Hero na mobile tylko 24px — słaba hierarchia na telefonie.
  - Gęste makiety UI w Hero na 375px są nieczytelne (tekst ~11–13px, ucięte krawędzie).
  - Hero bez podtytułu z wartością — dla agencji B2B konieczny jest konkretny value proposition.
  - Ramka w białym `body` + jasny pasek ogłoszeń — dodatkowa złożoność bez wartości dla naszego celu.
  - Indygo/fiolet jako akcent SaaS — bardzo rozpowszechniony; użycie go zrobi z nas klona.

## 15. Skondensowany skrót DNA wzorca

Linear to ciemny, inżynierski minimalizm premium. Podstawą jest prawie czarna baza `#08090A` z bardzo wąską drabiną jasności teł (`#0F1011`, `#141516`, `#191A1B`). Warstwy rozdziela hairline border `rgba(255,255,255,.08)`, a nie cienie. Tekst ma cztery stopnie jasności: `#F7F8F8`, `#D0D6E0`, `#8A8F98` i `#62666D`. Kolor pojawia się oszczędnie: akcent indygo `#5E6AD2` / `#7170FF` występuje głównie w linkach, focus ringach i stanach, a główne CTA są jasnoszare (`#E5E5E6`, hover `#FFF`) z ciemnym tekstem. Typografia opiera się na jednym zmiennym kroju sans (Inter Variable) w niestandardowych wagach 510 i 590, z ujemnym trackingiem: −0.022em w display, −0.01em w body. Skala to 72 / 48 / 44 / 32 / 24 / 19 / 15 / 13 / 12 px. Body ma 15px przy line-height 1.6, a nawigacja i linki 13px w kolorze trzeciorzędnym. Wszystkie interaktywne elementy to pill (radius 9999px) o wysokości 32 lub 40px, z wielowarstwowymi cieniami 1px, które dają wrażenie fizycznego przycisku. Duże panele mają radius 20px, karty 12–16px. Layout to 12 kolumn, max-width 1436px, padding sekcji 128px na desktopie i 96/48px na mobile, gutter 24px. Struktura strony: Hero z dwoma CTA i działającą makietą produktu → logotypy klientów → filary oferty w powtarzalnym szablonie „Teza. / Rozwinięcie.” z badge'em statusu i makietą → przeplatane testimoniale → integracje → finalne CTA w skali 72px → 5-kolumnowa stopka. Ruch jest krótki i rzeczowy: przejścia 100–160 ms na krzywej cubic-bezier(.25,.46,.45,.94), pełne wsparcie `prefers-reduced-motion`, bez wideo i WebGL. Ton jest pewny siebie, techniczny i zwięzły: bez wykrzykników, a obietnice zastępują liczby (2.0x, 50%, 75%).
