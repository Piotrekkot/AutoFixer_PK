# Prompt startowy: sesja 08

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). Sesja 05 zrobiła **etap A planu 03** (typy, dane, logika, ewaluacje), sesja 06 **etap B** (ekran główny, wyszukiwarka, UI kit), sesja 07 **etap C** (drawer z diagnozą). Teraz **etap D (szlif + haptyka + decyzje)** i **etap E (sprzątanie zależności)**, potem README i oddanie.

**Najpierw kontekst (krótko, 2–3 zdania potwierdzenia):**
- `CLAUDE.md`, `ClaudeWork/PLAN.md`, `ClaudeWork/plans/03-ekrany-i-scenariusze.md` (etapy D, E), `ClaudeWork/DESIGN.md`, `ClaudeWork/DECISIONS.md` (ostatnie numery), `ClaudeWork/TIPS.md`, `ClaudeWork/SUBMISSION.md`.
- **Kod gotowy (nie przepisuj):**
  - `src/components/sheet/BottomSheet.tsx`: własny drawer, `usePanGesture` na uchwycie i nagłówku, rzut palcem (`project`) + gumowy opór, snapy 0 (82%) i 1 (pełny), sąsiednie snapy tylko (z pełnego w dół → diagnoza), ✕ / tło / `BackHandler` (snap 1 → 0 → zamknięcie), wysokość z `onLayout` kontenera (edge-to-edge zaniża `useWindowDimensions`), reduced motion = fade, haptyka `sheetOpen` przy montowaniu, `snap` przy zmianie snapu.
  - `DiagnosisSheet.tsx` (dane + stan, stopka zależna od etapu), `DiagnosisStage` (AI badge, „Adam analizuje…” 600 ms, `CauseChart`, pytanie, `StopBanner`, `CheckFirstRow`), `ServiceStage` (założenie, „Wymieniałeś go już?”, `wearChart` z `src/lib/service.ts`), `ReplaceStage` (warianty `ChoiceButton`, karta VIN + `agm.jpg`, Zrób sam / Warsztat z `labourFormula`, pułapki, `AdamTip` przez `nextTipIndex`), `GuessBar` (animowana szerokość absolutnego wypełnienia), `src/lib/share.ts` (`mechanicMessage`).
  - Zamknięcie diagnozy → `finishDiagnosis` w `src/app/index.tsx` → karta „Ostatnia diagnoza”. Ekran pod drawerem ma `importantForAccessibility="no-hide-descendants"`.
- **Ustalenia (nie sprawdzaj drugi raz):** GH 3.3 `usePanGesture` + `GestureDetector` z korzenia pakietu; `scheduleOnRN` z `react-native-worklets`; `AppText` przyjmuje `ref` (typ `TextRef`). Repo **nie ma konfiguracji Prettiera**: nie uruchamiaj go na istniejących plikach (styl: pojedyncze cudzysłowy, ~120 znaków, `bracketSameLine`). Zdjęcie `agm.jpg` zostaje jako poglądowe (decyzja autora, sesja 06).
- Emulator: Metro na 8082, `adb reverse tcp:8082 tcp:8082`, `adb shell am start -W -a android.intent.action.VIEW -d "exp://127.0.0.1:8082?__expo_disable_fab=1"`. Urządzenie w mobile-mcp: `Pixel_10`.

**Etap D (kolejność):**
1. Haptyka na OnePlus 8 Pro przez QR (ja testuję): otwarcie (light), odpowiedź / snap / wariant (selection), koszyk (success), „Tak, świeci” (warning). Zbierz moje uwagi.
2. Znane poprawki z sesji 07: w trybie serwisowym ramka „Skąd to wiemy” po „Tak, < 2 lata” dalej mówi „zakładamy oryginał”: ma odzwierciedlać korektę; fokus TalkBack nie wraca do wyzwalacza po zamknięciu (świadome uproszczenie → decyzja albo szybka poprawka).
3. Przegląd z mockami (zrzuty obok artboardów), duża czcionka systemowa, TalkBack na drawerze, „Ogranicz animacje” (ustawienie w emulatorze).
4. `DECISIONS.md`: D-032 (gest tylko na nagłówku drawera, rzut zamiast progu), D-033 (hooki GH 3), D-034 (SVG przez expo-image), D-035 (AsyncStorage tylko dla trybu) + decyzje sesji 06 (`Screen`/KeyboardAvoidingView, `nextStep` w danych, koszyk jako wskaźnik) + sesji 07 (wysokość drawera z `onLayout`, zamknięcie bez haptyki). `TIPS.md`: edge-to-edge a `useWindowDimensions`.

**Etap E:** usunięcie nieużywanych zależności szablonu (D-015) i obrazów szablonu (`react-logo*`, `expo-*`, `tutorial-web.png` itd., po sprawdzeniu `grep`), `npx expo-doctor`.

**Potem (etap 4 w `PLAN.md`):** README (teza, GIF, uruchomienie, decyzje, haptyka, dane symulowane, realny czas, co dalej, workflow z AI), nagranie 30–60 s z emulatora, `SUBMISSION.md`.

Każdy etap: `npx tsc --noEmit` + `npx expo lint` + `npm test` + zrzut z emulatora. Limit debugowania z `CLAUDE.md` obowiązuje. Commit po każdym działającym etapie, zawsze po mojej akceptacji.

Koryguj mnie, jeśli coś proponuję nieoptymalnie. Działamy sprawnie.
