# Moja praca z AI: mocne strony (log per sesja)

Krótko i konkretnie: co robię świadomie, prowadząc agenta, i gdzie poprawiam lub weryfikuję AI. Materiał do sekcji „Workflow z AI” w README i na rozmowę.

**Narzędzia:** Claude Code (CLI, Opus), plan mode, subagenci (web-fetch, review), GitHub CLI, Android Studio (emulator Pixel_10).

---

## Sesja 01: setup, research, koncepcja (2026-12-09)
- **Kontekst przed kodem.** Na start: brief + oferta, potem struktura pracy (`CLAUDE.md`, plan, decyzje, koncepcja, tipy) i publiczne repo. Agent pracuje na plikach, nie z pamięci rozmowy.
- **Research przed koncepcją.** Zatrzymałem pierwszy szkic AI i zażądałem analizy Autofixera, konkurencji i potrzeb kierowcy. Koncept wynika z danych, nie z intuicji modelu.
- **Kwestionuję założenia AI z perspektywy realnego użytkownika:**
  - odrzuciłem ręczne „oznacz jako zrobione” („nikt nie wróci do aplikacji, żeby to kliknąć”),
  - usunąłem znacznik VIN bez wartości dla kierowcy,
  - odrzuciłem „ile zaoszczędzisz” bez twardych danych,
  - zmieniłem oczywisty wybór auta (Octavia) na wyróżniający (Toyota Auris Hybrid),
  - przesunąłem przypomnienia serwisowe na drugi plan: najpierw intencja klienta.
- **Guardrails dla agenta:**
  - zasady WCAG 2.2 AA + UX,
  - **twardy limit debugowania (10 min / 3 próby, potem pytanie)**,
  - zakaz „dopaminowych” animacji,
  - jedna gałąź zamiast PR-ów.
- **Niezależna weryfikacja wieloagentowa.** Zleciłem 2 review planu osobnym agentom z rolami (kierowca + właściciel warsztatu; Head of Product). Najlepsze uwagi przyjąłem selektywnie, bez przebudowy.
- **Kontrola nad repo:** commit wyłącznie po mojej ręcznej akceptacji. Przeglądam pliki, zanim trafią do publicznego repo. Cały proces (brief, plany, review, pamięć agenta) jest jawny.
- **Plan mode i higiena sesji:** plan zatwierdzony do zapisu, ale niewykonany; eksport rozmowy + prompt przekazania przed `/clear`, żeby nie tracić jakości w przepełnionym kontekście.

## Sesja 02: audyt setupu przed kodem (2026-12-09)
- **Audyt zamiast „od razu buduj”.** Zanim powstała linia kodu, zleciłem sprawdzenie środowiska (doctor, tsc, lint, start w Expo Go). Wyszły 3 ciche problemy: zła wersja patcha `react-native`, `tsc` zależny od `expo-env.d.ts` i plugin Expo „włączony”, ale niezainstalowany.
- **Weryfikacja zamiast zaufania.** Kazałem sprawdzać każdą bibliotekę w docs SDK 58. Gdzie docs milczały (haptyka w Expo Go), agent zweryfikował to w samej binarce Expo Go z emulatora. Dzięki temu zmieniliśmy wcześniejszą rekomendację (gorhom → własny drawer: otwarte bugi z Reanimated 4.7) i odrzuciliśmy `victory-native` (niezgodna wersja Skia).
- **Agent ma oczy.** Dołożyłem `mobile-mcp`: Claude sam robi zrzuty i tapnięcia w emulatorze, więc „gotowe” znaczy „sprawdzone na ekranie”, a nie „kompiluje się”.
- **Guardrails w konfiguracji, nie w pamięci rozmowy:**
  - plany zapisywane od razu w repo,
  - allowlista tylko dla komend weryfikujących,
  - commit/push zawsze z pytaniem,
  - hook `Stop` z typecheckiem, który nie pozwala zakończyć odpowiedzi z czerwonym `tsc`.
- **Bezpieczeństwo łańcucha zależności:** MCP przypięty do konkretnej wersji (nie `@latest`); eksport sesji przeskanowany pod kątem sekretów przed publikacją.
- **Haptyka na prawdziwym sprzęcie** (OnePlus 8 Pro), bo emulator jej nie odda.

