# Autofixer: ekran główny dla kierowcy

> Sprzedawca części, który diagnozuje, musi umieć powiedzieć „nic nie kupuj”. Ten ekran oddziela to, czego Autofixer jest **pewien** (część pasuje do Twojego auta), od tego, co AI **podejrzewa** (co się zepsuło), i pomaga to sprawdzić, zanim wydasz pieniądze.

Aplikacja zaczyna od pytania „Co się dzieje z autem?”, a nie od dashboardu. Kierowca opisuje objaw. Adam, asystent AI Autofixera, pokazuje możliwe przyczyny z uzasadnieniem, proponuje sprawdzenie za 0 zł i dopiero potem część, która na pewno pasuje po VIN. Drugi tryb, „Szukam części”, obsługuje najczęstszy powód wejścia do sklepu: szybki zakup.

Auto demo: **Toyota Auris 1.8 Hybrid, 2015, ~168 400 km**, grudzień, −8°C. Scenariusz „Nie zapala się READY” prowadzi zwykle do małego akumulatora 12 V, a nie do baterii hybrydowej. Daje pełne spektrum odpowiedzi: 0 zł (naładuj), zrób sam (AGM) i nigdy sam (wysokie napięcie).

## Nagranie

_do uzupełnienia (GIF)_

Mocki UI zrobione przed kodem: [`ClaudeWork/design/mocki-sesja-04.pdf`](ClaudeWork/design/mocki-sesja-04.pdf).

## Uruchomienie

Wymagania: Node LTS (sprawdzone na 24), emulator Androida z **Expo Go dla SDK 58** (aplikacja działa w Expo Go, bez development builda).

```bash
npm install
npx expo start      # potem „a”, żeby otworzyć w emulatorze Androida
npm test            # ewaluacje, logika i spójność danych (140 testów, ~3 s)
```

Sprawdzone na emulatorze Pixel 10 (Android) i na telefonie OnePlus 8 Pro (haptyka, TalkBack). iOS nie był testowany.

## Co jest na ekranie i w drawerze

| Wymaganie z maila | Gdzie w aplikacji |
|---|---|
| Ekran główny: wizja | Pytanie o objaw na górze, chipy sezonowe („Częste w grudniu · −8°C”), „Warto sprawdzić” niżej, przełącznik „Coś się dzieje / Szukam części” |
| Stan zależny od danych | Lista „Warto sprawdzić” liczona z historii zamówień i przeglądu. Po diagnozie na górze pojawia się karta „Ostatnia diagnoza” |
| Karty / lista z danych | Chipy objawów, pozycje serwisowe, „Kup ponownie”, kategorie i wyniki części pochodzą z `src/data/*.json` |
| Interakcja zmieniająca ekran | „Przebieg ~168 400 km. Zgadza się?” → „Popraw” przelicza pilność i kolejność listy. „Do koszyka” zwiększa licznik w nagłówku |
| Przycisk → drawer | Chip objawu, pole tekstowe albo pozycja „Warto sprawdzić” otwiera drawer od dołu (2 snapy) |
| Losowy tekst | „Wskazówka Adama”: inna przy każdym otwarciu, bez powtórzeń pod rząd. Losowość jest celowo tylko tutaj, bo losowa diagnoza zabiłaby zaufanie |
| Obraz | Zdjęcie akumulatora AGM w karcie części (snap 2) |
| Wykres | „Możliwe przyczyny”: słupki z % i linią „Dlaczego”. Po odpowiedzi na pytanie słupki płynnie się przeliczają. W trybie serwisowym wykres „Zużycie” (wiek vs typowa żywotność) |
| Animacja | Sprężyste otwieranie, rzut palcem między snapami i do zamknięcia, staggered pojawianie się słupków (40 ms), płynne przeliczanie |
| Zamykanie gestem | Rzut w dół za uchwyt lub nagłówek. Alternatywy: ✕, tapnięcie w tło, „wstecz” |
| Haptyka | Patrz tabela niżej |

**Drawer, snap 1: „Co to może być i jak sprawdzić”.** Znacznik „Diagnoza AI · przypuszczenie, niewiążąca”, wykres przyczyn, pytanie doprecyzowujące (np. „Czy świeci czerwony trójkąt?”), „Sprawdź najpierw (0 zł)”. Tu nic się nie sprzedaje.

