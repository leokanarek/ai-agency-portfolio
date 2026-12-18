# Brand Context — agenciai.pl (strona wzorcowa)

> Audyt z 2026-12-18 wykonany przez Playwright MCP (Chromium). Wartości oznaczone **[pomiar]** pochodzą z `getComputedStyle()` lub z reguł CSS. Oceny oznaczone **[interpretacja]** to wnioski z tych pomiarów.
> **Rola w fuzji:** wzorzec **konwersji, komunikacji i UX**. Paleta została sprawdzona jako możliwe źródło akcentu.
> **Uwaga prawna:** agenciai.pl to działająca polska firma z tej samej branży co my. Jej nazwy, logo, tekstów, logotypów klientów, liczb, opinii ani zdjęć zespołu **nie przenosimy**. Krótkie cytaty nagłówków poniżej służą wyłącznie do analizy struktury.

---

## 1. Źródła analizy

| Źródło | URL | Viewport |
|---|---|---|
| Strona główna | https://agenciai.pl/ | 1440×900, 375×812 |
| Kalkulator ROI (osobna aplikacja) | https://kalkulator.agenciai.pl/ | 1440×900 |

- `https://www.agenciai.pl` → `net::ERR_CONNECTION_TIMED_OUT`. Wersja bez `www` działa poprawnie **[pomiar]**.
- Podstrony z nawigacji (nieanalizowane): `/oferta/strony-internetowe/`, `/automatyzacja-e-commerce/`, `/nasze-wdrozenia/`, `/o-nas/`, `/kontakt/`, `/bezplatna-konsultacja/`, `/blog/`.
- Zrzuty: `.playwright-mcp/agenciai-diagnoza.png`, `agenciai-diagnoza2.png`, `agenciai-calc.png`, `agenciai-mobile.png`, `agenciai-kalkulator.png`.
- Social media w stopce i Hero **[pomiar]**: Instagram, TikTok, Facebook, YouTube oraz LinkedIn i Instagram założyciela. Profili nie otwierano.
- Technologia **[pomiar]**: WordPress 7.2 (`meta generator`), Elementor oraz OptimizePress (`--op3-*`), CookieYes. JSON-LD: `Place`/`LocalBusiness` z adresem i `FAQPage`.

## 2. Podstawowe informacje o marce wzorcowej

- Kategoria: polska agencja wdrażająca automatyzacje procesów, agentów AI, dedykowane aplikacje i integracje. Prowadzi też szkolenia AI, strony internetowe i „sklep agentów” (linki w nawigacji).
- `<title>` **[pomiar]**: „Automatyzacja procesów biznesowych z AI dla firm | Agenci AI”. `lang="pl-PL"`.
- Fonty **[pomiar]**: `Be Vietnam Pro` (300/400/500/600/700) na nagłówkach i w nawigacji, systemowy stack (`-apple-system…`) w części tekstów i przycisków, `Trustindex Poppins` w widżecie opinii. W praktyce strona ładuje **3 rodziny**.

## 3. Oferta i struktura usług

Kolejność sekcji strony głównej (H2/H3 i pozycja Y na desktopie) **[pomiar]**:

| Y (px) | Sekcja | Mechanizm |
|---|---|---|
| 196 | Hero: H1 + podtytuł w akcencie + lead + 2 CTA | konsultacja (primary) + **kalkulator oszczędności** (secondary) |
| ~260 (pasek) | Oceny Google, Trustpilot, liczba obserwujących, ikony social | dowód społeczny nad zgięciem |
| 738 | Karuzela logotypów klientów | zaufanie |
| 1173 | **Szybka diagnoza**: 12 kart „cytat bólu → CO Z TYM ROBIMY” z checkboxem | samodiagnoza |
| 3397–4207 | „Czego potrzebuje Twoja firma?”: **Klasyczna automatyzacja / Automatyzacja z AI / Dedykowane aplikacje / Integracje** | edukacja i segmentacja |
| 4966 | „Dlaczego my?”: dualizm **Biznes ↔ Technologia** | wyróżnik |
| 5712–7201 | Profil klienta + 8 branż (karuzela) | dopasowanie |
| 7471–8448 | „Sytuacje”: 9 zakładek, każda z kartą **PRZED** (czerwoną) i **PO** (zieloną) + FAQ do sytuacji | Przed/Po |
| 8935 | „Co się stanie, gdy wyślesz zgłoszenie?”: KROK 01–0n | redukcja ryzyka |
| 11255 | „Jak możemy Ci pomóc?” | oferta |
| 12247 | 5 case studies z metryką w nagłówku + cytat klienta | dowód |
| 15973 | Opinie | dowód |
| 16290 | Zespół (5 osób) | twarze |
| 17593–20538 | FAQ: 28 pytań (koszty, własność, n8n/low-code, ERP/CRM, „czy AI jest potrzebne”) | obiekcje i SEO |
| 20877 | Blog | treści |

