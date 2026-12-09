# Dziennik decyzji

Format: krótko, co, dlaczego i jaka alternatywa została odrzucona. Status: ✅ przyjęta, 🟡 propozycja (do potwierdzenia), ❌ odrzucona.

---

### D-001 ✅ Expo SDK 58 + expo-router + TypeScript (szablon `create-expo-app`)
- **Dlaczego:** wymóg zadania, a do tego stack firmy (React Native / Expo). Szablon ma już Reanimated 4, Gesture Handler i Safe Area.
- **Konsekwencja:** szablon demo (zakładki, ekran explore) do usunięcia. Zostaje jeden ekran główny.

### D-002 ✅ Uruchamianie przez **Expo Go**, bez development builda
- **Dlaczego:** zadanie wymaga `npx expo start`. Expo Go nie wymaga kompilacji natywnej (Gradle/JDK), więc recenzent uruchomi projekt najprościej.
- **Konsekwencja:** używamy tylko bibliotek dostępnych w Expo Go (reanimated, gesture-handler, expo-haptics, react-native-svg, expo-image, @gorhom/bottom-sheet (czysty JS)). Przed instalacją każdej biblioteki weryfikujemy kompatybilność z SDK 58.
- **Odrzucone:** `npx expo run:android` (wymaga JDK 17+; na PATH jest Java 1.8, poza tym nic nam to nie daje).

### D-003 ✅ Platforma docelowa: Android (emulator Pixel_10)
- **Dlaczego:** praca na Windowsie, bez dostępu do symulatora iOS. Kod pisany cross-platform, ale testowany i nagrywany na Androidzie.

### D-004 ✅ Publiczne repo GitHub `AutoFixer_PK`, **cały proces w repo** (zmienione w sesji 01)
- **Dlaczego:** wymóg oddania (link do repo), a rekruter ocenia pracę z AI. Pierwotnie `ClaudeWork/start/` (mail, oferta) był w `.gitignore`. Autor zdecydował, że trafia do repo: ogłoszenie jest publiczne, a treść maila i tak jest w eksporcie sesji. Do repo trafia też snapshot pamięci Claude (`ClaudeWork/claude-memory/`).

### D-005 ✅ Dokumentacja robocza po polsku
- **Dlaczego:** firma i rekruterzy polscy. README można rozważyć dwujęzyczne (wymóg: dobra komunikacja PL/EN).

### D-008 ✅ Jedna gałąź `master`, bez PR-ów
- **Dlaczego:** brak środowisk i wersji, bo to prototyp na 2 h. Gałęzie i PR-y to narzut bez wartości. Historia commitów i tak pokazuje proces.

### D-009 ✅ Twardy limit debugowania: ~10 min lub 3 próby na problem
- **Dlaczego:** budżet 2 h. Po limicie Claude przerywa i pyta: dalej / obejście / wycinamy. Szczegóły w `CLAUDE.md`.

### D-010 ✅ Projektowanie wg WCAG 2.2 AA + zasad z `DESIGN.md`
- **Dlaczego:** „smak i detale” to kryterium oceny, a dostępność jest jego częścią. Świadome odstępstwo: blokada orientacji pionowej (prototyp).

### D-011 ✅ Research przed koncepcją
- **Dlaczego:** pomysł na ekran ma wynikać z potrzeb kierowcy i strategii Autofixera, nie z intuicji. Wyniki w `RESEARCH.md`.

### D-012 ✅ Commit i push tylko po ręcznej akceptacji autora
- **Dlaczego:** autor przegląda każdy plik przed wejściem do publicznego repo. Claude proponuje commit (lista plików, skrót, komunikat) i czeka na „tak”.
- Uwaga: decyzje z `plans/01-koncepcja-v2.md` dostaną **kolejne wolne numery** przy wykonaniu planu (sesja 02 zajęła D-013…D-016).