**Drawer, snap 2: „Jeśli trzeba wymienić”.** Warianty (ekonomiczny / polecany / premium), część z zielonym „Pasuje do Twojego auta ✓”, „Zrób sam czy warsztat?” z robocizną jako jawnym wzorem (bez „ile zaoszczędzisz”), pułapki („nie dotykaj pomarańczowych przewodów”), „Pokaż mechanikowi” (systemowe udostępnianie) i „Dodaj do koszyka”. Przy „Nie jedź” koszyk znika.

## Kluczowe decyzje

Pełny dziennik z uzasadnieniami: [`ClaudeWork/DECISIONS.md`](ClaudeWork/DECISIONS.md) (D-001…D-045).

- **Intencja na górze, nie dashboard (D-017).** Kierowca wchodzi do aplikacji, bo coś się dzieje albo czegoś szuka. Health score i sylwetka auta z hotspotami nie odpowiadają na żadne z tych pytań.
- **Zero obowiązków (D-018).** Stan auta wynika z danych sklepu (zamówienia, przegląd). Kierowca niczego nie wpisuje ani nie odhacza, tylko poprawia błędne założenia („Wymieniałeś go już?”).
- **Dwie pewności rozróżnione formą (D-023, D-030).** Przypuszczenie AI ma przerywaną linię, półprzezroczyste wypełnienie i zawsze linię „Dlaczego”. Pewność katalogowa ma pełną linię, ✓ i zieleń. Kolor nie jest jedynym nośnikiem.
- **„Nic nie kupuj” jest poprawną odpowiedzią (D-024).** Najpierw „Sprawdź najpierw (0 zł)”, a sprzedaż dopiero w snapie 2.
- **Bezpieczeństwo decydują dane, nie AI (D-019).** Pilność „Nie jedź” wynika z kuratorowanej definicji objawu. Model może dobierać i tłumaczyć, ale nie może zdjąć ostrzeżenia. Pilnują tego testy.
- **Tryb „Szukam części” i jeden drawer (D-031).** Szybki zakup to najczęstszy powód wejścia do sklepu. Pozycja serwisowa otwiera ten sam drawer co diagnoza, zamiast osobnego ekranu.
- **Własny drawer i wykres (D-006, D-007).** `@gorhom/bottom-sheet` miał otwarte błędy z Reanimated 4, a `victory-native` wymaga niezgodnej wersji Skia. Drawer jest na Reanimated + Gesture Handler 3, a wykres na animowanych `View`.
- **Styl: baza Autofixer (D-029).** Jasne tło, granat i pomarańcz ze sklepu, font Host Grotesk. Pomarańcz marki z białym tekstem ma 3,56:1, więc na przyciskach jest ciemniejszy `#c2410c` (5,18:1).

## Haptyka

Haptyki nie widać na nagraniu, więc tu lista. Każda wibracja ma znaczenie i towarzyszy jej zmiana na ekranie (D-040). Mapowanie zdarzeń: `theme.haptics`, wywołanie: `src/lib/haptics.ts`. Na Androidzie używam systemowych wzorców (`performAndroidHapticsAsync`), które respektują ustawienia telefonu.

| Zdarzenie | Typ | Android |
|---|---|---|
| Otwarcie drawera | light | `Context_Click` |
| Zmiana snapu (gest albo „Jeśli trzeba wymienić”) | selection | `Clock_Tick` |
| Odpowiedź na pytanie, wybór wariantu, „Wymieniałeś go już?” | selection | `Clock_Tick` |
| Dodanie do koszyka | success | `Confirm` |
| Odpowiedź prowadząca do „Nie jedź” | warning | `Reject` |
| Zamknięcie drawera | brak, celowo | to powrót, a nie wynik |

Sprawdzone na telefonie (OnePlus 8 Pro), bo emulator nie oddaje haptyki.

## Dostępność

Zasady: [`ClaudeWork/DESIGN.md`](ClaudeWork/DESIGN.md) (WCAG 2.2 AA).

