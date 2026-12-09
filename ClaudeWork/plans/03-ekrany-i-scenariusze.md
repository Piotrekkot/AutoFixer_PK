# Plan 03: Ekrany i scenariusze (dane → ekran główny → drawer → haptyka)

> Status: **W REALIZACJI**: etap A wykonany w sesji 05, etap B w sesji 06, etap C w sesji 07 (2026-12-09), etapy D–E w sesji 08. Plik powstał w plan mode z losową nazwą i dostał nazwę wg konwencji.

## Context
Styl i tokeny są gotowe (sesja 04: `theme.ts`, Host Grotesk, canvas z mockami). W `src/app/index.tsx` jest tylko tymczasowy podgląd tokenów. Teraz budujemy działającą aplikację, która przechodzi scenariusz demo z `CONCEPT.md` §12 (READY → pytanie o trójkąt → przeliczenie → 0 zł → AGM → Pokaż mechanikowi → Ostatnia diagnoza → czerwona kontrolka = „Nie jedź”). Wzór wizualny: 7 artboardów z canvasu (przeczytane: Home, HomeParts, PartsResults, Drawer, Drawer2, Korekta, HomeAfter). Odstępy, teksty i hierarchię biorę 1:1 z mocków, wartości tylko z `theme.ts`.

## Ustalenia z weryfikacji API (SDK 58, `node_modules`)
- **Gesture Handler 3.3:** `Gesture.Pan()` ma `@deprecated` → używam **`usePanGesture`** (hook API v3: `onBegin/onActivate/onUpdate/onDeactivate/onFinalize`, `translationY`, `velocityY`) + `GestureDetector`. `GestureHandlerRootView` w `_layout.tsx`.
- **Reanimated 4.7:** `withSpring({ duration, dampingRatio })` (już w `motion`), `useReducedMotion`, layout animations (`LinearTransition`, `FadeIn`). Przed drawerem czytam skill `expo:expo-animation`.
- **SVG:** `expo-image` renderuje SVG z `require()`, więc **bez `react-native-svg`**. Ikony liniowe (strzałka, ✕, koszyk, lupa, kategorie) jako małe pliki `.svg` w `assets/svgs/line/`, ze ścieżkami z mocków.
- **Zapamiętanie trybu:** `@react-native-async-storage/async-storage` 2.2.0 jest w Expo Go (`bundledNativeModules.json`) → `npx expo install`. Jedyna nowa zależność.
- **Share** i **BackHandler** z `react-native`. `predictiveBackGestureEnabled: false` już jest w `app.json`.

## Etap A: typy, dane, logika (bez JSX) → commit
**`src/types/`** (`domain.ts`, `diagnosis.ts`): opisane jako schemat structured output LLM (D-027), komentarz „JSON → LLM to zmiana źródła danych, nie UI”.
- `Vehicle` (marka, model, silnik, rok, VIN, `mileage: { km, estimated, source }`), `Order`, `Urgency = 'ok' | 'soon' | 'stop'`.
- `Symptom` (id, etykieta, `keywords[]`, `months[]` do chipów sezonowych, `urgency`, `causes[]`, `followUp?`, `checkFirst?`, `repairId?`).
- `Cause` (id, etykieta, `probability`, `why`), `FollowUp` (pytanie, odpowiedzi z nowymi `probabilities` i opcjonalną `urgency`).
- `Repair` (`diy: { minutes, tools, difficulty }`, `labourHours`, `workshopRecommended`, `pitfalls[]`, `safetyNote?`, `warrantyNote?`, `tips[]` = Wskazówki Adama, `partCategory`).
- `Part` + `PartVariant` (tier, cena, OE, dostawa, `fitsVehicle: true` = pewność katalogowa), `ServiceRule` (wiek lub km, interwał, koszt, `assumption` = „Skąd to wiemy”).
- `Diagnosis` = **wyjście** (to, co zwróciłby LLM): `symptomId`, `urgency`, `causes` (posortowane, suma 100), `answeredFollowUp?`, `checkFirst`, `repairId?`, `showCart: boolean`.

**`src/data/*.json`:** `vehicle.json` (Auris + kontekst „grudzień, −8°C, dziś 2026-12-09”), `symptoms.json` (READY, Parują szyby, Zgrzyt przy hamowaniu, Świeci kontrolka z pytaniem o kolor), `repairs.json` (akumulator AGM, filtr kabinowy, tarcze, „warsztat: układ HV”), `parts.json` (AGM 3 warianty, filtr kabinowy, pióra 3 warianty, tarcze), `orders.json` (filtr 10.2025, pióra 11.2024, olej), `service.json` (akumulator, filtr baterii HV, tylne tarcze, olej, płyn hamulcowy). **Bez prawdziwych marek** (nazwy opisowe: „AGM 45 Ah, 12 V”), ceny i numery OE oznaczone jako przykładowe.

