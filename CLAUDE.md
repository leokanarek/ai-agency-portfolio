\# Projekt: Portfolio Agencji Web, Mobile \& AI Automation



\## Kontekst i dokumentacja

\- Specyfikacja biznesowa i zakres sekcji: @SPEC.md

\- System wizualny i ton komunikacji (utworzony w Etapie 1): @BRAND.md



\## Stos technologiczny

\- Framework: Next.js (App Router), TypeScript (strict mode), Tailwind CSS

\- Ikony: Lucide React

\- Walidacja formularzy: Zod

\- Język kodu, komponentów i typów: angielski

\- Język interfejsu: architektura i18n gotowa pod PL i EN (na start pełna treść PL w dedykowanym słowniku `src/content/pl.ts`, bez tekstów wpisanych na sztywno w komponentach)



\## Budżet wydajności mobilnej i animacji (twarde reguły)

1\. Zero ciężkich bibliotek 3D (Three.js/WebGL) i skryptów blokujących główny wątek.

2\. Animacje wyłącznie na właściwościach akcelerowanych GPU (`transform`, `opacity`) z pełnym wsparciem `prefers-reduced-motion`.

3\. Strategia Poster-First w sekcji Hero: natychmiastowe wyświetlenie nagłówka, CTA i lekkiej grafiki (`next/image` z `priority`, docelowo < 120 KB), brak autoodtwarzania ciężkiego wideo na mobile i przy `Save-Data`.

4\. Maksymalnie 2 kroje pisma ładowane lokalnie przez `next/font`.

5\. Projektowanie mobile-first: każdy ekran musi działać bezbłędnie na szerokości 375px bez poziomego przewijania i przesunięć układu (CLS ≈ 0).



\## Bezpieczeństwo

\- Nigdy nie odczytuj, nie modyfikuj ani nie commituj plików `.env\*`.

\- Formularz wyceny/briefu musi posiadać walidację po stronie klienta i serwera (Route Handler), pole anty-spamowe (honeypot) oraz obowiązkowy checkbox zgody na kontakt.

\- Integrację z webhookiem (np. Make.com / n8n) konfiguruj wyłącznie przez zmienną środowiskową `LEAD\_WEBHOOK\_URL` po stronie serwera (nigdy `NEXT\_PUBLIC\_`).



\## Komendy projektu

\- Podgląd lokalny: `npm run dev`

\- Sprawdzanie typów: `npx tsc --noEmit`

\- Linter: `npm run lint`

\- Budowanie produkcyjne: `npm run build`



\## Zasady pracy dla Claude

\- Przed większymi zmianami przedstaw krótki plan plików do utworzenia/edycji.

\- Buduj po jednym zamkniętym module; nie wprowadzaj zmian w niepowiązanych sekcjach.

\- Po zakończeniu każdego etapu uruchom `npx tsc --noEmit`, `npm run lint` oraz `npm run build` i napraw wszystkie błędy przed raportem końcowym.



