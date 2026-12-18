# BRAND.md — Nexora Studio (nazwa robocza)

> **Decyzje zatwierdzone 2026-12-18:** nazwa robocza **Nexora Studio**, akcent **mięta `#3BE8B0`**. Przed publikacją sprawdź dostępność nazwy (domena, KRS/CEIDG, znaki towarowe EUIPO/UPRP). Liczby `[XX]` pozostają danymi przykładowymi.

> Główne źródło systemu wizualnego i tonu komunikacji. Wszystkie ekrany (portal publiczny, kalkulator wyceny, panel klienta, panel administracyjny) korzystają **wyłącznie** z tokenów z tego pliku.
> **Wersja 2.0 (fuzja), 2026-12-18.** UI i wizualia wg linear.app, konwersja i UX wg agenciai.pl, akcent własny.
> Audyty: `docs/brand-research/brand-context-linear.app.md`, `docs/brand-research/brand-context-agenciai.pl.md`. Decyzje: `docs/brand-research/brand-fusion-summary.md`. Podgląd: `docs/brand-research/brand-visual-hybrid.html`.
> Zmiana względem v1.0: usunięto roboczą nazwę „AgenciAI”, bo agenciai.pl to istniejąca firma i jeden ze wzorców. Dodano tokeny `--danger-tint`, komponenty konwersji (Szybka diagnoza, Przed/Po, Biznes + Technologia, typy rozwiązań) i makiety produktowe.

---

## 1. Idea marki

**„Precyzja inżynierska, efekt biznesowy.”** Ciemny, rzeczowy interfejs premium z jednym sygnałowym akcentem mięty. Mięta oznacza działanie i wynik: CTA, aktywny stan, „PO”, ROI. Strona prowadzi klienta od rozpoznania własnego problemu (diagnoza) przez porównanie Przed/Po do konkretnej wyceny.

| Warstwa | Źródło inspiracji | Nasza realizacja |
|---|---|---|
| Wizualia, kontrast, siatka, komponenty | linear.app | Prawie czarna baza, hairline, pill buttons, makiety produktowe |
| Architektura sprzedaży, język | agenciai.pl | Diagnoza → typy rozwiązań → Biznes + Technologia → Przed/Po → proces → wycena |
| Akcent | własny, **zatwierdzony** | Mięta `#3BE8B0` (ani indygo Linear, ani magenta agenciai.pl) |

---

## 2. Kolory (motyw ciemny, domyślny)

| Rola | Zmienna CSS | HEX | Kontrast vs `--bg` | Użycie |
|---|---|---|---|---|
| Tło strony | `--bg` | `#0A0B0D` | — | `body`, sekcje |
| Powierzchnia 1 | `--surface` | `#111316` | — | karty, formularze, makiety |
| Powierzchnia 2 | `--surface-2` | `#171A1E` | — | hover karty, pola input, karta zaznaczona |
| Powierzchnia 3 | `--surface-3` | `#1F2328` | — | ikony, aktywne zakładki, tor paska postępu |
| Obramowanie | `--border` | `rgba(255,255,255,0.08)` | — | hairline 1px, domyślny podział warstw |
| Obramowanie mocne | `--border-strong` | `#262A30` | — | input, hover karty, checkbox |
| Tekst główny | `--text-primary` | `#F4F6F6` | 18.15:1 | nagłówki, treść kluczowa |
| Tekst drugorzędny | `--text-secondary` | `#C6CED8` | 12.40:1 | akapity, etykiety pól |
| Tekst wyciszony | `--text-muted` | `#8B939E` | 6.34:1 | nav, opisy, meta (minimum dla tekstu) |
| Tekst subtelny | `--text-subtle` | `#5F6670` | 3.40:1 | **tylko** dekoracja, numeracja, disabled |
| Akcent (mint) | `--accent` | `#3BE8B0` | 12.52:1 | primary CTA, focus, zaznaczenie, „PO”, liczby ROI |
| Akcent hover | `--accent-hover` | `#6FF0C6` | 14.02:1 | hover primary CTA |
| Akcent tint | `--accent-tint` | `#0D2A22` | — | tło badge'a akcentowego, zaznaczony kafelek |
| Tekst na akcencie | `--on-accent` | `#04130D` | 12.10:1 vs akcent | tekst primary CTA i checkmarków |
| Ból / PRZED / błąd | `--danger` | `#FF6B6B` | 7.09:1 | walidacja, metryka „przed” |
| Tło bólu | `--danger-tint` | `#2A1416` | — | ikona ✕ na liście „przed”, badge „ręcznie” |
| Ostrzeżenie | `--warning` | `#F5C451` | 12.09:1 | badge „Dane przykładowe” |
| Info | `--info` | `#6AA8FF` | 8.12:1 | tooltips, linki pomocnicze |

