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
| Fonty | `@expo-google-fonts/host-grotesk` 0.4.1 (400/600/800, osobna rodzina na wagę) + `useFonts` z `expo-font` (działa w Expo Go) | zainstalowane w sesji 04 (D-029) | `npx expo install @expo-google-fonts/host-grotesk` |
- **Do usunięcia przy czyszczeniu szablonu** (jeśli nic ich nie użyje): `@expo/ui`, `expo-glass-effect`, `expo-symbols`, `expo-web-browser`, `expo-device`.

### D-016 ✅ Narzędzia pracy z AI (sesja 02, wdrożone)
- **Sesje startują z `C:\Autofixer`** (katalog nad repo). Claude Code ładuje ustawienia stamtąd, więc reguły muszą być w `C:\Autofixer\.claude\settings.json`.
- **Commit i push tylko przez okno akceptacji** (jak w trybie manual), także w trybie auto: reguły `ask` dla `git commit` / `git push` w `C:\Autofixer\.claude\settings.json`. Zgoda w czacie nie wystarcza. Commit `e2c2215` przeszedł bez okna, bo reguła była tylko w ustawieniach repo, które się nie ładowały.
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
- **Sesja 03 (weryfikacja):** sesja startuje z **rootu repo** (`C:\Autofixer\AutoFixer_PK`). Ładują się ustawienia repo: skille pluginu expo widoczne (`expo:expo-animation` i in.), narzędzia `mobile-mcp` dostępne (`enabledMcpjsonServers`), Expo MCP połączony. Pamięć Claude dla nowej ścieżki była pusta, więc przywrócona ze snapshotu `ClaudeWork/claude-memory/`. Emulator był wyłączony, więc zrzut przez MCP przy następnym uruchomieniu. `plansDirectory` niesprawdzony w sesji 03. **Sesja 04: działa**: plan mode od razu tworzy plik w `ClaudeWork/plans/`, ale z losową nazwą (np. `starry-roaming-tarjan-….md`); po akceptacji zmieniamy ją na `NN-nazwa.md`. Hook `Stop` i reguły `ask` są w `.claude/settings.json` repo (do potwierdzenia przez `/hooks`).

---

## Koncepcja v2 (plan 01, wykonany w sesji 03)

### D-017 ✅ Intencja na górze ekranu, nie dashboard
- **Dlaczego:** kierowca otwiera aplikację, bo coś się dzieje. Pierwsze jest pytanie „Co się dzieje z autem?” (pole + chipy sezonowe), serwis jest drugorzędny („Warto sprawdzić”, maks. 3 pozycje).
- **Odrzucone:** health score / dashboard stanu auta (szum, fałszywa precyzja).

### D-018 ✅ Zero obowiązków: stan wnioskowany z danych, użytkownik tylko koryguje
- **Dlaczego:** nikt nie odhacza wymian. Stan z historii zamówień, przeglądu i średniego przebiegu (oznaczony „~”). Korekty: „Przebieg … Zgadza się?”, „To się nie zgadza”, jednorazowe „Okazało się, że…”.
- **Odrzucone:** ręczne „Zrobione” (pierwszy szkic).

### D-019 ✅ Bezpieczeństwo decydują dane, nie AI
- Pilność z kuratorowanej definicji objawu (`ok / wkrótce / nie jedź`), na poziomie naprawy `workshopRecommended`, `pitfalls[]`, `safetyNote`. Czerwona kontrolka deterministycznie daje „nie jedź” i brak koszyka. Zawsze znacznik „Diagnoza AI” + stopka.

### D-020 ✅ Adam: istniejący asystent Autofixera, bez maskotki
- Głos + podpis w drawerze i stopce. Spójność z marką, bez kosztu ilustracji.

### D-021 ✅ Losowość tylko we „Wskazówce Adama”
- Wymóg „losowego tekstu” spełniony tam, gdzie nie szkodzi. Losowa diagnoza zabiłaby zaufanie.

