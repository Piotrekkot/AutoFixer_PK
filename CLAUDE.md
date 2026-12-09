@AGENTS.md

# AutoFixer_PK: zadanie rekrutacyjne (Fullstack Software Engineer, AI-native)

Aplikacja Expo pokazująca wizję **ekranu głównego** produktu AI dla kierowców (Autofixer).
Treść zadania: `ClaudeWork/start/email.md`, oferta: `ClaudeWork/start/oferta.md`.

## Pliki robocze (czytaj na starcie każdej sesji)

| Plik | Po co |
|---|---|
| `ClaudeWork/PLAN.md` | Etapy, budżet czasu, checklista: **źródło prawdy o tym, co dalej** |
| `ClaudeWork/RESEARCH.md` | Research rynku i potrzeb kierowcy, analiza pomysłu: **uzasadnienie wszystkich decyzji produktowych** |
| `ClaudeWork/CONCEPT.md` | Wizja produktu i ekranu głównego |
| `ClaudeWork/DESIGN.md` | Zasady WCAG 2.2 AA + współczesny UX/UI: **obowiązkowe przy każdym komponencie** |
| `ClaudeWork/DECISIONS.md` | Dziennik decyzji (ADR-light). Każda nietrywialna decyzja trafia tutaj |
| `ClaudeWork/SUBMISSION.md` | Checklista rzeczy do odesłania + szkice tekstów |
| `ClaudeWork/TIPS.md` | Tipy mobile/UX dla autora (dopisuj nowe, gdy się pojawią) |
| `ClaudeWork/plans/` | **Wszystkie plany** (z plan mode i większe), numerowane `NN-nazwa.md`, ze statusem na górze |
| `ClaudeWork/claude-memory/` | Snapshot pamięci Claude (`~/.claude/projects/C--Autofixer/memory/`), odświeżany na koniec sesji |
| `ClaudeWork/AI_WORKFLOW.md` | Mocne strony pracy autora z AI: krótki wpis po każdej sesji |
| `DLA_REKRUTERA/` | Wszystko, czego wymaga mail (opis decyzji, workflow z AI, nagranie). Eksporty sesji (`/export`) w `DLA_REKRUTERA/sesje/` (**obowiązkowe do oddania**), prompty startowe w `DLA_REKRUTERA/sesje/prompty-startowe/` |

**Wyjątek dla tego projektu:** plany, analizy, review i pliki robocze trafiają do repo (publicznie), bo rekruter ocenia proces pracy z AI. Plan zapisany w `~/.claude/plans/` kopiujemy do `ClaudeWork/plans/`.

## Twarde ograniczenia zadania

- React Native + Expo + TypeScript, start przez `npx expo start`, emulator Android (Pixel_10).
- **Bez backendu i logowania.** Dane lokalnie w JSON.
- Budżet z maila: **max 2 h**. Decyzja autora (D-028): zakres = najlepszy produkt wg `CONCEPT.md`, bez cięć pod czas; README podaje realny czas. Pomysły spoza `CONCEPT.md` zapisuj w README → „Co dalej”.
- Wymagany drawer (przycisk → panel): losowy tekst (inny przy każdym otwarciu), obraz, wykres, płynna animacja, zamykanie gestem, haptyka.
- Oceniane: smak (typografia, odstępy, kolory, hierarchia), ruch + haptyka, sens dla kierowcy, kod (typy, dane oddzielone od widoku), workflow z AI, komunikacja.

## Zasady pracy

