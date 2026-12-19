\# DESIGN-SCHEMA: Architektura Klonu Platformy Agencyjnej (Dark Neon Glass)



\## 1. Tokeny wizualne (twarde wartości)

\- \*\*Tło główne (Canvas):\*\* `#050508` (głęboka czerń)

\- \*\*Tło kart (Surface):\*\* `#0D0D12` / `#12121A`

\- \*\*Tło paska nawigacji i mega-menu:\*\* `rgba(14, 12, 22, 0.78)` z `backdrop-filter: blur(16px)`

\- \*\*Akcent główny (Neon Purple / Magenta):\*\* `#A855F7` → gradient przycisku `#9333EA` do `#C026D3`

\- \*\*Poświata kart (Glow):\*\* `radial-gradient` u dołu karty w kolorze `rgba(168, 85, 247, 0.18)` + border `rgba(168, 85, 247, 0.28)`

\- \*\*Tekst główny:\*\* `#FFFFFF` | \*\*Tekst drugorzędny:\*\* `#A1A1AA` | \*\*Tekst przygaszony:\*\* `#71717A`

\- \*\*Zaokrąglenia:\*\* Karty `16px–20px`, Przyciski `10px–12px`, Pigułki (badges) `9999px`, Pasek nawigacji `16px`

\- \*\*Typografia (`next/font` z `latin-ext`):\*\*

&#x20; - Nagłówki i tekst: `Plus Jakarta Sans` lub `Inter`

&#x20; - Podpisy zespołu i adnotacje „odręczne”: `Caveat` lub `Dancing Script` (tylko dla nazwisk w sekcji Zespół i podpisu pod wycinkiem prasowym)



\## 2. Obowiązkowe komponenty globalne

1\. \*\*Floating Adaptive Navbar (`SiteHeader`):\*\*

&#x20;  - Na górze strony: szeroka pigułka z logo, linkami (`Oferta ⌄`, `Szkolenia`, `Zespół`, `Blog`, `Case Study`, `Kontakt`) i fioletowym CTA z animacją pisania/kursora (`|`).

&#x20;  - Po scrollu (> 120px): płynnie przechodzi w kompaktowy pasek (Logo + CTA + przycisk menu `=`).

&#x20;  - Kliknięcie/hover `Oferta ⌄` otwiera 2-kolumnowe \*\*Mega-Menu\*\* z ikonami w fioletowych kwadratach, opisami oraz badge'ami `Dostępne wkrótce`.

2\. \*\*Cookie Consent Trigger:\*\* Stały, okrągły fioletowy przycisk w lewym dolnym rogu (`fixed bottom-5 left-5`).

3\. \*\*Section Header Pattern:\*\* Zawsze wyśrodkowany: mały `PillBadge` (ciemne tło, cienka biała/fioletowa ramka) → duży biały `H1/H2` → max 2-liniowy szary opis.



\## 3. Mapa podstron i sekcji (1:1 do powielania)

\- \*\*`/` (Strona główna):\*\* Hero z obietnicą + Szybka diagnoza + 3 filary + Wdrożenia + Proces + Kalkulator wyceny + Kontakt.

\- \*\*`/oferta`:\*\* Section Header + 3-kolumnowe wysokie karty z ilustracją SVG u góry, opisem i linkiem `Dowiedz się więcej ›`.

\- \*\*`/o-nas`:\*\*

&#x20; 1. Hero z przyciemnionym zdjęciem w tle, treścią po prawej, fioletowym boksem 3 statystyk (`+50`, `+2500`, `+150K`) i przekrzywionym wycinkiem prasowym ze spinaczem po lewej.

&#x20; 2. Specjalizacje: siatka Bento 3×2 z fioletową poświatą u dołu kart.

&#x20; 3. Zespół: lewa kolumna `sticky` z listą B\&W awatarów (aktywny podświetlony), prawa kolumna z dużymi portretami B\&W w fioletowej ramce i nazwiskami pisanymi fontem odręcznym.

&#x20; 4. Doświadczenie: pasek logo klientów + szerokie karty poziome z licznikiem `01 / 07`, makietą tabletu po lewej i 4 punktorami po prawej.

&#x20; 5. Edukacja: zdjęcie po lewej + boks statystyk i linki social media ze strzałkami po prawej.

&#x20; 6. Dane firmy i Kontakt: siatka 3×2 (6. karta z mocniejszą fioletową ramką) + przycisk CTA pod spodem.

\- \*\*`/sklep` (Szkolenia / Produkty):\*\* Pionowe, szerokie karty 2-kolumnowe (makieta pakietu po lewej, opis + CTA `Sprawdź ofertę` po prawej).

\- \*\*`/nasze-wdrozenia` (Case Studies):\*\* Siatka 2-kolumnowa wysokich kart z fioletowym gradientem i makietą tabletu + białą pigułką domeny u góry oraz opisem i przyciskiem `Zobacz Case Study` na dole.



\## 4. Wydajność mobilna (375px)

\- Wszystkie poświaty (glow) realizowane lekkim CSS (`radial-gradient` / `box-shadow`), zero ciężkich filtrów SVG/WebGL.

\- Animacje wyłącznie przez `transform` i `opacity`, z obsługą `prefers-reduced-motion`.

\- Na mobile: siatki 3×2 i 2-kolumnowe składają się do 1 kolumny, a sticky Zespół przechodzi w prostą listę kart bez poziomego przewijania.