### D-022 ✅ Pole tekstowe symulowane (lokalne słowa kluczowe)
- Brak dopasowania → „Nie jestem pewien. Wybierz najbliższy objaw”. Skeleton „Adam analizuje…”. README wprost: odpowiedzi i dane (ceny, numery) przykładowe.
- **Odrzucone:** czat wieloturowy (koszt czasu, bez backendu i tak udawany).

### D-023 ✅ Dwie pewności rozróżnione formą
- „Pasuje do Twojego auta ✓” (pewność katalogowa po VIN) w stylu pełnym; przyczyny AI w stylu „szkicowym” (np. przerywana linia) z linią „dlaczego tak sądzę”. Konkretna forma w sesji stylów.

### D-024 ✅ „Nic nie kupuj” jest poprawną odpowiedzią
- Najpierw „Sprawdź najpierw (0 zł)”, snap 2 („Jeśli trzeba wymienić”) dopiero potem. Przy „nie jedź” zamiast koszyka „Znajdź warsztat / pomoc drogowa”.

### D-025 ✅ Auto demo: Toyota Auris II 1.8 Hybrid (2015), ~168 400 km
- Popularna hybryda w wieku pogwarancyjnym, scenariusz zimowy „Nie zapala się READY” (akumulator 12 V) daje pełne spektrum: 0 zł / zrób sam (AGM) / nigdy sam (wysokie napięcie). Szczegóły: `RESEARCH.md` sekcja 8.
- **Odrzucone:** Astra/Golf (najczęstsze w imporcie, ale oczywiste i bez wątku „sprawdź za 0 zł”).

### D-026 ✅ Bez „ile zaoszczędzisz”, robocizna jako jawny wzór
- „0,5 h normy × 150–250 zł/h ≈ 75–125 zł, orientacyjnie”. Kwota oszczędności byłaby fałszywą precyzją i brzmi sprzedażowo. Bez znacznika VIN w pasku auta.

### D-027 ✅ Dowód inżynierski: ewaluacje + kontrakt LLM
- `evals/` (~15 złotych przypadków + niezmienniki bezpieczeństwa) w `npm test`, typy jako schemat structured output, `src/lib/adam-tools.ts` (sygnatury narzędzi), `analytics.ts` no-op + lejek w README, przełącznik scenariuszy w `__DEV__`.
- **Dlaczego:** oferta wymienia ewaluacje; „JSON → LLM to zmiana źródła danych, nie UI”.

### D-028 ✅ Zakres: najlepszy produkt, nie cięcie pod 2 h
- Decyzja autora. README podaje realny czas i jedno zdanie dlaczego. Limit debugowania (D-009) zostaje.

---

## Kierunek wizualny (plan 02, sesja 04)

### D-029 ✅ Styl: baza Autofixer, prompt autora jako „look”, z korektami
- **Źródło:** kolory, promienie i cienie wyciągnięte z CSS pl.autofixer.com (granat `#1b2431`, pomarańcz `#ea580c`, tło `#f0f4f8`, rogi 8, granatowe cienie). Z `design/designprompt.md`: Host Grotesk, jedno tło, uniesione karty, akcent tylko na głównej akcji.
- **Decyzje autora:** jasne tło jak sklep (zamiast ciemnej zieleni z promptu), font Host Grotesk (zamiast Montserrat AF), logo AF i portret Adama w UI.
- **Korekty promptu (WCAG):** przycisk `#c2410c` zamiast `#ea580c` (biały 5,18:1 vs 3,56:1), zieleń pewności `#047857` zamiast mięty `#3fe0c5`, display 34 px zamiast 90 px (skala telefonu).
- **Ikony:** zestaw SVG od autora (SVG Repo, styl „flat circle”) przekolorowany do palety skryptem `scripts/recolor-icons.js` → `assets/svgs/autofixer/`. Reguła: ilustracja = znaczenie/stan (32–52 px), ikona liniowa = akcja. **Licencję ikon sprawdza autor** (ew. atrybucja w README).
- **Mocki:** canvas „Autofixer: kierunek wizualny (mocki)” (prywatny artefakt, link nieudostępniany; 9 artboardów, drawer klikalny). Eksport do repo: `ClaudeWork/design/mocki-sesja-04.pdf`.
- **Odrzucone:** paleta z promptu (słabe skojarzenie z AF), Montserrat (szeroki, słabszy w małych rozmiarach).

