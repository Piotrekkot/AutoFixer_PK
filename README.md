# Autofixer: ekran główny dla kierowcy

> Sprzedawca części, który diagnozuje, musi umieć powiedzieć „nic nie kupuj”. Ten ekran oddziela to, czego Autofixer jest **pewien** (część pasuje do Twojego auta), od tego, co AI **podejrzewa** (co się zepsuło), i pomaga to sprawdzić, zanim wydasz pieniądze.

**Wszystko, czego wymaga mail (opis decyzji, workflow z AI, zrzuty sesji, nagranie), jest w jednym folderze: [`DLA_REKRUTERA/`](DLA_REKRUTERA/).**

## Nagranie

<img src="DLA_REKRUTERA/nagranie/autofixer-demo.gif" alt="Nagranie z emulatora: tryb Szukam części, objaw Parują szyby w drawerze z wykresem przyczyn, karta Ostatnia diagnoza, wymiana akumulatora AGM" width="300">

Pełne nagranie (60 s, MP4, czytelna rozdzielczość): [`DLA_REKRUTERA/nagranie/autofixer-demo.mp4`](DLA_REKRUTERA/nagranie/autofixer-demo.mp4). Emulator Pixel 10 (Android). Haptyki nie widać na nagraniu, jej opis jest w sekcji [Haptyka](#haptyka).

## Co pokazuję na ekranie głównym i dlaczego

Kierowca nie otwiera aplikacji sklepu z częściami, żeby oglądać statystyki auta, tylko dlatego, że coś go niepokoi albo potrzebuje konkretnej części. Dlatego ekran główny zaczyna się od prostego pytania „Co się dzieje z autem?”, a obok jest przełącznik do szybkiego wyszukania części. Gdy kierowca opisze problem, np. „auto nie chce zapalić”, asystent pokazuje najbardziej prawdopodobne przyczyny z krótkim wyjaśnieniem i najpierw podpowiada, co można sprawdzić za darmo, a dopiero potem proponuje część, która na pewno pasuje do jego auta. Wyraźnie oddzielam to, co jest pewne (część pasuje do auta), od tego, co jest tylko przypuszczeniem AI (przyczyna usterki), bo sklep, który potrafi powiedzieć „nie musisz nic kupować”, zyskuje zaufanie klienta. Niżej aplikacja sama przypomina o zbliżających się wymianach na podstawie wcześniejszych zakupów i przebiegu, więc kierowca nie musi niczego wpisywać ani pilnować.

**Auto demo:** Toyota Auris 1.8 Hybrid, 2015, ~168 400 km, grudzień, −8°C. Scenariusz „Nie zapala się READY” zwykle kończy się na małym akumulatorze 12 V, a nie na drogiej baterii hybrydowej. Pokazuje całe spektrum odpowiedzi: 0 zł (naładuj), zrób sam (akumulator AGM) i nigdy sam (wysokie napięcie).

Mocki UI zrobione przed kodem: [`ClaudeWork/design/mocki-sesja-04.pdf`](ClaudeWork/design/mocki-sesja-04.pdf).

## Jak uruchomić w emulatorze

Wymagania: Node LTS (sprawdzone na 24), Android Studio z emulatorem Androida. Aplikacja działa w **Expo Go dla SDK 58**, bez development builda.

```bash
git clone https://github.com/Piotrekkot/AutoFixer_PK.git
cd AutoFixer_PK
npm install
npx expo start      # potem klawisz „a”: Expo CLI zainstaluje Expo Go w emulatorze i otworzy aplikację
```

Testy (logika, dane, ewaluacje diagnozy, 143 testy, ok. 3 s, bez emulatora):

```bash
npm test
```

Sprawdzone na emulatorze Pixel 10 (Android) i na telefonie OnePlus 8 Pro (haptyka, czytnik ekranu TalkBack). Ścieżka „świeży klon z GitHuba → uruchomienie” została przetestowana dokładnie według tej instrukcji. iOS nie był testowany.

## Demo w 60 sekund

1. **Ekran główny**: tryb „Coś się dzieje”. Stuknij chip **„Nie zapala się READY”**.
2. **Drawer** wysuwa się od dołu: wykres możliwych przyczyn z procentami i linią „Dlaczego”. Odpowiedz **„Nie, nie świeci”**, a słupki płynnie się przeliczą. Odpowiedź „Tak, świeci” zmienia wynik na „Nie jedź”, a koszyk znika.
3. Przeczytaj „Sprawdź najpierw (0 zł)” i stuknij **„Jeśli trzeba wymienić”** albo przeciągnij drawer w górę.
4. **Drugi poziom drawera**: akumulator AGM z „Pasuje do Twojego auta ✓”, zdjęcie, warianty cenowe, „Zrób sam czy warsztat?”, losowa „Wskazówka Adama”. **Dodaj do koszyka**.
5. **Zamknij gestem** (rzut w dół za uchwyt). Na górze pojawia się karta **„Ostatnia diagnoza”**.
6. W sekcji „Warto sprawdzić” przy „Przebieg ~168 400 km. Zgadza się?” stuknij **„Popraw”**, a lista przeliczy pilność i kolejność.
7. Przełącz na **„Szukam części”**: „Kup ponownie”, kategorie i wyszukiwarka.

## Wymagania z maila: gdzie w aplikacji

| Wymaganie | Gdzie w aplikacji |
|---|---|
| Ekran główny: wizja | Pytanie o objaw na górze, chipy sezonowe („Częste w grudniu · −8°C”), niżej „Warto sprawdzić”, przełącznik „Coś się dzieje / Szukam części” |
| Stan ekranu zależny od danych | Lista „Warto sprawdzić” liczona z historii zamówień i przeglądu. Po diagnozie na górze pojawia się karta „Ostatnia diagnoza” |
| Karty i lista z danych | Chipy objawów, pozycje serwisowe, „Kup ponownie”, kategorie i wyniki wyszukiwania części pochodzą z plików JSON w `src/data/` |
| Interakcja zmieniająca ekran | „Przebieg ~168 400 km. Zgadza się?” → „Popraw” przelicza pilność i kolejność listy. „Do koszyka” zwiększa licznik w nagłówku |
| Przycisk → drawer | Chip objawu, pole tekstowe albo pozycja „Warto sprawdzić” otwiera drawer od dołu, z dwoma poziomami wysokości |
| Losowy tekst | „Wskazówka Adama”: inna przy każdym otwarciu, bez powtórzeń pod rząd. Losowość jest celowo tylko tutaj, bo losowa diagnoza zabiłaby zaufanie |
| Obraz | Zdjęcie akumulatora AGM w karcie części |
| Wykres | „Możliwe przyczyny”: słupki z procentami, które płynnie przeliczają się po odpowiedzi na pytanie. W trybie serwisowym wykres „Zużycie” (wiek części wobec typowej żywotności) |
| Animacja | Sprężyste otwieranie, rzut palcem między poziomami i do zamknięcia, słupki pojawiają się po kolei (co 40 ms), płynne przeliczanie |
| Zamykanie gestem | Rzut w dół za uchwyt lub nagłówek. Alternatywy: ✕, stuknięcie w tło, systemowe „wstecz” |
| Haptyka | Patrz [Haptyka](#haptyka) |

**Pierwszy poziom drawera: „Co to może być i jak sprawdzić”.** Oznaczenie „Diagnoza AI · przypuszczenie, niewiążąca”, wykres przyczyn, pytanie doprecyzowujące (np. „Czy świeci czerwony trójkąt?”) i „Sprawdź najpierw (0 zł)”. Na tym poziomie aplikacja niczego nie sprzedaje.

**Drugi poziom: „Jeśli trzeba wymienić”.** Warianty (ekonomiczny / polecany / premium), część z zielonym „Pasuje do Twojego auta ✓”, „Zrób sam czy warsztat?” z kosztem robocizny jako jawnym wzorem (norma czasu × stawka, bez obietnicy „ile zaoszczędzisz”), pułapki („nie dotykaj pomarańczowych przewodów”), „Pokaż mechanikowi” (systemowe udostępnianie) i „Dodaj do koszyka”. Gdy wynik to „Nie jedź”, koszyka nie ma.

## Kluczowe decyzje

Pełny dziennik 47 decyzji z uzasadnieniami i odrzuconymi alternatywami: [`ClaudeWork/DECISIONS.md`](ClaudeWork/DECISIONS.md).

- **Intencja na górze, nie dashboard.** Kierowca wchodzi do aplikacji, bo coś się dzieje albo czegoś szuka. „Zdrowie auta” w procentach i sylwetka auta z punktami nie odpowiadają na żadne z tych pytań.
- **Zero obowiązków.** Stan auta wynika z danych sklepu (zamówienia, przegląd). Kierowca niczego nie wpisuje ani nie odhacza, a jedynie poprawia błędne założenia („Wymieniałeś go już?”).
- **Dwa rodzaje pewności odróżnione formą, nie tylko kolorem.** Przypuszczenie AI ma przerywaną linię, półprzezroczyste wypełnienie i zawsze linię „Dlaczego”. Pewność katalogowa ma pełną linię, ✓ i zieleń.
- **„Nic nie kupuj” jest poprawną odpowiedzią.** Najpierw „Sprawdź najpierw (0 zł)”, a sprzedaż dopiero na drugim poziomie drawera.
- **O bezpieczeństwie decydują dane, nie AI.** Ostrzeżenie „Nie jedź” wynika z ręcznie przygotowanej definicji objawu. Model mógłby dobierać i tłumaczyć przyczyny, ale nie może zdjąć ostrzeżenia. Pilnują tego testy.
- **Tryb „Szukam części” i jeden drawer.** Szybki zakup to najczęstszy powód wejścia do sklepu. Pozycja serwisowa otwiera ten sam drawer co diagnoza, zamiast osobnego ekranu.
- **Własny drawer i wykres.** `@gorhom/bottom-sheet` miał otwarte błędy z Reanimated 4, a `victory-native` wymaga niezgodnej wersji Skia. Drawer jest zbudowany na Reanimated i Gesture Handler 3, a wykres na animowanych widokach.
- **Styl na bazie marki Autofixer.** Jasne tło, granat i pomarańcz ze sklepu, font Host Grotesk. Pomarańcz marki z białym tekstem ma kontrast tylko 3,56:1, więc przyciski mają ciemniejszy odcień `#c2410c` (5,18:1).

## Haptyka

Haptyki nie widać na nagraniu, więc tu lista. Każda wibracja ma znaczenie i towarzyszy jej zmiana na ekranie. Mapowanie zdarzeń jest w `theme.haptics`, a wywołanie w `src/lib/haptics.ts`. Na Androidzie aplikacja używa systemowych wzorców (`performAndroidHapticsAsync`), które respektują ustawienia telefonu.

| Zdarzenie | Typ | Wzorzec Androida |
|---|---|---|
| Otwarcie drawera | lekki | `Context_Click` |
| Zmiana poziomu drawera (gest albo „Jeśli trzeba wymienić”) | wybór | `Clock_Tick` |
| Odpowiedź na pytanie, wybór wariantu, „Wymieniałeś go już?” | wybór | `Clock_Tick` |
| Dodanie do koszyka | sukces | `Confirm` |
| Odpowiedź prowadząca do „Nie jedź” | ostrzeżenie | `Reject` |
| Zamknięcie drawera | brak, celowo | to powrót, a nie wynik |

Sprawdzone na telefonie (OnePlus 8 Pro), bo emulator nie oddaje haptyki.

## Dostępność

Zasady, którymi kierował się agent: [`ClaudeWork/DESIGN.md`](ClaudeWork/DESIGN.md) (WCAG 2.2 AA).

- Kontrast tekstu ≥ 4,5:1, elementów UI i wykresu ≥ 3:1, policzony skryptem.
- Cele dotyku ≥ 48 dp. Każdy gest ma alternatywę (✕, tło, „wstecz”).
- Pilność to zawsze kolor + ikona + tekst. Linki mają strzałkę, a nie tylko kolor.
- Role, etykiety i stany na elementach interaktywnych. Wykres ma tekstową alternatywę dla czytnika ekranu.
- **TalkBack:** po zamknięciu drawera fokus czytnika trafia na wynik („Ostatnia diagnoza”), a nie na chip, który mógł zniknąć. Sprawdzone na telefonie.
- **Duża czcionka:** od skali 120% przyciski w wierszu układają się w kolumnę, zamiast łamać słowa. Sprawdzone przy 130% i 200%.
- **„Usuń animacje”** w ustawieniach systemu: zmiany są natychmiastowe, bez animacji wejścia i układu.

## Kod, dane i testy

```
src/app/          ekrany (expo-router): index (ekran główny), search (wyniki wyszukiwania)
src/components/   home/, sheet/ (drawer i jego sekcje), parts/, ui/ (wspólne komponenty)
src/lib/          logika bez JSX: diagnoza, dopasowanie tekstu, serwis, przebieg, haptyka
src/hooks/        fokus czytnika ekranu, duża czcionka
src/data/         dane przykładowe (JSON)
src/types/        typy domenowe
src/constants/    theme.ts: kolory, typografia, odstępy, ruch, haptyka
evals/            testy: ewaluacje diagnozy, logika, spójność danych
```

- **Wszystko jest lokalne, bez backendu.** Auto, objawy, przyczyny, naprawy, części, zamówienia i reguły serwisowe są w [`src/data/*.json`](src/data/). Ceny, numery OE i marki są przykładowe.
- **Odpowiedzi Adama są symulowane.** Pole tekstowe dopasowuje słowa kluczowe lokalnie (`src/lib/match.ts`), także potoczne opisy i literówki („nie chce ruszyć rano”, „zgrzytt”). Gdy nic nie pasuje, Adam przyznaje, że nie jest pewien, i prosi o wybór objawu.
- **Czas „teraz” jest stały.** Aplikacja nie czyta zegara urządzenia, tylko datę z [`src/data/vehicle.json`](src/data/vehicle.json) (`2026-12-09T07:42`). Dlatego karta mówi „Ostatnia diagnoza · dziś, 7:42” niezależnie od zegara emulatora. Tak samo stałe są pora roku i temperatura. Dzięki temu każde uruchomienie i każdy test pokazuje ten sam ekran.
- **Gotowe pod prawdziwy model AI.** Typy w [`src/types/`](src/types/) opisują dokładnie to, co model językowy zwracałby jako ustrukturyzowaną odpowiedź: przyczyny z prawdopodobieństwem i uzasadnieniem, pytanie doprecyzowujące, pilność. Podmiana JSON-a na model zmienia źródło danych, a nie interfejs.
- **Ewaluacje diagnozy** ([`evals/diagnosis.test.ts`](evals/diagnosis.test.ts)): 17 „złotych przypadków” (opis objawu → objaw, główna przyczyna, pilność) i reguły bezpieczeństwa:
  - czerwona kontrolka nigdy nie ma koszyka,
  - naprawy wysokiego napięcia i hamulców kierują do warsztatu, a nie do „zrób sam”,
  - odpowiedź na pytanie nigdy nie obniża pilności,
  - prawdopodobieństwa po każdej odpowiedzi sumują się do 100.

  W produkcji ten sam zestaw sprawdzałby odpowiedzi modelu przed każdym wdrożeniem.
- **Testy logiki i danych** ([`evals/logic.test.ts`](evals/logic.test.ts), [`evals/data-integrity.test.ts`](evals/data-integrity.test.ts)): stan ekranu, korekta przebiegu, wyszukiwarka części, formatowanie po polsku oraz spójność plików JSON (czy objawy, naprawy i części poprawnie się do siebie odwołują). Łącznie 143 testy, pokrycie logiki (`src/lib`) ok. 90%.
- **Testy ręczne na emulatorze:** 18 scenariuszy i znaleziska w [`ClaudeWork/TESTS.md`](ClaudeWork/TESTS.md).

## Workflow z AI

Całą aplikację zbudowałem w **Claude Code** (CLI, model Opus) w 10 sesjach. Agent miał do dyspozycji mobile-mcp, więc sam klikał i robił zrzuty w emulatorze, a także plugin Expo z dokumentacją SDK 58, plan mode i subagentów do niezależnych review. Zanim powstała pierwsza linia kodu, ustaliłem zasady: `CLAUDE.md` z wymaganiami WCAG, twardy limit debugowania (10 min albo 3 próby, potem agent pyta mnie), hook blokujący odpowiedź z błędami typów oraz commit i push wyłącznie po mojej ręcznej akceptacji. Pracowałem w rytmie research → plan z niezależnym review → mocki → kod etapami → weryfikacja na emulatorze i telefonie.

**Co sprawdziłem i poprawiłem sam:**
- zatrzymałem AI, które zaczęło od koncepcji, i zażądałem najpierw researchu rynku;
- odrzuciłem ręczne odhaczanie zadań („musisz myśleć jak użytkownik aplikacji”), „ile zaoszczędzisz” i oczywiste auto demo;
- dodałem tryb „Szukam części”, którego koncepcja AI w ogóle nie miała;
- haptykę, TalkBacka, dużą czcionkę i „Usuń animacje” testowałem na telefonie. Ten ostatni test wyłapał błąd niewidoczny dla testów: pustą treść drawera;
- przed nagraniem zakwestionowałem stan testów: 37 → 140 testów, 18 scenariuszy na emulatorze, a po code review sam wybrałem, co poprawić.

**Więcej:** wersja do przeczytania w minutę: [`DLA_REKRUTERA/Workflow_dla_rekrutera.txt`](DLA_REKRUTERA/Workflow_dla_rekrutera.txt), rozwinięcie: [`DLA_REKRUTERA/02-workflow-ai.md`](DLA_REKRUTERA/02-workflow-ai.md) (mocne strony z odnośnikami do konkretnych sesji) i [`DLA_REKRUTERA/sesje/`](DLA_REKRUTERA/sesje/) (pełne eksporty rozmów z promptami i odpowiedziami).

## Realny czas pracy

Około **3 godzin** aktywnej pracy, rozłożonych na 10 sesji w jednym dniu. Mail zakładał maksymalnie 2 godziny. Świadomie nie ciąłem zakresu pod czas (decyzja zapisana w dzienniku): wolałem pokazać produkt kompletny i sprawdzony (dostępność, testy, code review) i uczciwie podać, ile to trwało. Bez researchu, review i testów sama aplikacja zmieściłaby się bliżej 2 godzin, ale byłaby słabsza.

## Co dalej

- **Prawdziwy model AI z narzędziami.** Format odpowiedzi jest już w typach. Następny krok to narzędzia dla modelu (`getVehicle`, `findPartsByVin`, `getRepairCard`, `getOrderHistory`), a obecne ewaluacje jako bramka przed wdrożeniem.
- **Analityka lejka:** diagnoza → sprawdzenie za 0 zł → zakup / „Pokaż mechanikowi” / nic. Odpowiedzi na „Okazało się, że to akumulator?” jako dane do mierzenia trafności diagnozy.
- **Przełącznik scenariuszy w trybie deweloperskim** (mróz / przebieg / czerwona kontrolka) do szybkiego demo.
- Prawdziwy koszyk, dodawanie auta po VIN albo tablicy rejestracyjnej, wiele aut, zdjęcie lub nagranie dźwięku objawu, odczyt z OBD2.
- Testy na iOS.
- Testy E2E w Maestro (scenariusze z `ClaudeWork/TESTS.md`) uruchamiane automatycznie.
- Własny zestaw ilustracji (albo na licencji CC0/MIT) zamiast ikon na GPL.
- **Drobne poprawki znalezione w testach i code review**, świadomie odłożone (szczegóły w [`ClaudeWork/TESTS.md`](ClaudeWork/TESTS.md)):
  - po błędnym przebiegu i „Enter” pole traci fokus, a przyciski „Anuluj / Zapisz” chowają się pod klawiaturą;
  - przełączenie trybu w pierwszych milisekundach po starcie może zostać nadpisane zapamiętanym trybem;
  - po przełączeniu trybu tam i z powrotem fokus czytnika ekranu wraca na kartę wyniku, choć drawer nie był zamykany;
  - powrót z drugiego poziomu drawera na pierwszy powtarza animację „Adam analizuje…”;
  - czytnik ekranu ogłasza „Nie jedź” dwa razy (komunikat + baner);
  - wyszukiwanie pustego tekstu na ekranie wyników pokazuje „Nie znaleźliśmy części „””.

## Źródła grafik i licencje

- **Ilustracje stanów** (`assets/svgs/autofixer/`: auto, ✓, flaga, zakaz, uwaga, zegar, żarówka) pochodzą z [SVG Repo](https://www.svgrepo.com) (styl „flat circle”) i zostały przekolorowane do palety aplikacji skryptem [`scripts/recolor-icons.js`](scripts/recolor-icons.js). Oryginały: `assets/svgs/*-svgrepo-com.svg`. **Licencja: GPL** (wg strony SVG Repo). Zmodyfikowane wersje pozostają na GPL i nie są objęte licencją reszty repozytorium. W produkcie komercyjnym zastąpiłbym je własnym zestawem.
- **Zdjęcie akumulatora** (`assets/images/agm.jpg`) jest poglądowe, co aplikacja pokazuje etykietą na zdjęciu.
- Logo Autofixera i portret Adama pochodzą ze sklepu Autofixer i są użyte wyłącznie na potrzeby zadania rekrutacyjnego.
