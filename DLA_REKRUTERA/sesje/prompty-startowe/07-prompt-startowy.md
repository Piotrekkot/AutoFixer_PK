# Prompt startowy: sesja 07

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). Sesja 05 zrobiła **etap A planu 03** (typy, dane, logika, ewaluacje 36/36), sesja 06 **etap B** (ekran główny w obu trybach, wyszukiwarka części, zestaw komponentów UI). Teraz **etap C: drawer z diagnozą**, potem D i E.

**Najpierw kontekst (krótko, 2–3 zdania potwierdzenia):**
- `CLAUDE.md`, `ClaudeWork/PLAN.md`, **`ClaudeWork/plans/03-ekrany-i-scenariusze.md`** (etap C, D, E), `ClaudeWork/CONCEPT.md` §6, §7, §11, §12, `ClaudeWork/DESIGN.md`, `ClaudeWork/TIPS.md` (sekcja „Expo Go i emulator”).
- **Kod gotowy (nie przepisuj, używaj):**
  - logika i dane z sesji 05: `src/lib/*` (`diagnose`, `applyFollowUp`, `topCause`, `serviceItems`, `pickTipIndex`, `labourFormula`, `variantsByPrice`, `haptic(...)`, `useAppState` z akcjami `answer`, `finishDiagnosis`, `setReplaced`, `addToCart`), `src/data/index.ts`, `src/types/*`;
  - UI z sesji 06: `src/components/ui/` (`AppText`, `Button`, `IconButton`, `Chip`, `Card`, `PressableScale`, `Icon` + `Illustration` (SVG przez `expo-image` z `tintColor`), `StatusIcon`, `VinBadge`, `AdamAvatar`, `InputRow`, `Screen`), `src/components/home/*`, `src/components/parts/*` (`AddToCartButton`, `AdamNote`);
  - **punkt podpięcia drawera:** `src/app/index.tsx` ma `const [, setSheet] = useState<SheetRequest | null>(null)`, a `SymptomMode` już wywołuje `onOpen({ kind: 'diagnosis' | 'service', ... })` (typ w `src/types/sheet.ts`). Chipy, tekst objawu, „Warto sprawdzić” i „Wróć do diagnozy” są podpięte.
  - zasoby: `assets/images/agm.jpg` (zdjęcie poglądowe, decyzja autora), ikony `close`, `share`, `check`, `status-*` w `assets/svgs/line/`, ilustracje w `assets/svgs/autofixer/`.
- **Wzór wizualny:** canvas https://claude.ai/artifact/JLG7errgFXu4HebGrtPPQh (slug `8c5bcdb9-cb8f-43ba-9adf-b14de2b91776`). Do etapu C przeczytaj `project/Drawer.dc.html`, `Drawer2.dc.html`, `Korekta.dc.html` (`read_file`). Wartości tylko z `src/constants/theme.ts`.

**Ustalenia (nie sprawdzaj drugi raz):**
- Gesture Handler 3.3: **`usePanGesture`** + `GestureDetector` (nie `Gesture.Pan()`); `GestureHandlerRootView` już jest w `_layout.tsx`.
- Reanimated 4.7: `useReducedMotion`, `withSpring({ duration, dampingRatio })`, `LinearTransition`. **Przed drawerem przeczytaj skill `expo:expo-animation`.**
- Haptyka: `haptic('sheetOpen' | 'select' | 'snap' | 'addToCart' | 'doNotDrive')`. Chip otwierający drawer: tylko `sheetOpen` (bez podwójnej haptyki).
- Edge-to-edge: klawiatura nie zmienia okna (rozwiązane w `Screen`); drawer potrzebuje własnego safe area (`useSafeAreaInsets`).
- Emulator: Metro na 8082 (8081 zajęty starym procesem), `adb reverse tcp:8082 tcp:8082`, otwieranie `exp://127.0.0.1:8082?__expo_disable_fab=1` przez `adb shell am start -W -a android.intent.action.VIEW -d ...`. Urządzenie w mobile-mcp: `Pixel_10`.

**Kolejność (plan 03):**
1. **Etap C:** `src/components/sheet/BottomSheet.tsx` (2 snapy: ~82% i pełny; gest na uchwycie + nagłówku; ✕ / tło / „wstecz” przez `BackHandler`; fokus TalkBack; reduced motion) + `DiagnosisSheet.tsx` (etap 1: wykres przyczyn z przeliczeniem po odpowiedzi; etap 2: AGM, warianty, „Pasuje do Twojego auta ✓”, Zrób sam / Warsztat ze wzorem robocizny, pułapki, gwarancja, Wskazówka Adama, Share, koszyk; `stop` = baner „Nie jedź”, bez koszyka; tryb serwisowy z „Skąd to wiemy / Wymieniałeś go już?”). Zamknięcie diagnozy → `finishDiagnosis` → karta „Ostatnia diagnoza”.
2. **Etap D:** haptyka na OnePlus 8 Pro przez QR (ja testuję), szlif z mockami, D-032…D-035 w `DECISIONS.md` (+ decyzje sesji 06: `Screen`/KeyboardAvoidingView, `nextStep` w danych, koszyk jako wskaźnik).
3. **Etap E:** usunięcie nieużywanych zależności szablonu (D-015) i obrazów szablonu, `expo-doctor`.

Każdy etap: `npx tsc --noEmit` + `npx expo lint` + `npm test` + zrzut z emulatora i przejście scenariusza §12. Limit debugowania z `CLAUDE.md` obowiązuje. Commit po każdym działającym etapie, zawsze po mojej akceptacji.

Koryguj mnie, jeśli coś proponuję nieoptymalnie. Działamy sprawnie.