**`src/lib/`** (czyste funkcje, testowalne):
- `match.ts`: `matchInput(text)` → `{ kind: 'symptom' | 'part' | 'none' }`: normalizacja (małe litery, bez polskich znaków), słowa kluczowe + potoczne opisy („nie chce ruszyć rano”), literówki (odległość Levenshteina ≤ 1 dla słów ≥ 5 liter). Nazwa części → wyniki wyszukiwania.
- `diagnosis.ts`: `diagnose(symptom, answer?)`, `applyFollowUp` (normalizacja do 100), pilność z danych (czerwona = `stop` deterministycznie), `showCart = urgency !== 'stop'`.
- `service.ts`: `serviceItems(vehicle, mileageKm, today)` → status/kolejność/„dlaczego”, nagłówek „Najbliższe 3 mies.: … ~X–Y zł”. Korekta przebiegu zmienia wynik (np. olej i tarcze z „OK” na „Wkrótce”).
- `tips.ts`: `pickTip(tips, lastIndex)`: losowo, bez powtórzeń pod rząd.
- `parts.ts`: `searchParts(query | category)`, `reorderItems(orders)`.
- `format.ts`: `Intl` pl-PL (km, zł, %, data „dziś, 7:42”).
- `haptics.ts`: `haptic(kind: HapticKind)` wg `theme.haptics`; na Androidzie `performAndroidHapticsAsync` (enum sprawdzę w typach), iOS: `selectionAsync` / `impactAsync` / `notificationAsync`.
- `storage.ts`: `loadMode` / `saveMode` (AsyncStorage, błąd = tryb domyślny).

**`src/hooks/useAppState.tsx`:** Context + `useReducer`: tryb, przebieg (potwierdzony / poprawiony), ostatnia diagnoza, licznik koszyka, odpowiedzi serwisowe („Wymieniałeś go już?”). Bez trwałości poza trybem (demo zawsze startuje czysto).

## Etap B: ekran główny + wyszukiwarka → commit
- `src/app/_layout.tsx`: `GestureHandlerRootView`, `AppStateProvider`, Stack (`index`, `search`).
- `src/app/index.tsx` (zastępuje podgląd tokenów): nagłówek (logo AF + koszyk z licznikiem), karta auta, `ModeSwitch`, potem tryb:
  - **„Coś się dzieje”** (Home / HomeAfter): karta „Ostatnia diagnoza” (gdy jest: pewność „szkicowa”, „Okazało się…? Tak / Coś innego”, „Wróć do diagnozy”); H1 „Co się dzieje z autem?” (po diagnozie: „Coś jeszcze się dzieje?”); linia Adama; pole + przycisk; chipy „Częste w grudniu · −8°C”; „Warto sprawdzić” (3 pozycje + „Pokaż wszystkie (5)”, `LinearTransition` przy zmianie kolejności); karta „Przebieg ~168 400 km. Zgadza się?” (Tak → znika z potwierdzeniem; Popraw → pole liczbowe + Zapisz → przeliczenie listy, ogłoszenie dla TalkBack).
  - Brak dopasowania tekstu: „Nie jestem pewien. Wybierz najbliższy objaw” (live region) pod polem.
  - **„Szukam części”** (HomeParts): H1, znacznik „Dopasowane po VIN”, pole, „Kup ponownie” (Do koszyka → success + licznik), kategorie 3×2, karta Adama „Opisz objaw” (przełącza tryb).
- `src/app/search.tsx` (PartsResults): wstecz + pole, pasek „Wszystkie pasują… po VIN”, filtry (Komplet / Przód / Tył), karty wyników (polecany = główna akcja pomarańczowa), wskazówka Adama.
- Komponenty: `src/components/ui/` (`Button`, `Chip`, `SegmentedControl`, `Card`, `PressableScale` ze skalą 0.97, `Icon` = expo-image SVG, `StatusLabel` = kolor + ikona + tekst) oraz `src/components/home/`, `src/components/parts/`.
- **Zasoby:** portret Adama i logo AF pobieram z zasobów canvasu (`read_asset`) do `assets/images/`; `agm.png` zmniejszam do ~800 px (jpg) dostępnym narzędziem (Python/PIL lub `sharp`); ilustracje z `assets/svgs/autofixer/`.

