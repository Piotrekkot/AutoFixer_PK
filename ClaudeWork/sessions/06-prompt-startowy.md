# Prompt startowy: sesja 06

Kontynuujemy zadanie rekrutacyjne Autofixer (aplikacja Expo dla kierowców). Sesja 05 zrobiła **etap A planu 03** (typy, dane JSON, logika, ewaluacje 36/36). Teraz **UI: ekran główny, wyszukiwarka, drawer**.

**Najpierw kontekst (krótko, 2–3 zdania potwierdzenia):**
- `CLAUDE.md`, `ClaudeWork/PLAN.md`, **`ClaudeWork/plans/03-ekrany-i-scenariusze.md`** (zaakceptowany plan; robimy etapy B, C, D, potem E), `ClaudeWork/CONCEPT.md` §4, §6, §11, §12, `ClaudeWork/DESIGN.md`.
- **Kod z sesji 05 (nie przepisuj, używaj):**
  - `src/types/domain.ts`, `src/types/diagnosis.ts` (kontrakt LLM),
  - `src/data/index.ts` (jedyne wejście do JSON: `vehicle`, `driveContext`, `labourRatePln`, `symptoms`, `repairs`, `parts`, `partCategories`, `orders`, `serviceRules`, `findSymptom`, `findRepair`),
  - `src/lib/`: `match.ts` (`matchInput`), `diagnosis.ts` (`diagnose`, `applyFollowUp`, `topCause`), `service.ts` (`serviceItems`, `serviceSummary`), `tips.ts` (`pickTipIndex`), `parts.ts` (`searchParts`, `reorderItems`, `TIER_LABEL`, `sortVariants`, `variantsByPrice`), `format.ts` (pl-PL, `labourFormula`), `haptics.ts` (`haptic('sheetOpen' | 'select' | 'snap' | 'addToCart' | 'doNotDrive')`), `storage.ts`, `app-state.ts` (reducer + `useAppState`),
  - `src/components/AppStateProvider.tsx` (jeszcze **niepodpięty** w `_layout.tsx`),
  - `evals/diagnosis.test.ts` (`npm test`).
- **Wzór wizualny:** canvas https://claude.ai/artifact/JLG7errgFXu4HebGrtPPQh (slug `8c5bcdb9-cb8f-43ba-9adf-b14de2b91776`). Pliki `project/Home.dc.html`, `HomeParts`, `PartsResults`, `Drawer`, `Drawer2`, `Korekta`, `HomeAfter`: czytaj przez `read_file` i trzymaj się ich odstępów, tekstów i hierarchii; wartości tylko z `src/constants/theme.ts`.

**Ustalenia z weryfikacji API (sesja 05, nie sprawdzaj drugi raz):**
- Gesture Handler 3.3: `Gesture.Pan()` jest `@deprecated` → **`usePanGesture`** (`onBegin/onActivate/onUpdate/onDeactivate/onFinalize`, `translationY`, `velocityY`) + `GestureDetector`; `GestureHandlerRootView` w `_layout.tsx`.
- `expo-image` renderuje SVG z `require()` → bez `react-native-svg`. Ikony liniowe jako małe `.svg` w `assets/svgs/line/` (ścieżki z mocków).
- Reanimated 4.7: `useReducedMotion`, `withSpring({ duration, dampingRatio })`, `LinearTransition`. Przed drawerem przeczytaj skill `expo:expo-animation`.
- Haptyka Android: `performAndroidHapticsAsync` (mapowanie już w `haptics.ts`).

**Zasoby do zrobienia na starcie etapu B:**
- Portret Adama i logo AF: pobierz z zasobów canvasu (`list_assets` / `read_asset`) do `assets/images/`.
- `assets/images/agm.png` (1448×1086) zmniejsz do ~800 px (jpg).

**Kolejność (plan 03):**
1. **Etap B:** `_layout.tsx` (GH root + `AppStateProvider` + Stack `index`, `search`), `src/app/index.tsx` zamiast podglądu tokenów (oba tryby, „Warto sprawdzić”, korekta przebiegu, karta „Ostatnia diagnoza”), `src/app/search.tsx` (wyniki), komponenty w `src/components/ui|home|parts`.
2. **Etap C:** `src/components/sheet/BottomSheet.tsx` (2 snapy: ~82% i pełny; gest na uchwycie + nagłówku; ✕ / tło / „wstecz”; fokus TalkBack; reduced motion) + `DiagnosisSheet.tsx` (etap 1: wykres przyczyn z przeliczeniem; etap 2: AGM, Zrób sam / Warsztat, pułapki, Wskazówka Adama, Share, koszyk; tryb serwisowy).
3. **Etap D:** haptyka na OnePlus 8 Pro przez QR (ja testuję), szlif z mockami, D-032…D-035 w `DECISIONS.md`.
4. **Etap E:** usunięcie nieużywanych zależności szablonu (D-015), `expo-doctor`.

Każdy etap: `npx tsc --noEmit` + `npx expo lint` + `npm test` + zrzut z emulatora Pixel_10 (mobile-mcp), przejście scenariusza §12. Limit debugowania z `CLAUDE.md` obowiązuje. Commit po każdym działającym etapie, zawsze po mojej akceptacji.

Koryguj mnie, jeśli coś proponuję nieoptymalnie. Działamy sprawnie.