Wysokość strony **[pomiar]**: 22 496px na desktopie i 35 724px na mobile.

## 4. Grupa docelowa

**[interpretacja na podstawie treści]** Polskie MŚP: e-commerce, produkcja, TSL, nieruchomości, budownictwo, handel i dystrybucja, usługi B2B oraz usługi dla klientów indywidualnych. Decydent to właściciel lub dyrektor operacyjny, który nie jest technikiem.

## 5. Problemy i potrzeby klientów

**[pomiar: wybrane tematy kart diagnozy i zakładek „Sytuacje”]** Ręczne przepisywanie danych z maili do systemu i Excela, faktury i pilnowanie płatności, „firma w jednym Excelu”, rozproszone informacje, programy, które ze sobą nie współpracują, gotowe systemy niepasujące do firmy, czekanie na raporty, wiedza skupiona u kilku osób, nieuporządkowane używanie AI przez pracowników.

## 6. Pozycjonowanie rynkowe

**[interpretacja]** Pragmatyczny partner „między software house'em a konsultantem”. Strona komunikuje wprost, że łączy osobę rozumiejącą procesy i opłacalność z zespołem programistów. W FAQ firma przyznaje, że nie jest najtańsza, i podkreśla, że nie każdy proces potrzebuje AI. Buduje to wiarygodność przez szczerość.

## 7. Social media i spójność kanałów

- Kanały **[pomiar]**: Instagram, TikTok, Facebook, YouTube (firma) oraz LinkedIn i Instagram (założyciel). W pasku zaufania: liczba obserwujących i ikony 4 kanałów.
- Spójności wizualnej profili `Nie udało się jednoznacznie ustalić` (profili nie otwierano).

## 8. Branding wizualny

### 8.1 Kolory **[pomiar]**

| Rola | Źródło | HEX | RGB | HSL | Kontrast vs `#000` |
|---|---|---|---|---|---|
| Tło strony | `body` | `#000000` | rgb(0, 0, 0) | hsl(0, 0%, 0%) | — |
| Tło Hero / sekcji | sekcja | `#09030C` | rgb(9, 3, 12) | hsl(280, 60%, 3%) | — |
| Tło kart (gradient) | `linear-gradient(160deg, #1B141E, #110D14, #190E1C)` | `#140F17` | rgb(20, 15, 23) | hsl(278, 21%, 7%) | — |
| Tekst główny | nagłówki | `#FFFFFF` | rgb(255, 255, 255) | hsl(0, 0%, 100%) | 21:1 |
| Tekst lead/body | `.elementor-widget-text-editor` | `#C9C2CF` | rgb(201, 194, 207) | hsl(272, 12%, 79%) | 12.10:1 |
| Tekst drugorzędny | body | `#A1A1A1` | rgb(161, 161, 161) | hsl(0, 0%, 63%) | 8.13:1 |
| **Akcent (primary-400)** | `--primary-400`, etykiety, podtytuł H1 | **`#F35FFF`** | rgb(243, 95, 255) | hsl(296, 100%, 69%) | 7.89:1 |
| Akcent (primary-500) | checkbox zaznaczony | `#E724FF` | rgb(231, 36, 255) | hsl(293, 100%, 57%) | 6.09:1 |
| Akcent (primary-600) | inset glow | `#CF03F6` | rgb(207, 3, 246) | hsl(290, 98%, 49%) | 5.00:1 |
| Akcent ciemny (primary-800) | gradient CTA, cień CTA, motyw kalkulatora | `#8B019F` | rgb(139, 1, 159) | hsl(292, 99%, 31%) | 2.60:1 |
| Akcent pomocniczy | linki | `#E270F5` | rgb(226, 112, 245) | hsl(291, 87%, 70%) | 7.87:1 |
| Kolor logo | `.aai-logo` | `#CC3366` | rgb(204, 51, 102) | hsl(340, 60%, 50%) | 4.23:1 |
| **Ból / PRZED** | tło `rgba(255,90,95,.14)`, tekst | `#FF5A5F` | rgb(255, 90, 95) | hsl(358, 100%, 68%) | 6.88:1 |
| **Rozwiązanie / PO** | tło `rgba(61,220,132,.14)`, tekst | `#3DDC84` | rgb(61, 220, 132) | hsl(147, 69%, 55%) | 11.77:1 |
| Border | najczęstsze | `rgba(255,255,255,.09)` / `.08` / `#2A2A2E` | — | — | — |