### D-030 ✅ Forma dwóch pewności (realizacja D-023)
- **Przypuszczenie / założenie:** linia przerywana, półprzezroczyste wypełnienie, waga 400, zawsze „dlaczego”. Dotyczy słupków AI, założeń z danych (przebieg „~”, „oryginał z 2015”) i ich korekty.
- **Pewność katalogowa:** linia ciągła, pełny zielony znacznik ✓, waga 600. Tylko dopasowanie części po VIN.
- Tokeny: `certainty.guess` / `certainty.certain` w `src/constants/theme.ts`.

### D-031 ✅ Ekran główny: przełącznik „Coś się dzieje / Szukam części”; jeden drawer
- **Dlaczego:** autor zauważył, że koncept porzucił najczęstszy powód wejścia do sklepu, czyli szybki zakup części. Rekomendowałem jedno pole z rozpoznawaniem intencji, autor wybrał przełącznik dwóch trybów.
- **Tryb części:** pole „nazwa albo numer OE”, „Kup ponownie” z historii zamówień, kategorie, wyniki z paskiem „Wszystkie pasują… po VIN”.
- **Koszt przełącznika:** dwie główne akcje (po jednej na tryb). Łagodzimy: domyślnie tryb „Coś się dzieje” (wyróżnik w demo), pamiętanie ostatniego trybu, karta Adama „Nie wiesz, jaka część? → Opisz objaw”.
- **„Warto sprawdzić”:** wiersz = tytuł + jedno „dlaczego/kwota” + stan; szczegóły po stuknięciu. Stuknięcie otwiera **ten sam drawer** w trybie serwisowym z blokiem „Skąd to wiemy / Wymieniałeś go już?” (zastępuje niejasne „To się nie zgadza”).

### D-032 ✅ Drawer: gest tylko na uchwycie i nagłówku, rzut palcem zamiast progu
- **Dlaczego:** treść drawera przewija się (`ScrollView`). Gest na całym panelu walczy ze scrollem i wymaga koordynacji dwóch gestów. Uchwyt + nagłówek to duży, przewidywalny obszar (≥ 48 dp).
- **Decyzja o snapie:** liczy się miejsce, w którym palec „wylądowałby” po rzucie (`project`: pozycja + prędkość × współczynnik), a nie przekroczenie progu 50%. Krótki, szybki ruch w dół zamyka, a powolne przeciągnięcie wraca. Tylko sąsiednie snapy: z pełnej wysokości w dół → diagnoza, dopiero potem zamknięcie.
- **Alternatywa odrzucona:** `@gorhom/bottom-sheet` (D-006) i gest na całym panelu.

### D-033 ✅ Gesture Handler 3: hooki (`usePanGesture`) zamiast `Gesture.Pan()`
- **Dlaczego:** SDK 58 ma GH 3.3. API hookowe jest docelowe w v3 i zamyka konfigurację gestu w cyklu życia komponentu. `GestureDetector` importowany z korzenia pakietu, wywołania z wątku UI do JS przez `scheduleOnRN` (`react-native-worklets`).

### D-034 ✅ Ikony i logo SVG przez `expo-image`
- **Dlaczego:** `expo-image` jest już w projekcie i w Expo Go wyświetla SVG z `require()`. Bez `react-native-svg` i bez transformera Metro (`react-native-svg-transformer` wymaga konfiguracji bundlera). Ikony są jednobarwne, więc kolor z tokenów nadaje `tintColor` (komponent `Icon`).

### D-035 ✅ AsyncStorage tylko dla ostatniego trybu ekranu
- **Dlaczego:** pamiętanie trybu łagodzi koszt przełącznika (D-031). Reszta stanu (koszyk, korekty, ostatnia diagnoza) startuje czysto, żeby każdy przebieg demo u rekrutera wyglądał tak samo.