### D-006 ✅ Drawer: **własny** na Reanimated + Gesture Handler, nie `@gorhom/bottom-sheet` (sesja 02)
- **Za gorhom:** gotowe gesty, snap points, backdrop; szybciej na start.
- **Za własnym:** pełna kontrola nad „feelingiem” sprężyny, a w kodzie widać umiejętności.
- **Weryfikacja (sesja 02):** gorhom 5.2.14 (maj 2026) deklaruje peer `gesture-handler >=2.16.1`, `reanimated >=3.16 || >=4`. README nadal mówi o Reanimated v3 / GH v2. GH 3.3 zachowuje stare API (`Gesture.Pan()` + `GestureDetector` przyjmuje legacy propsy), więc na poziomie API powinno działać. **Otwarte bugi z Reanimated 4:** #2785 (Reanimated ≥ 4.6: ostrzeżenia z 28 hooków; mamy 4.7.1) i #2799 (sprężyna „chodzi” ~200 ms po zatrzymaniu).
- **Decyzja (sesja 02, zaakceptowana przez autora): własny sheet** (Reanimated 4 + GH 3, 2 snapy, backdrop, `BackHandler`, reduced motion). Powody: brak ryzyka zależności, spokojny ruch to rdzeń konceptu, czysta konsola na nagraniu. Koszt: ok. 150–200 linii i ~20 min więcej. Fallback: 10-min spike gorhom w Expo Go.

### D-007 ✅ Wykres: **własny na animowanych `View`**, nie `victory-native` (sesja 02)
- **Weryfikacja:** `victory-native` (XL) wymaga pakietu `react-native-skia@^2.15.5` (przemianowany), a SDK 58 / Expo Go wspiera `@shopify/react-native-skia` 2.14.0. To niezgodność, więc **odrzucone**.
- **Decyzja:** słupki „Możliwe przyczyny” jako zwykłe `View` animowane Reanimatedem (szerokość/scaleX), bez nowej zależności. To prosty wykres, w pełni dostępny (tekstowe %), łatwy do „płynnego przeliczenia”. `react-native-svg` (15.16.0, jest w Expo Go) dokładamy tylko, jeśli styl będzie wymagał łuku/wskaźnika.

### D-013 ✅ Audyt setupu: poprawki środowiska (sesja 02)
- `react-native` 0.88.2 → **0.88.1** (`npx expo install --fix`), bo tak oczekuje SDK 58. Po zmianie `expo-doctor` daje 20/20.
- `npx expo lint` przy pierwszym uruchomieniu sam dodał `eslint` + `eslint-config-expo` i utworzył `eslint.config.js`. Zostawiamy: to standardowa konfiguracja Expo.
- `npx tsc --noEmit` na świeżym klonie pada na importach CSS, dopóki `expo start` nie wygeneruje `expo-env.d.ts` (plik jest w `.gitignore`). To nie jest błąd kodu. Pliki webowe szablonu i tak wylecą przy czyszczeniu. W README: najpierw `npx expo start`, potem `tsc`.
- Szablon uruchamia się w **Expo Go 58.0.6** na emulatorze Pixel_10 (Android 17). Wersja Expo Go pasuje do SDK 58.

### D-014 ✅ Zgodność z Expo Go zweryfikowana w binarce, nie tylko w docs
- Strona `expo-haptics` w docs SDK 58 nie ma oznaczenia „Included in Expo Go”. Sprawdzone w APK Expo Go 58.0.6 z emulatora: zawiera natywne moduły **haptics, svg, sharing, reanimated**. Gesture Handler, expo-image i Skia mają oznaczenie w docs.
- Źródło prawdy o wersjach: `node_modules/expo/bundledNativeModules.json` + `npx expo install`.