**Zasady koloru**
- Akcent zajmuje maksymalnie około 5% ekranu. Na jeden widok przypada jedno primary CTA.
- Warstwy oddzielaj borderem `--border`, a nie cieniem. Kolorowych cieni nie używamy.
- Dozwolone gradienty (tylko statyczne):
  - wyróżnienie: `radial-gradient(400px at 0 0, rgba(59,232,176,0.06), transparent)`
  - PRZED: `radial-gradient(70% 90% at 0 0, rgba(255,107,107,0.12), transparent 70%)` na `#141113`
  - PO: `radial-gradient(70% 90% at 100% 100%, rgba(59,232,176,0.10), transparent 70%)`
- Semantyka Przed/Po jest stała: PRZED zawsze `--danger`, PO zawsze `--accent`.

### Tokeny Tailwind CSS v4 (`src/app/globals.css`)

```css
@import "tailwindcss";

:root {
  --bg: #0A0B0D;
  --surface: #111316;
  --surface-2: #171A1E;
  --surface-3: #1F2328;
  --border: rgba(255, 255, 255, 0.08);
  --border-strong: #262A30;
  --text-primary: #F4F6F6;
  --text-secondary: #C6CED8;
  --text-muted: #8B939E;
  --text-subtle: #5F6670;
  --accent: #3BE8B0;
  --accent-hover: #6FF0C6;
  --accent-tint: #0D2A22;
  --on-accent: #04130D;
  --danger: #FF6B6B;
  --danger-tint: #2A1416;
  --warning: #F5C451;
  --info: #6AA8FF;
  --ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-surface-2: var(--surface-2);
  --color-surface-3: var(--surface-3);
  --color-border: var(--border);
  --color-border-strong: var(--border-strong);
  --color-text-primary: var(--text-primary);
  --color-text-secondary: var(--text-secondary);
  --color-text-muted: var(--text-muted);
  --color-text-subtle: var(--text-subtle);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-tint: var(--accent-tint);
  --color-on-accent: var(--on-accent);
  --color-danger: var(--danger);
  --color-danger-tint: var(--danger-tint);
  --color-warning: var(--warning);
  --color-info: var(--info);

  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;

  --ease-out-quad: var(--ease-out);
}
```

---

## 3. Typografia

**Kroje (2, limit z CLAUDE.md):** **Geist** (UI, nagłówki, treść) + **Geist Mono** (etykiety, numeracja, liczby, dane techniczne w makietach). Charakter wzięty z Linear (geometryczny grotesk z ujemnym trackingiem i mono do danych), ale z innym rysunkiem kroju.

```ts
// src/app/layout.tsx
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
// <html lang="pl" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
```
> `latin-ext` jest wymagany dla polskich znaków. Podgląd HTML renderuje „Zażółć gęślą jaźń” poprawnie przez Google Fonts. Przy pierwszym `npm run build` potwierdź dostępność subsetu w `next/font`. Jeśli go nie ma, użyj `Inter_Tight` + `JetBrains_Mono` i zaktualizuj ten plik.

| Styl | Mobile (375) | Desktop (≥1024) | Waga | Tracking | Klasa Tailwind (przykład) |
|---|---|---|---|---|---|
| Display (finalne CTA) | 40/44px | 72/72px | 500 | −0.022em | `text-[40px] leading-[44px] lg:text-[72px] lg:leading-none font-medium tracking-[-0.022em]` |
| H1 (Hero) | 34/38px | 56/60px | 600 | −0.02em | `text-[34px] leading-[38px] lg:text-[56px] lg:leading-[60px] font-semibold tracking-[-0.02em]` |
| H2 (sekcja) | 26/32px | 36/44px | 600 | −0.015em | `text-[26px] leading-8 lg:text-4xl lg:leading-[44px] font-semibold tracking-[-0.015em]` |
| H3 (karta) | 20/28px | 24/32px | 600 | −0.012em | `text-xl lg:text-2xl font-semibold tracking-[-0.012em]` |
| H4 / krok | 15–18/22–24px | 18/24px | 600 | −0.01em | `text-[15px] lg:text-lg font-semibold` |
| Cytat bólu (diagnoza) | 17/25px | 17/25px | 500 | −0.01em | `text-[17px] leading-[25px] font-medium` |
| Lead | 17/28px | 19/30px | 400 | −0.011em | `text-[17px] leading-7 lg:text-[19px] lg:leading-[30px] text-text-secondary` |
| Body | 16/26px | 16/26px | 400 | −0.011em | `text-base leading-[26px] text-text-secondary` |
| Small / nav | 14/20px | 14/20px | 400–500 | −0.01em | `text-sm text-text-muted` |
| Label (mono) | 11–12/16px | 12/16px | 500 | +0.08em, UPPERCASE | `font-mono text-xs uppercase tracking-[0.08em] text-text-muted` |
| Liczba / metryka | 36–40px | 56px | 500 | −0.03em | `font-mono text-[40px] lg:text-[56px] font-medium tracking-[-0.03em] text-accent` |

