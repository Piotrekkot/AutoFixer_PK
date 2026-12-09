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
- Uwaga: numeracja decyzji z `plans/01-koncepcja-v2.md` przesuwa się o 1 (zaczyna od D-013).

### D-006 🟡 Drawer: `@gorhom/bottom-sheet` vs własny na Reanimated + Gesture Handler
- **Za gorhom:** gotowe gesty, snap points, backdrop, dobrze przetestowane; szybciej.
- **Za własnym:** pełna kontrola nad „feelingiem” sprężyny, a w kodzie widać umiejętności.
- **Do decyzji w Etapie 1.** Wstępna rekomendacja: gorhom (oszczędność czasu przy limicie 2 h), z własną konfiguracją sprężyny i animacjami zawartości.

### D-007 🟡 Wykres: `react-native-svg` + Reanimated (własny) vs `victory-native` (Skia)
- Wstępna rekomendacja: prosty własny wykres na SVG (słupki/łuk), animowany Reanimatedem. Mniej zależności, pełna kontrola nad stylem.