- Kontrast tekstu ≥ 4,5:1, elementów UI i wykresu ≥ 3:1, policzony skryptem.
- Cele dotyku ≥ 48 dp. Każdy gest ma alternatywę (✕, tło, „wstecz”).
- Pilność to zawsze kolor + ikona + tekst. Linki mają strzałkę, a nie tylko kolor.
- Role, etykiety i stany na elementach interaktywnych. Wykres ma tekstową alternatywę.
- **TalkBack:** po zamknięciu drawera fokus czytnika trafia na wynik („Ostatnia diagnoza”), a nie na chip, który mógł zniknąć (D-042). Sprawdzone na telefonie.
- **Duża czcionka:** od skali 1,2 wiersze przycisków przechodzą w kolumnę zamiast łamać słowa (D-043). Sprawdzone przy 130% i 200%.
- **„Usuń animacje”:** zmiany są natychmiastowe, bez animacji wejścia i układu (D-044).

## Dane symulowane i kontrakt LLM

- **Wszystko jest lokalne.** Auto, objawy, przyczyny, naprawy, części, zamówienia i reguły serwisowe są w [`src/data/*.json`](src/data/). Ceny, numery OE i marki są przykładowe.
- **Odpowiedzi Adama są symulowane.** Pole tekstowe dopasowuje słowa kluczowe lokalnie (`src/lib/match.ts`), także potoczne opisy i literówki („nie chce ruszyć rano”, „zgrzytt”). Gdy nic nie pasuje, Adam przyznaje, że nie jest pewien, i prosi o wybór objawu.
- **Czas „teraz” jest symulowany.** Aplikacja nie czyta zegara urządzenia, tylko `today` z [`src/data/vehicle.json`](src/data/vehicle.json) (`2026-12-09T07:42`). Dlatego karta mówi „Ostatnia diagnoza · dziś, 7:42”, nawet gdy zegar emulatora pokazuje inną godzinę. Tak samo stałe są pora roku i temperatura („Częste w grudniu · −8°C”). Dzięki temu każde uruchomienie i każdy test daje ten sam ekran.
- **Typy jako kontrakt wyjścia LLM.** [`src/types/`](src/types/) opisuje to, co model zwracałby jako structured output (przyczyny z prawdopodobieństwem i uzasadnieniem, pytanie doprecyzowujące, pilność). Zamiana JSON na LLM to zmiana źródła danych, a nie UI.
- **Ewaluacje** ([`evals/diagnosis.test.ts`](evals/diagnosis.test.ts), `npm test`): 17 „złotych przypadków” (tekst objawu → objaw, główna przyczyna, pilność) oraz niezmienniki bezpieczeństwa, m.in. czerwona kontrolka nigdy nie ma koszyka, naprawy wysokiego napięcia i hamulców kierują do warsztatu, a nie do „zrób sam”, odpowiedź nigdy nie obniża pilności, a prawdopodobieństwa po każdej odpowiedzi sumują się do 100. W produkcji ten sam zestaw sprawdzałby odpowiedzi modelu przed wdrożeniem.
- **Testy logiki i danych** ([`evals/logic.test.ts`](evals/logic.test.ts), [`evals/data-integrity.test.ts`](evals/data-integrity.test.ts)): stan, korekta przebiegu, wyszukiwarka części, formatowanie pl-PL oraz spójność plików JSON (odwołania między objawami, naprawami i częściami). Pokrycie `src/lib` ok. 90%. Scenariusze ręczne na emulatorze i znaleziska: [`ClaudeWork/TESTS.md`](ClaudeWork/TESTS.md).

## Struktura kodu

```
src/app/          ekrany (expo-router): index, search
src/components/   home/, sheet/ (drawer i jego sekcje), parts/, ui/ (zestaw UI)
src/lib/          logika bez JSX: diagnoza, dopasowanie tekstu, serwis, przebieg, haptyka
src/hooks/        fokus czytnika, duża czcionka
src/data/         dane przykładowe (JSON)
src/types/        typy domenowe = kontrakt LLM
src/constants/    theme.ts: kolory, typografia, odstępy, ruch, haptyka
evals/            ewaluacje i niezmienniki
```

## Źródła grafik