## Sesja 03: koncepcja v2 do plików (2026-12-09)
- **Higiena konfiguracji:** zmieniłem katalog startowy sesji na root repo, żeby ładowały się ustawienia projektu (plugin, MCP, hook, reguły `ask`), i kazałem to zweryfikować zamiast zakładać.
- **Pamięć agenta jako artefakt:** po zmianie ścieżki pamięć Claude była pusta, więc została odtworzona ze snapshotu w repo. Snapshot okazał się realnym backupem, nie tylko „do pokazania”.
- **Świadome tempo:** niższy effort na zadania dokumentacyjne, żeby szybciej przejść do designu i kodu.
- **Plan zatwierdzony wcześniej, wykonany 1:1:** koncepcja, decyzje D-017…D-028, research i zasady designu trafiły do plików bez ponownego otwierania ustaleń.

## Sesja 04: kierunek wizualny i tokeny (2026-12-09)
- **Własny brief designu + marka firmy jako baza.** Przyniosłem gotowy prompt stylu i kazałem dopasować go do Autofixera. Agent wyciągnął kolory, font i promienie z CSS sklepu, a konflikty (paleta, font) rozstrzygnąłem sam w pytaniach z rekomendacją.
- **Korekta AI tam, gdzie miałem rację:** zauważyłem, że koncept porzucił szybki zakup części, czyli najczęstszy powód wejścia do sklepu. Dodaliśmy tryb „Szukam części” (D-031). Wskazałem też, że ekran jest przeładowany, a „To się nie zgadza” niejasne. Wynik: krótsze wiersze, szczegóły po stuknięciu, jeden drawer zamiast dwóch paneli.
- **AI poprawiło brief tam, gdzie łamał zasady:** pomarańcz marki z białym tekstem nie spełnia WCAG AA (3,56:1), więc przycisk dostał ciemniejszy odcień; mięta z promptu nie czyta się na jasnym tle. Kontrasty policzone skryptem, nie „na oko”.
- **Design przed kodem, na wspólnym canvasie:** 9 mocków (w tym klikalny drawer z przeliczaniem słupków), iteracje po moich uwagach, dopiero potem `theme.ts`.
- **Własne zasoby, sprawdzone:** dostarczyłem ikony i zdjęcie; agent wychwycił, że pierwsze zdjęcie to nie AGM (sprzeczne z koncepcją), więc podmieniłem je na właściwe.
- **„Gotowe” = sprawdzone na emulatorze:** font, przerywane obramowania i cień zweryfikowane zrzutem z Pixel_10 przez mobile-mcp.

## Sesja 05: dane, logika i ewaluacje przed UI (2026-12-09)
- **Prompt startowy jako kontrakt sesji:** przygotowany w poprzedniej sesji, z zakresem, kolejnością etapów i plikami do przeczytania. Start bez odtwarzania kontekstu z pamięci rozmowy.
- **Guardrail sprawdzony na starcie:** zanim ruszył kod, dopytałem o limit debugowania (10 min / 3 próby), żeby obie strony grały według tych samych zasad.
- **Plan przed kodem, a w planie weryfikacja API w `node_modules`, nie z pamięci modelu:** wyszło, że `Gesture.Pan()` w Gesture Handler 3.3 jest przestarzały (→ hooki `usePanGesture`), a `expo-image` renderuje SVG, więc nie potrzebujemy `react-native-svg`. Jedna nowa zależność (AsyncStorage), sprawdzona w `bundledNativeModules.json`.
- **Logika przetestowana, zanim powstał ekran:** typy jako kontrakt wyjścia LLM, a ewaluacje (17 złotych przypadków + niezmienniki bezpieczeństwa) od razu w `npm test`: 36/36 w 3 s, bez emulatora.
- **Małe commity po etapach:** etap A zamknięty commitem; UI w następnej sesji z gotowym promptem startowym.

## Sesja 06: ekran główny i wyszukiwarka (2026-12-09)
- **Prompt startowy z gotowymi ustaleniami:** wynik weryfikacji API z poprzedniej sesji („nie sprawdzaj drugi raz”), więc sesja od razu weszła w kod.
- **Mocki jako źródło prawdy:** agent czytał artboardy z canvasu (teksty, odstępy, ścieżki ikon) i porównywał zrzuty z emulatora z mockami, zamiast „projektować od nowa”.
- **Weryfikacja na emulatorze wyłapała to, czego nie złapie `tsc`:** klawiatura zasłaniała pole przebiegu (edge-to-edge na Androidzie 15+), a treść wjeżdżała pod pasek statusu. Obie rzeczy poprawione i sprawdzone drugim zrzutem.
- **Limit debugowania w praktyce:** zawieszone Expo Go zdiagnozowane w ~6 min (Metro działał, telefon go nie widział) i obejście przez `adb reverse`, bez kręcenia się w kółko.
- **Moja decyzja o zasobach:** agent zgłosił niezgodność zdjęcia akumulatora z danymi (marka, pojemność); zostawiłem zdjęcie jako poglądowe, ale w lżejszym JPG (97 KB zamiast 2,3 MB).