### D-015 ✅ Zależności pod koncepcję (sesja 02, zainstalowane)
| Potrzeba | Wybór | Status w SDK 58 / Expo Go | Instalacja |
|---|---|---|---|
| Haptyka | `expo-haptics` ~58.0.8 | w Expo Go (APK) | `npx expo install expo-haptics` |
| Drawer | własny (D-006) | Reanimated 4.7.1 + GH 3.3: już są | — |
| Wykres | własny na `View` (D-007) | — | — |
| Obraz | `expo-image` ~58.0.19 | już jest; obsługuje `require()` | — |
| „Pokaż mechanikowi” | `Share` z `react-native` | wbudowane; `expo-sharing` dzieli się tylko plikami, więc odrzucone | — |
| Ewaluacje | `jest-expo` ~58.0.16 + `jest` ~30.5 + `@types/jest` 30 | SDK 58 wymaga Jest 30; test dymny przeszedł | `npx expo install jest-expo jest @types/jest -- --dev`, ale **na Windowsie** `--` ginie i pakiety lądują w `dependencies`: przeniesione ręcznie do `devDependencies`. `package.json`: `"jest": {"preset": "jest-expo"}`, `"test": "jest"`; `tsconfig`: `"types": ["jest"]` |
| Testy komponentów | `@testing-library/react-native` | niepotrzebne: ewaluacje testują czystą logikę z `src/lib` | — |
| Reduced motion | `useReducedMotion` / `ReduceMotion` z Reanimated | do potwierdzenia w docs przy implementacji | — |
| Fonty | `expo-font` (jest) + ew. `@expo-google-fonts/*` | decyzja po sesji stylów | — |
- **Do usunięcia przy czyszczeniu szablonu** (jeśli nic ich nie użyje): `@expo/ui`, `expo-glass-effect`, `expo-symbols`, `expo-web-browser`, `expo-device`.

### D-016 ✅ Narzędzia pracy z AI (sesja 02, wdrożone)
- **Uruchamiać Claude Code z `C:\Autofixer\AutoFixer_PK`** (root repo). Sesja 02 ruszyła z `C:\Autofixer`, więc `AutoFixer_PK/.claude/settings.json` nie był ładowany.
- **Plugin `expo@claude-plugins-official`:** był „enabled”, ale **niezainstalowany**. Daje skille `expo-animation` (Reanimated/GH/haptyka), `expo-design-system`, `expo-native-ui`, `expo-router` i inne, a także zdalny Expo MCP (wymaga konta Expo; wyszukiwanie w docs i symulatory w chmurze są płatne).
- **`mobile-mcp`** (mobile-next): podgląd, zrzuty i tapnięcia w emulatorze Androida przez adb. Pozwala Claude samemu weryfikować UI.
- **Ustawienia projektu:** `plansDirectory: ./ClaudeWork/plans`, allowlista komend tylko do odczytu i weryfikacji, `ask` dla `git commit` i `git push` (`deny` zablokowałby też push po akceptacji), a typecheck w hooku `Stop` (nie po każdej edycji).
- **Wdrożenie:**
  - plugin expo 1.13.9 (scope: project);
  - `.mcp.json` z `mobile-mcp@1.0.21`: wersja przypięta, nie `@latest`, przez `cmd /c npx` (Windows). Sprawdzone: serwer widzi emulator Pixel_10;
  - `.claude/settings.json`: `plansDirectory`, allowlista, `ask` dla commit/push, hook `.claude/hooks/typecheck-on-stop.js` (`tsc` tylko przy niezacommitowanych zmianach `.ts`/`.tsx`, ok. 4 s; przetestowane 3 scenariusze);
  - `.claude/settings.local.json` w `.gitignore`.
- **Testy haptyki:** fizyczny OnePlus 8 Pro przez Expo Go (QR z `npx expo start`), bo emulator nie wibruje.
- **Do sprawdzenia w sesji 03:** czy `plansDirectory` z ustawień projektu działa (pierwszy plan) i czy pamięć Claude jest widoczna po starcie z rootu repo.