### D-036 ✅ `Screen`: wspólny kontener ekranu (sesja 06)
- **Dlaczego:** edge-to-edge na Androidzie 15+ nie zmniejsza okna przy klawiaturze, a przewijana treść wjeżdża pod pasek statusu. Jeden komponent rozwiązuje oba problemy: `KeyboardAvoidingView` + tło pod paskiem o wysokości `insets.top`.

### D-037 ✅ „Następny krok” w danych objawu, nie w kodzie (sesja 06)
- **Dlaczego:** karta „Ostatnia diagnoza” podaje jedno konkretne działanie (`symptom.nextStep`, np. „zmierz napięcie rano (0 zł)”). To treść ekspercka, więc należy do danych (później do odpowiedzi modelu), a widok tylko ją pokazuje. Wyjątek w kodzie: czerwona pilność zawsze daje „nie jedź…”, bez względu na dane (niezmiennik bezpieczeństwa).

### D-038 ✅ Koszyk jako wskaźnik w nagłówku (sesja 06)
- **Dlaczego:** sam koszyk i płatność są poza zakresem (bez backendu). Licznik w nagłówku z `accessibilityLiveRegion` + haptyka `success` daje widoczną i odczuwalną zmianę stanu po „Do koszyka”.

### D-039 ✅ Wysokość drawera z `onLayout` kontenera (sesja 07)
- **Dlaczego:** przy edge-to-edge `useWindowDimensions().height` na Androidzie bywa zaniżone o paski systemowe, więc snap „pełny” nie dochodził do góry. Mierzymy rzeczywisty kontener (`onLayout`) i z niego liczymy snapy.

### D-040 ✅ Haptyka semantyczna; zamknięcie drawera bez haptyki (sesja 07)
- **Dlaczego:** haptyka niesie znaczenie: otwarcie (light), wybór / snap (selection), koszyk (success), „Nie jedź” (warning). Zamknięcie to powrót, a nie wynik, więc wibracja byłaby szumem. Mapowanie nazw zdarzeń w `theme.haptics`, a na Androidzie natywne `performAndroidHapticsAsync` (`Context_Click`, `Clock_Tick`, `Confirm`, `Reject`).

### D-041 ✅ Kwoty 0 zł bez tyldy i bez „~0 zł” w podsumowaniu (sesja 08)
- **Dlaczego:** „~0 zł” brzmi jak błąd. Pozycja „zrób sam” pokazuje „0 zł”, a podsumowanie „Najbliższe 3 mies.” pomija kwotę, gdy wszystkie pilne pozycje są darmowe.

### D-042 ✅ Fokus czytnika po zamknięciu drawera idzie na wynik, nie na wyzwalacz (sesja 08)
- **Dlaczego:** po diagnozie najważniejsza jest nowa karta „Ostatnia diagnoza”, a po korekcie serwisu lista „Warto sprawdzić”. Powrót do chipa, który mógł już zniknąć z listy (chip ostatniej diagnozy jest ukrywany), byłby mniej użyteczny. Hook `useAccessibilityFocus` (`src/hooks/`) używa `sendAccessibilityEvent(…, 'focus')` z opóźnieniem 300 ms, aż ekran pod drawerem znów będzie widoczny dla czytnika.
- **Alternatywa odrzucona:** powrót do wyzwalacza (wymaga przekazania refa z każdego miejsca otwarcia, ~2× więcej kodu).
- **Weryfikacja:** TalkBacka na emulatorze nie da się włączyć z `adb` (Android wymaga potwierdzenia na ekranie), więc test na telefonie.