## Sesja 07: drawer z diagnozą (2026-12-09)
- **Ciągłość bez strat:** prompt startowy wskazał gotowy kod („nie przepisuj, używaj”) i miejsce podpięcia drawera, więc sesja poszła prosto do implementacji etapu C bez ruszania etapów A i B.
- **Skill zamiast pamięci modelu:** przed drawerem agent przeczytał skill `expo-animation` (rzut palcem zamiast progu dystansu, prędkość przekazana do sprężyny, animacje na wątku UI) i sprawdził sygnatury Gesture Handler 3 w `node_modules`.
- **Scenariusz §12 przeklikany na emulatorze, nie „na słowo”:** chip → przeliczenie → snap 2 gestem → Share → koszyk → „Nie jedź” → tryb serwisowy z korektą. Zrzut wyłapał błąd niewidoczny w `tsc`: przy edge-to-edge `useWindowDimensions` zaniża wysokość, więc stopka wisiała nad krawędzią. Poprawione pomiarem kontenera (`onLayout`).
- **Higiena diffu:** formatter bez konfiguracji w repo przestawił styl plików; agent to zauważył i przywrócił oryginalne formatowanie, żeby w commicie były tylko realne zmiany.
- **Bezpieczniki działają:** niechlujna komenda z `rm` została zablokowana przez kontrolę bezpieczeństwa; agent przepisał krok bez kasowania zamiast obchodzić blokadę.

## Sesja 08: szlif, dostępność i sprzątanie (2026-12-09)
- **Test na prawdziwym telefonie tam, gdzie emulator nie wystarcza:** haptykę i fokus TalkBack sprawdziłem na OnePlus 8 Pro. TalkBacka na emulatorze nie da się włączyć z `adb`, więc agent po 2 próbach przerwał (limit debugowania) i oddał test mnie, zamiast obchodzić blokadę.
- **Decyzja UX zamiast „poprawki z listy”:** zamiast przywracać fokus do wyzwalacza wybrałem fokus na wynik („Ostatnia diagnoza”), bo chip wyzwalacza po diagnozie znika z listy. Agent przedstawił 3 opcje z kosztem, a ja wybrałem.
- **Dostępność sprawdzona w ustawieniach systemu, nie w teorii:** czcionka 130% i 200% (przyciski w kolumnie, bez łamania słów) oraz „Usuń animacje”. Ten drugi test wyłapał poważny błąd niewidoczny w `tsc` i testach: przy wyłączonych animacjach treść drawera i lista serwisowa były puste. Naprawione w 6 min.
- **Agent łapie własne błędy:** w opisie decyzji o SVG napisał, że kolor jest „wpisany w plik”. Sprawdził kod (`tintColor`) i poprawił, zanim to trafiło do repo. Przy przeglądzie znalazł też „~0 zł” w podsumowaniu.
- **Sprzątanie z dowodem:** zależności szablonu usunięte dopiero po `grep` i sprawdzeniu `peerDependencies` expo-router (część z nich jest wymagana, więc zostały). `expo-doctor` 20/20.

## Sesja 09: przegląd z mockami i README (2026-12-09)
- **Przegląd z mockami na emulatorze, nie z pamięci:** agent przeklikał 7 artboardów i stan pusty, a potem dał listę rozbieżności z oceną (błąd / niespójność / świadome). Wybrałem poprawki sam: pusty wynik nie pokazuje już „Wszystkie pasują”, a link ma strzałkę.
- **Moja decyzja wizualna, która okazała się też merytoryczna:** chciałem żarówkę z mocka zamiast ✓ przy „Sprawdź najpierw”. Przy okazji wyszło, że ✓ w tym miejscu łamało D-023 (✓ = tylko dopasowanie części), więc zmiana usunęła niespójność semantyczną.
- **Licencje sprawdzone, zanim trafiły do publicznego README:** podałem, że ikony z SVG Repo są na GPL. Agent opisał skutki (zmodyfikowane pliki zostają na GPL, ryzyko w produkcie komercyjnym) i wyłapał, że `LICENSE` z szablonu ma copyright Expo.
- **README weryfikowane z kodem:** każde twierdzenie (niezmienniki w `evals/`, alternatywa tekstowa wykresu, komunikat przy braku dopasowania) agent sprawdził w plikach i poprawił 2 nieścisłości, zanim pokazał mi tekst.
- **Jakość przed nagraniem:** zanim nagram demo, zarządziłem osobną sesję na testy i code review, żeby nie nagrywać czegoś, co potem trzeba poprawiać.

