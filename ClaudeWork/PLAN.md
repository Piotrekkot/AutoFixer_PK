# Plan

> Budżet z maila: **max 2 h**. Decyzja autora (D-028): zakres = najlepszy produkt, a README podaje realny czas i dlaczego. Limit debugowania (D-009) zostaje.
> Budżet pierwotny: max 2 h pracy nad aplikacją. Deadline: 7 dni od maila (uzupełnij datę: `____`).
> Zasada: najpierw coś działającego end-to-end, potem polish. Zakres tnij bez litości.

## Etap 0: Setup (≈10 min) ✅ w trakcie
- [x] Projekt Expo (SDK 58, expo-router, TypeScript)
- [x] Struktura `ClaudeWork/`, `CLAUDE.md`, pliki robocze
- [x] Publiczne repo na GitHubie
- [x] Sprawdzenie, że szablon startuje na emulatorze Pixel_10 przez Expo Go (`npx expo start` → `a`): Expo Go 58.0.6, OK (sesja 02)
- [x] Audyt: `expo-doctor` 20/20 (po `expo install --fix`), `tsc` OK, `expo lint` OK → D-013, D-014
- [x] Wyczyszczenie szablonu: kod demo usunięty (sesja 04), nieużywane zależności i obrazy usunięte, `expo-doctor` 20/20 (sesja 08)
- [x] Narzędzia AI wg decyzji autora (D-016): plugin expo, mobile-mcp, `.claude/settings.json` + hook typecheck
- [x] Zależności zainstalowane (D-015): `expo-haptics`, `jest-expo` + `jest` 30 (test dymny OK)

## Etap 1: Research i koncepcja (≈15 min)
- [x] Research: Autofixer, konkurencja, potrzeby kierowcy → `RESEARCH.md`
- [x] Analiza pomysłu autora (auto + przebieg/terminy + objawy → części + trudność naprawy)
- [x] Zasady projektowania WCAG + UX → `DESIGN.md`, limit debugowania → `CLAUDE.md`
- [x] Plan koncepcji v2 po 2 review agentów → `plans/01-koncepcja-v2.md` (zapisany, **niewykonany**)
- [x] Sesja 02: audyt setupu (środowisko, zależności, skille/MCP) → `DLA_REKRUTERA/sesje/prompty-startowe/02-prompt-startowy.md`
- [x] Wykonać plan 01: `CONCEPT.md`, `DECISIONS.md` (D-017…D-028), `RESEARCH.md`, `DESIGN.md` (sesja 03)
- [x] Sesja stylów (wymagania autora) → kierunek wizualny: `plans/02-kierunek-wizualny.md`, canvas z 9 mockami, D-029…D-031 (sesja 04)
- [x] Biblioteki wybrane i zweryfikowane pod SDK 58 / Expo Go → D-006 (własny drawer), D-007 (wykres na `View`), D-015
- [x] Model danych: typy w `src/types` (kontrakt LLM), dane w `src/data/*.json` (sesja 05)

## Etap 2: Ekran główny (≈40 min)
- [x] Design tokens w `src/constants/theme.ts` (kolory, typografia, spacing, cień, ruch, dwie pewności) + Host Grotesk; podgląd sprawdzony na Pixel_10 (sesja 04)
- [x] Logika w `src/lib` (dopasowanie tekstu, `applyFollowUp`, pilność, serwis zależny od przebiegu, wskazówki bez powtórzeń), bez JSX (sesja 05)
- [x] Sekcje ekranu generowane z danych (karty/lista): oba tryby, „Warto sprawdzić”, „Ostatnia diagnoza”, wyniki części (sesja 06, etap B)
- [x] Interakcja, która zmienia stan ekranu: korekta przebiegu przelicza listę; „Do koszyka” + haptyka success (sesja 06)

## Etap 3: Drawer (≈30 min)
- [x] Przycisk → drawer z dołu, sprężyste otwieranie, zamykanie gestem (rzut palcem, 2 snapy; ✕ / tło / „wstecz”) (sesja 07, etap C)
- [x] Losowy tekst (inny przy każdym otwarciu: bez powtórzeń pod rząd): „Wskazówka Adama”, `nextTipIndex`
- [x] Obraz: zdjęcie poglądowe AGM w karcie części
- [x] Wykres (animowany): przyczyny z przeliczeniem po odpowiedzi + „Zużycie” w trybie serwisowym
- [x] Staggered pojawianie się elementów (wiersze wykresu, 40 ms)
- [x] Haptyka: otwarcie, snap, wybór, koszyk, „Nie jedź” (zamknięcie celowo bez haptyki, `theme.haptics`); sprawdzona na OnePlus 8 Pro (sesja 08)
- [x] TalkBack: fokus po zamknięciu drawera na wynik (D-042), sprawdzony na telefonie (sesja 08)