**Zasady:** H2 jest dwuczłonowe: teza w `--text-primary` i rozwinięcie w `--text-muted` w tym samym elemencie. Line-height nagłówków co najmniej 1.08, bo polskie znaki diakrytyczne potrzebują miejsca (u wzorca 39/39px było za ciasne).

---

## 4. Layout i rytm

- Kontener: `max-w-[1200px] mx-auto px-6 lg:px-10`. Siatka 12 kolumn, gap 16–24px.
- Rytm sekcji: `py-16` (64px) na mobile i `lg:py-32` (128px) na desktopie. `scroll-margin-top: 72px` dla kotwic pod sticky nav.
- Odstępy: eyebrow → H2 12px, H2 → lead 16px, lead → treść 32px (desktop 48px).
- Promienie: 6 (inline code) / 8 (input) / 12 (ikony, kafelki, dymki) / 16 (karty) / 20 (makiety, Przed/Po, dual) / 9999 (przyciski, badge, zakładki).
- Siatki kart: 1 kolumna < 640px, 2 kolumny ≥ 640px, 3 kolumny ≥ 1024px.
- Minimalny obszar dotyku: 44×44px.

---

## 5. Komponenty bazowe

### Przyciski (pill, `rounded-full`)
| Wariant | Styl | Rozmiar |
|---|---|---|
| **Primary** | bg `--accent`, tekst `--on-accent` 15px/600; hover `--accent-hover`; active `scale(0.98)` | h 44px, px 20px. Na mobile w Hero pełna szerokość |
| **Secondary** | bg `rgba(255,255,255,0.05)`, tekst `--text-primary`, `box-shadow: inset 0 0 0 1px var(--border), inset 0 1px 0 rgba(255,255,255,0.04)`; hover bg `rgba(255,255,255,0.08)` | h 44px, px 20px |
| **Ghost** | transparent, `--text-muted`; hover `--text-primary` + bg `rgba(255,255,255,0.05)` | h 36px, px 12px, 14px |
| **Small** (nav CTA) | jak Primary | h 36px, px 14px, 14px |

Focus: `outline: 2px solid var(--accent); outline-offset: 2px` (`focus-visible`). Disabled: opacity 0.4 + `aria-disabled`.

### Karty
`bg-surface border border-border rounded-2xl p-6 lg:p-8`. Hover (`@media (hover:hover)`): `--surface-2`, `--border-strong`, `translateY(-2px)`. Ikona: 40×40, `rounded-xl bg-surface-3 border border-border`, Lucide 20px stroke 1.75. Filar AI dodatkowo z radialem akcentu.

### Badges i etykiety
- Eyebrow: mono 12px uppercase 0.08em `--text-muted` + kropka 6px `--accent`.
- Badge neutralny: h 24px, px 10px, `rgba(255,255,255,0.05)` + `inset 0 0 0 1px var(--border)`. Wariant mono (stack technologiczny): 11px, tracking 0.04em.
- Akcentowy: `--accent-tint` / `--accent`. Ból: `--danger-tint` / `--danger`. „Dane przykładowe”: `rgba(245,196,81,0.12)` / `--warning` (obowiązkowy przy danych zastępczych).

### Formularze
- Input/textarea: h 48px (textarea 120px), `rounded-lg bg-surface-2 border border-border-strong px-4 text-base`. Hover `#323840`. Focus: border `--accent` + `0 0 0 3px rgba(59,232,176,0.25)`. Błąd: border `--danger` + komunikat 13px pod polem (`aria-invalid`, `aria-describedby`).
- Kafelek wyboru: `role="checkbox"`/`radio`, `rounded-xl bg-surface-2 border-border-strong p-3.5`. Zaznaczony: border `--accent`, bg `--accent-tint`.
- Checkbox RODO 20×20 `accent-color: var(--accent)` w klikalnym `<label>`.
- Pasek postępu: 4 segmenty h 4px, wypełnienie przez `transform: scaleX()`.