### D-043 ✅ Duża czcionka: wiersze przycisków przechodzą w kolumnę od skali 1,2 (sesja 08)
- **Dlaczego:** przy 130% nazwa wariantu łamała się w środku słowa („Ekonomiczn-y”), a przyciski stopki zawijały tekst. Przy 200% tytuły w „Warto sprawdzić” łamały się na wąskiej kolumnie. Zmniejszanie tekstu (`adjustsFontSizeToFit`) odbiera użytkownikowi to, o co prosił w ustawieniach.
- **Jak:** `useLargeText()` (`fontScale ≥ layout.largeTextScale`) + `largeTextStyles` w `src/hooks/use-large-text.ts`. W kolumnę przechodzą: odpowiedzi, warianty, „Zrób sam / Warsztat” i stopka. W wierszach serwisu status trafia pod tytuł. Sprawdzone przy 130% i 200%, a przy 100% układ bez zmian.

### D-044 ✅ Przy „Usuń animacje” bez animacji wejścia i układu (sesja 08)
- **Objaw:** z `animator_duration_scale = 0` treść drawera po zmianie snapu i wiersze „Warto sprawdzić” po „Pokaż wszystkie” były niewidoczne: `entering` / `layout` z Reanimated zostawiały `opacity: 0`.
- **Decyzja:** przy `useReducedMotion()` nie podajemy `entering`/`exiting`/`layout` w ogóle (`BottomSheet`, `CauseChart`, `ServiceSection`). Spełnia to też DESIGN („Ogranicz animacje”): zmiana jest natychmiastowa, a nie skrócona.

### D-045 ✅ Przegląd z mockami: żarówka przy „Sprawdź najpierw”, baner VIN tylko przy wynikach (sesja 09)
- **Żarówka zamiast ✓:** w „Sprawdź najpierw (0 zł)” była ilustracja `check`, a ✓ wg D-023 oznacza wyłącznie pewność katalogową (dopasowanie części). Teraz jest `brightness` (żarówka z mocka), więc krok diagnozy nie udaje pewności.
- **Baner „Wszystkie pasują” tylko przy wynikach:** przy pustej kategorii (np. „Oleje”) baner przeczył treści. Teraz go nie ma, a zostaje stan pusty z „Opisz objaw →”.
- **Link „Opisz objaw” ze strzałką:** jak pozostałe linki („Wróć do diagnozy →”), żeby kolor nie był jedynym wyróżnikiem (DESIGN).
- **Bez zmian:** kwota w „Najbliższe 3 mies.” różni się od mocka, bo jest liczona z danych, a mock był szkicem.

### D-046 ✅ Naprawa bez części do kupienia ma w drawerze stopkę „Znajdź warsztat” + „Pokaż mechanikowi” (sesja 10)
- **Objaw (test E2E, Z1):** „Świeci kontrolka” bez odpowiedzi albo z odpowiedzią „Pomarańczowa” nie miała żadnej akcji. Naprawa `hv-workshop` nie ma części (brak „Jeśli trzeba wymienić”), a pilność to nie `stop` (brak „Znajdź warsztat albo pomoc drogową”), choć treść każe „odczytać błąd w warsztacie”.
- **Decyzja:** jedna główna akcja „Znajdź warsztat” (bez „pomocy drogowej”, bo można dojechać), obok drugorzędne „Pokaż mechanikowi”. Zastrzeżenie o AI bez „Ceny przykładowe”, bo cen tu nie ma.

### D-047 ✅ Słowa ogólne części (`genericKeywords`) pasują tylko jako całe zapytanie (sesja 10)
- **Objaw (code review, R8):** „filtr oleju” zwracało filtr kabinowy z banerem „Wszystkie pasują… sprawdzone po VIN”. Słowo „filtr” dawało trafienie, a zapasowe dopasowanie szukało podciągów („agm” w „agmowy”).
- **Decyzja:** w danych, nie w kodzie: `Part.genericKeywords` („filtr”, „filtry”) liczą się tylko, gdy są całym zapytaniem. Zapasowe dopasowanie działa na całych słowach. Lepiej pokazać stan pusty z „Opisz objaw” niż złą część z banerem pewności (D-023).
- **Alternatywa odrzucona:** usunięcie „filtr” z danych (wtedy samo „filtr” nic by nie znajdowało, choć filtr kabinowy jest w katalogu).