- **Ilustracje stanów** (`assets/svgs/autofixer/`: auto, ✓, flaga, zakaz, uwaga, zegar, żarówka): [SVG Repo](https://www.svgrepo.com), styl „flat circle”, przekolorowane do palety aplikacji skryptem [`scripts/recolor-icons.js`](scripts/recolor-icons.js). Oryginały: `assets/svgs/*-svgrepo-com.svg`. **Licencja: GPL** (wg strony SVG Repo). Zmodyfikowane wersje (zmiana kolorów) pozostają na GPL i nie są objęte licencją reszty repozytorium. W produkcie komercyjnym zastąpiłbym je własnym zestawem (patrz „Co dalej”).
- **Zdjęcie akumulatora** (`assets/images/agm.jpg`) jest poglądowe, co aplikacja pokazuje etykietą „zdjęcie poglądowe” na zdjęciu.

## Realny czas pracy

_do uzupełnienia_ (dziennik: [`ClaudeWork/PLAN.md`](ClaudeWork/PLAN.md))

## Co dalej

- **Prawdziwy LLM z tool use.** Kontrakt jest już w typach. Następny krok to `src/lib/adam-tools.ts` z narzędziami `getVehicle`, `findPartsByVin`, `getRepairCard`, `getOrderHistory`, a obecne ewaluacje jako bramka przed wdrożeniem.
- **Telemetria lejka:** diagnoza → sprawdzenie za 0 zł → zakup / „Pokaż mechanikowi” / nic. Odpowiedzi z „Okazało się, że to akumulator?” jako etykiety trafności do ewaluacji na prawdziwych danych.
- **Przełącznik scenariuszy w `__DEV__`** (mróz / przebieg / czerwona kontrolka) do szybkiego demo.
- Prawdziwy koszyk, onboarding po VIN albo tablicy rejestracyjnej, wiele aut, zdjęcie lub nagranie dźwięku objawu, OBD2.
- Testy na iOS.
- E2E w Maestro (scenariusze z `ClaudeWork/TESTS.md`) uruchamiane w CI.
- Własny zestaw ilustracji (albo CC0/MIT) zamiast ikon na GPL.
- **Drobne poprawki z testów i code review** (sesja 10, szczegóły w [`ClaudeWork/TESTS.md`](ClaudeWork/TESTS.md)):
  - po błędnym przebiegu i „Enter” pole traci fokus, a przyciski „Anuluj / Zapisz” chowają się pod klawiaturą;
  - wybór trybu w pierwszych milisekundach po starcie może zostać nadpisany odczytem z AsyncStorage;
  - fokus TalkBacka po przełączeniu trybu tam i z powrotem wraca na kartę wyniku, choć drawer nie był zamykany;
  - powrót ze snapu 2 do 1 powtarza animację „Adam analizuje…” (`ScrollView key={snap}`);
  - „Nie jedź” jest ogłaszane przez czytnik dwa razy (komunikat + baner `alert`);
  - pusty submit na ekranie wyników pokazuje „Nie znaleźliśmy części „””.

## Workflow z AI

Całość powstała w **Claude Code** (CLI), w 9 sesjach. Cały proces jest w repo: [`ClaudeWork/`](ClaudeWork/), a eksporty wszystkich sesji z promptami i odpowiedziami w [`ClaudeWork/sessions/`](ClaudeWork/sessions/).

- **Kontekst w plikach, nie w pamięci rozmowy.** `CLAUDE.md` z zasadami, plan, koncepcja, dziennik decyzji, zasady designu. Każda sesja zaczyna się od promptu startowego przygotowanego na koniec poprzedniej.
- **Research i koncepcja przed kodem.** Plan koncepcji przeszedł 2 niezależne review agentów z rolami (kierowca + warsztat, Head of Product). Potem 9 mocków na canvasie, a dopiero potem kod.
- **Weryfikacja zamiast zaufania.** API sprawdzane w dokumentacji SDK 58 i w `node_modules`, a nie z pamięci modelu. Zgodność z Expo Go sprawdzona w samej binarce. Agent sam robi zrzuty i tapnięcia w emulatorze (`mobile-mcp`), więc „gotowe” znaczy „sprawdzone na ekranie”.
- **Guardrails:** twardy limit debugowania (10 min / 3 próby, potem pytanie do mnie), hook z `tsc` przed końcem odpowiedzi, commit i push tylko po mojej ręcznej akceptacji.
- **Co sprawdziłem i poprawiłem sam:** odrzuciłem ręczne „oznacz jako zrobione” i „ile zaoszczędzisz”, zmieniłem auto demo na hybrydę, dodałem tryb „Szukam części”, którego koncepcja AI nie miała. Haptykę, TalkBacka i dużą czcionkę testowałem na telefonie. Test „Usuń animacje” wyłapał błąd niewidoczny dla `tsc` i testów (pusta treść drawera).

Szczegółowy log per sesja: [`ClaudeWork/AI_WORKFLOW.md`](ClaudeWork/AI_WORKFLOW.md).