### Nawigacja
Sticky, h 64px (desktop 72px), `rgba(10,11,13,0.8)` + `backdrop-blur-[16px]` + `border-b border-border`. Desktop: logo, 4 linki ghost (Usługi, Realizacje, Proces, Wycena), przełącznik PL/EN (mono 12px) i Primary Small „Wyceń projekt”. Mobile: logo + CTA small + hamburger 44×44 (menu pełnoekranowe, `opacity`/`translateY`, focus trap, Escape).

---

## 6. Komponenty konwersji (z architektury agenciai.pl, w naszej formie)

### 6.1 Szybka diagnoza (`DiagnosisGrid`, `#diagnoza`)
- 6–9 kart `<button role="checkbox" aria-checked>`. Każda ma: badge kategorii (`WEB`/`MOBILE`/`AI`, mono), checkbox 22×22 radius 6, cytat bólu (17/25, 500, cudzysłów „”), separator hairline, etykietę „Co z tym robimy” (mono 11px, uppercase, `--accent`) i odpowiedź 14/22 `--text-secondary`.
- Zaznaczona karta: border `--accent`, bg `--surface-2` + radial akcentu 7%, checkbox wypełniony `--accent` z checkmarkiem `--on-accent` (`opacity` + `scale`).
- **Panel wyniku** pod siatką (`aria-live="polite"`): liczba zaznaczeń (mono 32px, akcent), rekomendacja dominującego filaru (przy kilku kategoriach: „pakiet łączony”) i Primary CTA „Przejdź do wyceny”, nieaktywne do pierwszego zaznaczenia. CTA przekazuje kategorie do konfiguratora (stan klienta, bez danych osobowych).

### 6.2 Typy rozwiązań w filarach (`#uslugi`)
3 karty filarów (Web / Mobile / AI) z listą rezultatów (ikona ✓ w `--accent-tint`), zdaniem „Ma sens, gdy…” w `--text-muted` i stackiem w badge'ach mono. W filarze AI wprost rozróżniamy: **automatyzacja regułowa** (bez AI), **agent AI**, **integracje**.

### 6.3 Biznes + Technologia (`DualBlock`)
Ramka radius 20px z hairline. Dwie kolumny (badge `BIZNES` neutralny, badge `TECHNOLOGIA` akcentowy, H3, lista 3 punktów), a między nimi łącznik mono uppercase „łączymy” w `--accent` (pionowy na desktopie, poziomy na mobile).

### 6.4 Przed / Po (`BeforeAfterSlider`)
- Ramka radius 20px, dwie warstwy z metryką (mono 36→56px: PRZED `--danger`, PO `--accent`) i listą (✕ / ✓).
- Mechanika **GPU-only**: `--p` (0–100) z `input[type=range]`. Kontener `.clip` ma `translateX(calc((var(--p) - 100) * 1%))` i `overflow:hidden`, warstwa PRZED `translateX(calc((100 - var(--p)) * 1%))`, uchwyt `translateX(calc(var(--p) * 1%))`. Bez animowania `width` i `clip-path`.
- Zakładki scenariuszy (pill 32px): `AI · obsługa leada`, `Web · zamówienie`, `Mobile · protokół`. `aria-valuetext` na suwaku, badge „Dane przykładowe”.
- Użycie: sekcja na stronie głównej (opcjonalnie) i modal case study (obowiązkowo wg SPEC).

### 6.5 Makiety produktowe (styl Linear, nasze treści)
- Rama: radius 20px, `--surface`, hairline. Pasek zakładek: chips h 28px, px 10px, 12px/500. Aktywny `#2D2D2F` / `#FFFFFF` z ringiem 23% bieli, nieaktywny `#1B1C1D` / `#959597` z ringiem 13.7%.
- Dane techniczne: inline code w mono 12px, `--accent`, `rgba(255,255,255,0.05)`, border `--border`, radius 6px (np. `POST /api/brief`, `mcp: crm.create_lead`).
- Dymki agenta: 14/22, radius 12px, `rgba(255,255,255,0.05)`. Wiadomość klienta na `--accent-tint`. Log w mono 12px z ✓ w akcencie.
- Zastosowanie: proces współpracy, podgląd agenta AI, integracje i API/MCP, panel klienta. Makiety są **statycznym HTML/SVG**, bez wideo i bez zrzutów cudzych produktów.

### 6.6 Konfigurator wyceny (`#wycena`)
4 kroki wg SPEC na tej samej stronie i w tym samym motywie, bez subdomeny. Wynik: przedział budżetu, czas realizacji, a dla automatyzacji i AI orientacyjna oszczędność godzin miesięcznie z dopiskiem „szacunek, nie oferta”.