## Etap C: drawer + diagnoza → commit
**`src/components/sheet/BottomSheet.tsx`** (ogólny, D-006):
- Dwa snapy: **snap 1 ≈ 82% wysokości ekranu** (diagnoza), **snap 2 = pełna wysokość** pod safe area. Sprężyna `motion.spring.sheet`, haptyka `snap` po dojściu do snapu.
- **Gest przeciągania na uchwycie + nagłówku** (nie na całej treści), bo treść to `ScrollView`. Zamyka przeciągnięcie w dół o >25% wysokości albo z prędkością >800. Alternatywy: ✕, tap w tło, „wstecz” (`BackHandler`). Decyzja do `DECISIONS.md`.
- Dostępność: tło `importantForAccessibility="no-hide-descendants"` gdy otwarty, fokus na tytuł po otwarciu (`AccessibilityInfo.sendAccessibilityEvent(ref, 'focus')`), powrót fokusu do wyzwalacza po zamknięciu; `accessibilityViewIsModal`.
- Reduced motion: zamiast sprężyny `withTiming` z fade (`motion.duration.fade`), bez staggera.

**`DiagnosisSheet.tsx`** (treść), etapy jak w mockach:
- **Etap 1** (Drawer): tytuł, znacznik „Diagnoza AI · przypuszczenie, niewiążąca” (przerywany), skeleton „Adam analizuje…” (~600 ms), `UrgencyBanner` przy `stop`, **`CauseChart`** (słupki `certainty.guess`, szerokość animowana 280 ms, `accessibilityLabel` z %, linia „Dlaczego”), `FollowUpQuestion` (selection; „Tak” → warning + baner „Nie jedź i nie naprawiaj sam”, brak koszyka, przycisk „Znajdź warsztat albo pomoc drogową”), „Sprawdź najpierw (0 zł)”, przycisk „Jeśli trzeba wymienić” → snap 2.
- **Etap 2** (Drawer2, na pełnej wysokości treść zmienia się na „Jeśli trzeba wymienić”, nad nią linia „Nie zapala się READY · akumulator ~85%”; przeciągnięcie w dół wraca do etapu 1): nota AGM, `VariantPicker` (3 warianty), karta części z **„Pasuje do Twojego auta ✓”** (`certainty.certain`, tap rozwija „sprawdzone po VIN”) + zdjęcie „poglądowe”, „Zrób sam / Warsztat” (wzór robocizny liczony z `labourHours` × stawki), „Zanim zaczniesz” (pułapki), nota o gwarancji, **„Wskazówka Adama”** (`pickTip` przy każdym otwarciu), stopka: „Pokaż mechanikowi” (`Share`: objaw, odpowiedź, VIN, OE) + „Dodaj do koszyka” (success).
- **Tryb serwisowy** (Korekta, z „Warto sprawdzić”): blok „Skąd to wiemy (założenie)” + „Wymieniałeś go już? < 2 lata / dawniej / nie wiem” (zmienia status pozycji na liście), wykres zużycia (wiek vs typowa żywotność), „Sprawdź najpierw (0 zł)”, „Jeśli trzeba wymienić” → ten sam etap 2.
- Zamknięcie diagnozy zapisuje „Ostatnią diagnozę” w stanie → karta na ekranie głównym.

## Etap D: haptyka na telefonie + szlif → commit
- Test na OnePlus 8 Pro przez QR (autor): otwarcie (light), chip / odpowiedź / snap (selection), koszyk (success), „Nie jedź” (warning).
- Przegląd z mockami (zrzuty z emulatora obok artboardów), duża czcionka systemowa, TalkBack na drawerze, reduced motion.
- `PLAN.md`, `DECISIONS.md` (D-032: gest tylko na nagłówku drawera; D-033: hooki GH 3; D-034: SVG przez expo-image; D-035: AsyncStorage tylko dla trybu), `TIPS.md`.

## Etap E (jeśli starczy czasu) → commit
- `evals/` (D-027): ~15 złotych przypadków `matchInput` → objaw/przyczyna/pilność + niezmienniki (czerwona ⇒ brak koszyka, `workshopRecommended` ⇒ brak DIY jako głównej opcji, suma = 100 po `applyFollowUp`, `pickTip` bez powtórzeń). `npm test`.
- Usunięcie zależności szablonu z D-015 (`@expo/ui`, `expo-glass-effect`, `expo-symbols`, `expo-web-browser`, `expo-device`, jeśli nieużywane) i obrazów szablonu; `expo-doctor`.

## Weryfikacja (każdy etap)
- `npx tsc --noEmit`, `npx expo lint`; od etapu A szybki `npm test` na logice (dymny).
- Emulator Pixel_10 przez mobile-mcp: zrzut każdego stanu i porównanie z artboardem; przejście scenariusza §12 klikami (chip → „Nie” → snap 2 → Share → zamknięcie → karta → „Świeci kontrolka” → czerwona).
- Limit debugowania: 10 min / 3 próby na problem, z `date` na starcie.
- Commit po każdym etapie **tylko po akceptacji autora** (lista plików + skrót + komunikat).