Pełna skala akcentu w CSS **[pomiar]**: `--primary-50 #FDF2FF` … `--primary-950 #52005D`, neutralne `--neutral-50 #FAFAFA` … `--neutral-950 #0A0A0A`.

Gradienty i glow (najczęstsze) **[pomiar]**:
- Karta „glass”: `linear-gradient(160deg, rgba(255,255,255,.075) 0%, rgba(255,255,255,.024) 45%, rgba(243,95,255,.055) 100%)`, 39 wystąpień.
- Poświata: `radial-gradient(90% 70% at 50% 115%, rgba(243,95,255,.45), transparent 70%)`, 30 wystąpień.
- Karta PRZED: `radial-gradient(70% 90% at 0 0, rgba(255,90,95,.17), transparent 70%)`. Karta PO: `radial-gradient(70% 90% at 100% 100%, rgba(61,220,132,.14), transparent 70%)`.
- Cienie kolorowe: `0 10px 30px rgba(139,1,159,.4)` (CTA), `0 0 34px -6px rgba(243,95,255,.28)` (zaznaczona karta diagnozy).

### 8.2 Typografia **[pomiar]**

| Element | Desktop 1440 | Mobile 375 |
|---|---|---|
| H1 | Be Vietnam Pro 57.6px / 60.48px / 600 / −1.728px (−0.03em) | 34px / 35.7px / −1.02px |
| H2 | 39px / 39px / 400 / normal | 29px / 29px |
| H3 (sekcja) | 28–30px / 400–500 | — |
| H3 (karta typu rozwiązania) | 21px / 27.3px / 500 | — |
| H4 | 20px / 25px / 500 | — |
| Cytat w karcie diagnozy | 19px / 26.6px / 500, `#FFFFFF` | — |
| Etykieta „CO Z TYM ROBIMY” | 12px / 18.6px / 500, uppercase, tracking 1.44px (0.12em), `#F35FFF` | — |
| Lead | 18px / 28.8px, `#C9C2CF` | — |
| Body | 16px / 25.6px, `#A1A1A1` | — |
| Liczby (sekcja #liczby) | 48px / 400, `#FFFFFF` | — |
| Zmienne płynne | `--normal-text: clamp(.9375rem, …, 1rem)`, `--small-text: clamp(.75rem, …, .875rem)` | — |

### 8.3 Przyciski i CTA **[pomiar]**

| Wariant | Styl |
|---|---|
| Primary („Umów bezpłatną rozmowę”) | bg `linear-gradient(rgba(214,92,240,.44), rgba(139,1,159,.34))`, tekst `#FFF` 15–17px/400, radius 12px, padding `16px 32px` (duży) lub `0 28px` (mini), cień `0 10px 30px rgba(139,1,159,.4)`. Mobile: h 48px, szerokość 320px (pełna) |
| Secondary („Oblicz ile zaoszczędzisz”) | bg `linear-gradient(rgba(243,95,255,.22), rgba(139,1,159,.13))`, 15px/500, radius 12px, cień `0 8px 24px rgba(0,0,0,.35), 0 0 22px rgba(243,95,255,.12)` |
| Nav CTA | jak primary, 14px, radius 10px, padding `0 14px` |
| Pill etykiety sekcji („Szybka diagnoza”) | h 36px, padding `7px 18px`, radius 50px, gradient bieli 13%→4% + 7% magenty, cień `0 8px 24px rgba(0,0,0,.35)` |

### 8.4 Nawigacja **[pomiar]**

Pływający pasek (`header.aai-bar`) z radiusem 13px, tłem `rgba(14,8,18,.62)`, gradientem bieli z magentą i cieniem `0 10px 30px rgba(0,0,0,.35)`. Linki 15px, `rgba(255,255,255,.85)`, padding `10px 12px`, radius 8px. Rozwijane „Oferta” z kafelkami (radius 12px). Na mobile: logo, CTA i hamburger, a po scrollu pasek przechodzi w stan `.is-compact`.

### 8.5 Layout i siatki **[pomiar]**

- Kontener `max-width: min(100%, 1440px)` (28×), wewnętrzne 1200 / 1250 / 1280px. Content WP 800px.
- Karty diagnozy: 435×378px, siatka 3 kolumny, radius 20px, padding 30px. Na mobile: 320px, 1 kolumna, padding 30px.
- Promienie (częstość): 50% (149, avatary i ikony), 16px (56), 20px (54), 12px (34), 6px (29).

### 8.6 Elementy dekoracyjne i wydajność **[pomiar]**

- **`<canvas>` w Hero**: 1425×788 na desktopie i 360×837 na mobile, animowane tło z przewijającym się kodem. Na 375px nadal działa (`display: block`).
- Obrazy: 154 na desktopie (141 z `loading="lazy"` na mobile). Tło Hero `hero-poswiata-lekka.webp`. `<video>`: 0.
- **375px: poziomy overflow**, `scrollWidth` 361 przy `clientWidth` 360. Na zrzucie widać poziomy pasek przewijania.
- Kalkulator `kalkulator.agenciai.pl` to osobna aplikacja z jasnym tłem `#FAFAFA`, Be Vietnam Pro i przełącznikiem motywu jasny/ciemny/systemowy (aktywny `#8B019F`). Ma **6 kroków**: Branża → Proces → Skala → Cel → Wynik → Kontakt, z kafelkami branż (radius 21.6px, border `#E7E7E7`, bg biel 60%) i paskiem „Krok 1 z 6”. Kroków 2–6 nie przechodzono, więc ich UI to `Nie udało się jednoznacznie ustalić`.

## 9. Styl komunikacji

**[pomiar — wzorce]** Forma „Ty / Twoja firma”, pytania w nagłówkach („Czego potrzebuje Twoja firma?”, „Co się stanie, gdy wyślesz zgłoszenie?”), język klienta w cudzysłowie (cytaty bólu w pierwszej osobie liczby mnogiej), etykieta-odpowiedź „CO Z TYM ROBIMY”. Proces opisany konkretnie (czas, kto dzwoni, co się dzieje).
**[interpretacja]** Ton jest doradczy, szczery i nietechniczny. Strona tłumaczy różnicę między automatyzacją a AI zamiast sprzedawać „magię AI”.

## 10. Najważniejsze mechanizmy i komunikaty sprzedażowe

1. **Szybka diagnoza**: klient zaznacza karty z bólami, które rozpoznaje (`role="checkbox"`, `tabIndex 0`). Zaznaczona karta dostaje poświatę magenty, a checkbox `#E724FF` z glow. Zaznaczenia nie generują podsumowania ani CTA **[pomiar: brak elementu wyniku/`aria-live`]**.
2. **Rozróżnienie 4 typów rozwiązań**: klasyczna automatyzacja (reguły „jeśli A, to B”), automatyzacja z AI, dedykowane aplikacje, integracje.
3. **Dualizm Biznes + Technologia**: dwie kolumny („procesy i opłacalność, osoba prowadząca” ↔ „kod, AI i integracje, zespół programistów”) spięte hasłem łączącym.
4. **Przed / Po**: 9 sytuacji jako zakładki, każda z kartą PRZED (czerwony radial) i PO (zielony radial) w formie listy z ikonami.
5. **Kalkulator oszczędności (ROI)**: secondary CTA w Hero, 6-krokowy kwalifikator z kontaktem na końcu.
6. **Proces po wysłaniu formularza**: KROK 01–0n, który odbiera niepewność.
7. **FAQ z obiekcjami** (cena, „czy potrzebne AI”, własność, low-code), też jako JSON-LD `FAQPage`.

## 11. Dowody zaufania

Pasek ocen pod CTA w Hero (Google, Trustpilot, obserwujący), karuzela logotypów, 5 case studies z metryką w nagłówku i cytatem, opinie, sekcja zespołu z twarzami oraz adres w JSON-LD.

## 12. Praktyczne wytyczne copywriterskie (do adaptacji, nie do kopiowania)

- Pisz językiem bólu klienta: cytat w 1. osobie i zaraz pod nim konkretna odpowiedź (wzorzec „problem → co robimy”).
- Nazywaj rodzaj rozwiązania wprost (automatyzacja regułowa vs AI vs aplikacja vs integracja). To buduje zaufanie u nietechnicznego decydenta.
- Opisz, co dzieje się po wysłaniu formularza, krok po kroku.
- Przyznawaj się do ograniczeń („nie każdy proces potrzebuje AI”).

## 13. Praktyczne wytyczne projektowe

- Karty wyboru jako duże obszary klikalne z `role="checkbox"` i obsługą klawiatury.
- Semantyczna para kolorów ból ↔ rozwiązanie (czerwony / zielony radial w przeciwległych narożnikach).
- Etykieta-odpowiedź w uppercase z trackingiem 0.12em w kolorze akcentu.
- CTA na pełną szerokość na mobile (h 48px).

## 14. Czego unikać

- **Nie kopiować:** nazwy, logo, tekstów kart diagnozy, sytuacji Przed/Po, FAQ, logotypów klientów, liczb (oceny, liczba firm, obserwujący), nazwisk ani zdjęć zespołu, case studies, nazw ani struktury kroków kalkulatora 1:1.
- **Nie przejmować akcentu magenta `#F35FFF` / `#8B019F`:** to sygnatura bezpośredniego konkurenta z tej samej branży i rynku.
- **Słabe punkty wzorca [pomiar + interpretacja]:**
  - Animowany `<canvas>` z kodem w Hero także na 375px, wbrew naszemu budżetowi wydajności.
  - Poziomy overflow na mobile (361 > 360).
  - 3 rodziny fontów oraz niespójność: część przycisków ma font systemowy, nagłówki Be Vietnam Pro.
  - Ciężkie, kolorowe cienie i glow (`0 24px 70px -28px rgba(243,95,255,.7)`) oraz gradienty na wielu warstwach.
  - Strona ma 35 724px wysokości na mobile i 28 pytań FAQ, co jest za długie dla skanującego użytkownika.
  - Diagnoza nie kończy się wynikiem. Zaznaczenia nic nie dają, więc to stracona szansa konwersji.
  - Kalkulator na osobnej subdomenie i w jasnym motywie, co oznacza zerwanie ciągłości wizualnej.
  - H2 z `line-height: 1` (39/39px) przy dwuwierszowych nagłówkach jest ciasny dla polskich znaków diakrytycznych.

## 15. Skondensowany skrót DNA wzorca

agenciai.pl to ciemna strona sprzedażowa z neonowym akcentem magenty. Tło jest czyste czarne `#000000` lub fioletowo-czarne `#09030C`. Akcent tworzy skala `#F35FFF` (400), `#E724FF` (500) i `#8B019F` (800), uzupełniona gradientami szkła (biel 7.5% → 2.4% → magenta 5.5%) i radialnymi poświatami magenty. Typografia to Be Vietnam Pro: H1 57.6px/600 z trackingiem −0.03em, H2 39px/400 z line-height 1, lead 18px/1.6 w `#C9C2CF`, body 16px w `#A1A1A1`. Etykiety odpowiedzi mają 12px uppercase, tracking 0.12em i kolor akcentu. Karty mają radius 20px i padding 30px, przyciski radius 12px z gradientem magenty i kolorowym cieniem, a etykiety sekcji to pill 36px. Największa wartość wzorca leży jednak w architekturze sprzedaży, nie w estetyce. Hero ma dwa CTA: rozmowę i kalkulator oszczędności. Pod nimi jest pasek ocen, a dalej „Szybka diagnoza” z 12 kartami bólu w języku klienta, każdą z odpowiedzią „co z tym robimy” i checkboxem. Następnie strona edukuje o czterech typach rozwiązań (reguły, AI, aplikacja, integracja) i przedstawia wyróżnik w formie dualizmu Biznes ↔ Technologia. Sekcja Sytuacje to zakładki z kartami PRZED (czerwony `#FF5A5F`) i PO (zielony `#3DDC84`). Potem pojawiają się branże, proces po wysłaniu formularza krok po kroku, case studies z metryką w tytule, zespół z twarzami i rozbudowane FAQ z obiekcjami. Ton jest doradczy i szczery, w formie „Ty”, i otwarcie mówi, że nie każdy proces wymaga AI. Słabe strony to wydajność i dyscyplina: animowany canvas w Hero na mobile, poziomy overflow na 375px, trzy rodziny fontów, ciężkie kolorowe cienie, bardzo długa strona, diagnoza bez wyniku oraz kalkulator wyniesiony na osobną subdomenę w innym motywie.