---

## 7. Ruch i wydajność (twarde zasady)

- Animujemy **wyłącznie** `transform` i `opacity` (zmiany koloru tylko na hover). Czasy: 150 ms hover, 200–240 ms wejście, krzywa `--ease-out`.
- Reveal przy scrollu: `opacity 0→1` + `translateY(8px→0)`, raz na element (IntersectionObserver), bez bibliotek animacji.
- `prefers-reduced-motion: reduce`: wyłączone przejścia i `scroll-behavior: auto`.
- Hero Poster-First: H1, lead i CTA renderowane serwerowo. Grafika to statyczny diagram SVG „Web + Mobile + AI” (`next/image priority` lub inline SVG) poniżej 120 KB. **Bez `<canvas>`, wideo i WebGL** (wzorzec agenciai.pl ma animowany canvas także na 375px, my nie).
- 375px: zero poziomego scrolla (wzorzec miał 361 > 360), CLS ≈ 0, wymiary mediów zawsze podane.

---

## 8. Mapa strony (kolejność sekcji)

1. Nawigacja → 2. Hero (2 CTA wg SPEC: „Uruchom kalkulator wyceny” + „Zobacz realizacje”, pasek technologii mono, poster; diagnoza zaczyna się tuż pod Hero) → 3. **Szybka diagnoza** → 4. 3 filary z typami rozwiązań → 5. Biznes + Technologia → 6. Case Studies z filtrem i modalem **Przed/Po** → 7. Proces (makieta) + „co się stanie po wysłaniu briefu” → 8. Konfigurator wyceny → 9. FAQ (5–6 pytań-obiekcji) → 10. Finalne CTA (Display) → 11. Stopka.

---

## 9. Tone of Voice (B2B, PL, forma „Ty”)

- **Język bólu → konkretna odpowiedź.** Diagnoza zaczyna się od zdania, które klient mógłby powiedzieć sam, a zaraz pod nim stoi „co z tym robimy”. Treści piszemy własne i oznaczamy [DO UZUPEŁNIENIA] do czasu weryfikacji.
- **Szczerość:** mówimy, kiedy AI nie jest potrzebne i wystarczy automatyzacja regułowa albo prosta strona.
- **Liczby zamiast przymiotników:** „odpowiedź w 4 minuty zamiast 4 godzin”, a nie „błyskawiczna obsługa”. Dane przykładowe zawsze z badge'em.
- **Nagłówki dwuczłonowe:** „Ten sam proces, przed i po wdrożeniu. / Przesuń, żeby porównać.”
- **CTA w 1–3 słowach, od czasownika:** „Wyceń projekt”, „Zrób szybką diagnozę”, „Przejdź do wyceny”, „Wyślij brief”.
- **Bez:** wykrzykników, emoji, „magii AI”, „rewolucji”, anglicyzmów mających polski odpowiednik.

---

## 10. Do & Don't

| ✅ Do | ⛔ Don't |
|---|---|
| Jedno primary CTA (mint) na widok | Kilka przycisków w akcencie obok siebie |
| Warstwy przez hairline `--border` | Kolorowe cienie i neonowy glow (styl agenciai.pl) |
| Akcent mięta `#3BE8B0` | Magenta `#F35FFF`/`#8B019F` (agenciai.pl) lub indygo `#5E6AD2`/`#7170FF` (Linear) |
| PRZED = `--danger`, PO = `--accent`, zawsze | Mieszanie semantyki kolorów Przed/Po |
| Diagnoza zawsze z wynikiem i CTA | Karty do zaznaczania, po których nic się nie dzieje |
| Suwak Przed/Po na `transform` + `input[type=range]` | Animowanie `width`, `clip-path`, `left` |
| Statyczny poster SVG w Hero | `<canvas>`, wideo, Lottie, WebGL, szczególnie na mobile |
| Kalkulator w `#wycena`, ten sam motyw | Osobna subdomena lub zmiana motywu w lejku |
| 2 kroje: Geist + Geist Mono | 3+ rodziny lub font systemowy w części przycisków |
| Tekst treści min. `--text-muted` (6.3:1) | `--text-subtle` dla treści (3.4:1) |
| Własne teksty, liczby i ilustracje; [DO UZUPEŁNIENIA] tam, gdzie brak danych | Cytaty, oceny, logotypy, case studies, zdjęcia zespołu z wzorców |
| FAQ: 5–6 pytań-obiekcji | 28 pytań na stronie głównej |
| Teksty wyłącznie w `src/content/pl.ts` | Teksty wpisane na sztywno w komponentach |