## Etap 3b: Ewaluacje i kontrakt LLM (D-027)
- [x] `evals/`: 17 złotych przypadków + niezmienniki bezpieczeństwa, `npm test` 36/36 (sesja 05)
- [ ] `src/lib/adam-tools.ts` (sygnatury), `src/lib/analytics.ts` (no-op), przełącznik scenariuszy w `__DEV__`: na razie w README → „Co dalej” (sesja 09)

## Etap 4: Polish i oddanie (≈25 min)
- [x] Dostępność: duża czcionka 130% / 200% (D-043), „Usuń animacje” (D-044, naprawione znikanie treści), TalkBack (D-042) (sesja 08)
- [x] Przegląd detali z mockami: 7 artboardów + stan pusty; poprawki D-045 (sesja 09)
- [ ] `npx tsc --noEmit`, `npx expo lint`, `npx expo-doctor`
- [x] README przepisany pod rekrutera w kolejności z maila, bez skrótów roboczych, realny czas ~3 h (sesja 11); brakuje tylko GIF-a
- [x] Folder `DLA_REKRUTERA/`: opis decyzji, workflow z AI (mocne strony z odnośnikami do sesji), eksporty sesji ze spisem, miejsce na nagranie (sesja 11)
- [x] Testy (sesja 10): 132/132 przed poprawkami, pokrycie `src/lib` 90%, świeży klon OK, 18 scenariuszy E2E na emulatorze, 4 znaleziska → `TESTS.md`
- [x] Code review (`/code-review medium src`): poprawione R1, R2, R8, R9 i Z1, Z3, Z4 (D-046, D-047), reszta w README „Co dalej”, 140/140 (sesja 10)
- [ ] TalkBack na telefonie po R2 (fokus zostaje na odpowiedzi)
- [x] Nagranie 60 s z emulatora + GIF w README (sesja 11)
- [x] Eksporty sesji 01–10 → `DLA_REKRUTERA/sesje/` (przeskanowane pod kątem sekretów, sesja 11)
- [ ] Eksport sesji 11 → `DLA_REKRUTERA/sesje/11-oddanie.txt`
- [ ] Wszystko z `SUBMISSION.md` odhaczone, wysłany mail

## Dziennik czasu

| Data | Sesja | Co | Czas |
|---|---|---|---|
| 2026-12-09 | 01 | Analiza zadania, init, repo, research, zasady WCAG/UX, plan koncepcji + 2 review | |
| 2026-12-09 | 02 | Audyt setupu: doctor/tsc/lint, Expo Go na emulatorze, weryfikacja bibliotek, propozycje narzędzi AI | |
| 2026-12-09 | 03 | Wykonanie planu 01 (koncepcja v2 do plików), weryfikacja narzędzi po zmianie katalogu startowego | |
| 2026-12-09 | 04 | Kierunek wizualny: styl AF + prompt, mocki na canvasie, tryb „Szukam części”, `theme.ts`, czyszczenie szablonu | |
| 2026-12-09 | 05 | Plan 03 (ekrany i scenariusze), etap A: typy, dane JSON, logika `src/lib`, ewaluacje 36/36 | |
| 2026-12-09 | 06 | Etap B: ekran główny (oba tryby), wyszukiwarka części, zestaw UI | |
| 2026-12-09 | 07 | Etap C: drawer (`BottomSheet`) + diagnoza, tryb serwisowy, „Jeśli trzeba wymienić” | |
| 2026-12-09 | 08 | Etapy D+E: haptyka na telefonie, poprawki trybu serwisowego, fokus TalkBack, decyzje D-032…D-042, sprzątanie szablonu | |
| 2026-12-09 | 09 | Przegląd z mockami (D-045: żarówka, baner VIN, link), licencja ikon (GPL), README | |
| 2026-12-09 | 10 | Testy (37 → 140, świeży klon, 18 E2E), code review medium, poprawki D-046, D-047, R1/R2/R9, Z3/Z4 | |
| 2026-12-09 | 11 | Oddanie: folder `DLA_REKRUTERA/`, README pod rekrutera, workflow z AI, nagranie | |
| | | **Razem (szacunek autora): ok. 3 h aktywnej pracy** | **~3 h** |