1. **Najpierw plan, potem kod.** Przed większą zmianą: krótki plan w odpowiedzi, a po akceptacji implementacja.
2. **Biblioteki tylko kompatybilne z Expo Go** (bez development builda). Instalacja wyłącznie przez `npx expo install`. Przed użyciem API sprawdź dokumentację SDK 58 (patrz AGENTS.md).
3. **Weryfikacja po każdym etapie:** `npx tsc --noEmit` i `npx expo lint`, a następnie podgląd na emulatorze. Nie deklaruj „gotowe” bez tego.
4. **Struktura kodu:**
   - `src/app/`: tylko ekrany/routing (expo-router)
   - `src/components/`: komponenty UI
   - `src/data/`: dane przykładowe `*.json`
   - `src/types/`: typy domenowe
   - `src/lib/` lub `src/hooks/`: logika (np. wyliczanie stanu auta z danych), bez JSX
   - `src/constants/theme.ts`: kolory, typografia, odstępy (design tokens). Żadnych „magicznych” kolorów w komponentach.
5. **Git: jedna gałąź `master`**, bez feature branchy i PR-ów. Commity małe i opisowe, po każdym działającym etapie.
   - ⛔ **Commit i push WYŁĄCZNIE po ręcznej akceptacji autora.** Autor sprawdza pliki przed commitem.
   - Gdy etap jest gotowy: pokaż listę zmienionych plików (`git status`) + skrót zmian + proponowany komunikat commita i **zapytaj o zgodę**.
   - Bez wyraźnego „tak” nie wykonuj `git commit` ani `git push`, nawet na koniec sesji.
6. **Decyzje → `DECISIONS.md`, postęp → `PLAN.md`** (odhaczaj zadania, wpisuj czas).
7. **Projektowanie wg `ClaudeWork/DESIGN.md`.** W skrócie:
   - kontrast tekstu 4.5:1, a UI i wykresów 3:1;
   - kolor nigdy nie jest jedynym nośnikiem informacji;
   - cele dotyku ≥ 48 dp;
   - każdy gest ma alternatywę (przycisk), na przykład drawer zamykany też przyciskiem, tapnięciem w tło i „wstecz”;
   - `accessibilityRole`/`Label`/`State` na elementach interaktywnych, tekstowa alternatywa dla wykresu;
   - respektowanie „Ogranicz animacje”;
   - tokeny z `theme.ts`, jedna główna akcja na ekran, ruch i haptyka tylko z celem.

## ⏱️ Limit debugowania (twardy)

Mamy tylko 2 h. **Jeden problem (błąd, nieposłuszna animacja, konflikt wersji) może zająć maks. ~10 minut lub 3 nieudane próby, cokolwiek nastąpi pierwsze.**

- Na starcie debugowania zanotuj czas (`date`), żeby limit był mierzalny.
- Po przekroczeniu limitu **przerwij i zapytaj autora**. Pokaż:
  1. co już wiadomo (objaw, sprawdzone hipotezy),
  2. 2–3 opcje: kolejna konkretna hipoteza / obejście / uproszczenie albo wycięcie funkcji (→ README „Co dalej”),
  3. swoją rekomendację.
- Nie kręć się w kółko tą samą poprawką. Druga identyczna porażka oznacza zmianę podejścia albo pytanie.

## Tryb „mentor”

Autor dawno nie pracował z aplikacjami mobilnymi. **Koryguj go wprost**, gdy proponuje coś nieoptymalnego dla mobile/UX/Expo, i dodawaj krótkie tipy (zapisuj trwałe w `TIPS.md`). Komunikacja po polsku.

## Koniec sesji

Kolejność na koniec sesji:
1. odhacz `PLAN.md`,
2. skopiuj plany do `ClaudeWork/plans/` i odśwież snapshot pamięci w `ClaudeWork/claude-memory/`,
3. dopisz wpis do `ClaudeWork/AI_WORKFLOW.md` (3–6 punktów: co autor zrobił dobrze, gdzie poprawił lub zweryfikował AI),
4. pokaż zmiany i proponowany commit, a **po akceptacji autora** wykonaj commit + push,
5. przygotuj nazwę eksportu i prompt startowy następnej sesji (`DLA_REKRUTERA/sesje/prompty-startowe/NN-prompt-startowy.md`),
6. przypomnij o **`/export DLA_REKRUTERA/sesje/NN-krotki-opis.txt`** przed `/clear`.
