\---

paths:

&#x20; - "src/\*\*/\*"

\---

\# Stała reguła budowy i powielania schematu



Przy tworzeniu lub modyfikacji KAŻDEJ strony i komponentu w folderze `src/` musisz bezwzględnie stosować architekturę z `@DESIGN-SCHEMA.md`:

1\. Używaj wyłącznie palety Dark Neon Glass (`#050508` tło, `#0D0D12` karty, `#A855F7`/`#C026D3` akcenty i dolne poświaty kart).

2\. Każda nowa podstrona musi korzystać ze wspólnego `SiteHeader` (z Mega-Menu `Oferta` i kompaktowaniem po scrollu) oraz przycisku `CookieTrigger` w lewym dolnym rogu.

3\. Zachowuj dokładne wzorce komponentów z `@DESIGN-SCHEMA.md`: `PillBadge` nad każdym nagłówkiem sekcji, karty Bento 3×2 z dolnym glowem, makiety tabletów w Case Studies oraz font odręczny (`Caveat`) wyłącznie przy nazwiskach zespołu i adnotacjach prasowych.

4\. Wszystkie teksty trzymaj w słowniku `src/content/pl.ts` z danymi zastępczymi `\[DO UZUPEŁNIENIA]` dla nazwy naszej firmy, NIP/KRS, zdjęć i realnych statystyk (nie kopiuj cudzych danych osobowych ani NIP-ów).

5\. Po każdej zmianie zweryfikuj `npx tsc --noEmit`, `npm run lint`, `npm run build` oraz brak poziomego przewijania na szerokości 375px.