## Sesja 10: testy i code review (2026-12-09)
- **Zakwestionowałem „wystarczające testy”:** zapytałem wprost, co było testowane. Agent pokazał luki (pokrycie `src/lib` 51%, brak testu spójności danych, nigdy nie sprawdzona ścieżka rekrutera ze świeżego klonu) i plan, który zaakceptowałem. Testy z 37 do 140, pokrycie ~90%.
- **Test ścieżki rekrutera:** klon z GitHuba → `npm ci` → `npx expo start` → Expo Go. Działa dokładnie wg README.
- **E2E na emulatorze znalazły błąd produktu, którego nie wyłapały testy:** przy „Świeci kontrolka” (pomarańczowa) drawer nie miał żadnej akcji. Zdecydowałem o poprawce (D-046), a dwie drobne rzeczy UX świadomie odłożyłem do „Co dalej”.
- **Agent odróżniał błędy aplikacji od własnych i od artefaktów narzędzi:** 2 testy padły przez jego złe założenia (nie przez kod), a 3 „błędy” na emulatorze okazały się skutkiem `adb` (gest, klawiatura fizyczna, „wstecz” na ekranie głównym). Każdy wyjaśniony w limicie debugowania i opisany w `TESTS.md`.
- **Code review jako osobny krok, a decyzje moje:** `/code-review medium` dał 9 zgłoszeń. Agent zweryfikował najważniejsze w kodzie i ocenił pewność (R2 zależy od React Compilera). Wybrałem 4 do poprawy, reszta trafiła do README, a poprawki R1 i R8 mają testy regresyjne.

## Sesja 11: przygotowanie oddania (2026-12-09)
- **Oddanie ułożone pod czytelnika, nie pod agenta:** zauważyłem, że README ma skróty zrozumiałe tylko dla AI. Teraz jest napisany zwykłym językiem i ułożony w kolejności z maila, a wszystkie wymagane rzeczy leżą w jednym folderze `DLA_REKRUTERA/`.
- **Plan przed porządkami:** agent pokazał strukturę folderu i szkic opisu decyzji. Zaakceptowałem plan, podałem realny czas (~3 h) i nazwę folderu.
- **Twierdzenia sprawdzone w źródłach:** opis workflow cytuje moje prompty z eksportów. Agent zweryfikował w eksporcie sesji 02, dlaczego commit przeszedł bez okna zgody (reguły repo się nie wczytywały), i poprawił opis, zanim pokazał mi tekst.
- **Bezpieczeństwo przed publikacją:** wszystkie eksporty przeskanowane pod kątem kluczy, tokenów i adresu e-mail, a linki w dokumentach sprawdzone skryptem.
- **Nagranie na sam koniec,** gdy treść i pliki są już zamknięte.
- **Test ręczny autora znalazł to, czego nie złapało 140 testów:** sprawdzałem wpisywanie przebiegu i zgłosiłem brak klawiatury. Agent w limicie debugowania (3 próby, ok. 1 min) ustalił, że to emulator z klawiaturą fizyczną, a nie aplikacja (klawiatury nie było też w innym polu). Przy okazji wyłapał „po terminie o ~-0 km” przy moim przebiegu 175 000 km. Zdecydowałem o poprawce przed nagraniem: jest test regresyjny i sprawdzenie na emulatorze.
- **Zatrzymałem agenta, gdy zaczął kombinować:** przy przygotowaniu nagrania agent zgadywał ścieżki w ustawieniach i rzucał kilka opcji naraz. Przerwałem i zażądałem konkretu. Wynik: jedna trwała poprawka (klawiatura ekranowa przez `hw.keyboard=no`), przygotowanie sprawdzone zrzutami i jedna komenda do nagrania. Scenariusz nagrania ułożyłem sam, mieszcząc oba tryby w 60 s z maila.
