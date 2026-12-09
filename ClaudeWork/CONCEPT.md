# Koncepcja v2: „objaw → co sprawdzić → jaka część pasuje”

> Status: **AKTUALNA** (sesja 03, 2026-12-09). Źródło: `plans/01-koncepcja-v2.md` (po 2 review: ⟵R1 kierowca + warsztat, ⟵R2 Head of Product). Uzasadnienia: `RESEARCH.md` sekcje 5–8, decyzje: `DECISIONS.md` D-017…D-027. Styl wizualny: sesja 04 (D-029…D-031).

### 0. Teza (pierwsze zdania README) ⟵R2
> *Sprzedawca części, który diagnozuje, musi umieć powiedzieć „nic nie kupuj”. Ten ekran oddziela to, czego Autofixer jest **pewien** (część pasuje do Twojego auta), od tego, co AI **podejrzewa** (co się zepsuło), i pomaga to sprawdzić, zanim wydasz pieniądze.*

### 1. Obietnica
„Powiedz, co się dzieje z autem. Pomożemy ustalić, co to może być, jak to sprawdzić, ile kosztuje, czy dasz radę sam i jaka część na pewno pasuje.”

### 2. Zasady
1. **Intencja pierwsza.** Ekran zaczyna się od pytania, nie od dashboardu.
2. **Zero obowiązków.** Stan auta jest wnioskowany z danych firmy. Użytkownik tylko koryguje błędy.
3. **Dwie pewności, rozróżnione formą, nie tylko etykietą** ⟵R1 ⟵R2. Przypuszczenie ma „szkicowy” język wizualny (np. przerywana linia), pewność pełny. Konkretna forma powstanie w kroku stylów.
4. **„Nic nie kupuj” jest poprawną odpowiedzią.** Najpierw sprawdzenie za 0 zł. Przy „nie jedź” nie ma koszyka ⟵R1.
5. **AI pokazuje przesłanki.** Każda przyczyna ma linię „dlaczego tak sądzę” z danych użytkownika ⟵R2.
6. **Mniej, ale trafnie.** Ruch tylko z funkcją. Bez odbić, pętli i konfetti.

### 3. Auto demo i dlaczego
**Toyota Auris II 1.8 Hybrid, 2015, ~168 400 km**, krótkie trasy miejskie.
- Toyota to czołowa marka w PL, a Corolla/Auris to najpopularniejsze hybrydy. Auto jest typowe, ale nie oczywiste dla rekrutera.
- Hybrydy masowo wchodzą w wiek pogwarancyjny, czyli w wiek części zamiennych. Produkt jest na to gotowy.
- Scenariusz zimowy, który zna wielu kierowców hybryd, a mało kto rozumie: **„Nie zapala się READY”**. Winny jest zwykle **mały akumulator 12 V**, a nie bateria hybrydowa.
- Daje pełne spektrum odpowiedzi:
  - **0 zł** (naładuj / odpal z kabli),
  - **zrób sam** (akumulator AGM),
  - **nigdy sam** (układ wysokiego napięcia).

### 4. Ekran główny: hierarchia od góry
> **Zmiana w sesji 04 (D-031):** pod paskiem auta przełącznik **„Coś się dzieje / Szukam części”**. Poniższa hierarchia opisuje tryb „Coś się dzieje” (domyślny). Tryb części: pole „nazwa albo numer OE”, „Kup ponownie” z zamówień, kategorie, wyniki z paskiem „Wszystkie pasują… po VIN”, karta Adama „Nie wiesz, jaka część? → Opisz objaw”. Pozycja z „Warto sprawdzić” otwiera **ten sam drawer** w trybie serwisowym z blokiem „Skąd to wiemy / Wymieniałeś go już?” (zastępuje osobne „To się nie zgadza”). Styl: `plans/02-kierunek-wizualny.md`, D-029, D-030.

1. **Pasek auta:** *Toyota Auris Hybrid · 2015 · ~168 400 km*. Bez znacznika VIN.
2. **GŁÓWNE: „Co się dzieje z autem?”** Pole *„Opisz objaw albo wpisz część”* + chipy ułożone sezonowo (grudzień):
   - **„Nie zapala się READY”** (scenariusz demo),
   - **„Parują szyby”** (filtr kabinowy albo… wyłącz recyrkulację: przykład „nic nie kupuj”),
   - **„Zgrzyt przy hamowaniu”** (korodujące tarcze: hybryda mało hamuje tarczami, a zimą jest sól),
   - **„Świeci kontrolka”**: dopytuje o kolor. Czerwona (np. „Check hybrid system”) deterministycznie daje „nie jedź” ⟵R1.
3. **Stan zależny od danych: karta „Ostatnia diagnoza”** po zamknięciu drawera („Wróć”). Opcjonalne, jednorazowe *„Okazało się, że to akumulator? [Tak] [Coś innego]”*. To korekta, nie logowanie, i źródło etykiet trafności ⟵R2.
4. **DRUGORZĘDNE: „Warto sprawdzić”**
   - Nagłówek: *„Najbliższe 3 mies.: przegląd (obowiązkowy) · zalecane ~X–Y zł”*. Przedział z podziałem ⟵R1.
   - Maks. 3 pozycje:
     - **akumulator 12 V** (11 lat, mróz; źródło: „brak zakupu akumulatora w historii zamówień: prawdopodobnie oryginał”),
     - **filtr wentylatora baterii hybrydowej** (sprawdź / wyczyść, ~0 zł),
     - **tylne tarcze** (korozja w hybrydach).
   - „Pokaż wszystkie” zawiera m.in. olej.
   - Każda pozycja ma źródło + dyskretne **„To się nie zgadza”** ⟵R1.
5. **Interakcja zmieniająca stan:** *„Przebieg ~168 400 km. Zgadza się?” [Tak] [Popraw]*. Korekta przelicza pilność, kolejność i prognozę.

### 5. Skąd aplikacja zna stan auta
| Dane | Źródło (prototyp: JSON) |
|---|---|
| Auto, silnik, VIN | Konto / zamówienie z weryfikacją VIN |
| Ostatnie wymiany | Historia zamówień (założenie, korygowalne) |
| Przebieg | Odczyt z przeglądu (historia pojazdu) + średni przebieg, oznaczony „~” |
| Przegląd | Data ostatniego przeglądu + 1 rok |
| Kontekst | Miesiąc / temperatura (w prototypie stała „grudzień, −8°C”) |

### 6. Drawer „Diagnoza”: dwa snapy = stopniowe odsłanianie ⟵R2
Otwierany chipem, tekstem albo pozycją listy. Zamykany gestem, przyciskiem „Zamknij”, tapnięciem w tło i „wstecz”.

**Snap 1: „Co to może być i jak sprawdzić” (bez sprzedaży)**
1. Objaw + znacznik **„Diagnoza AI · przypuszczenie, niewiążąca”**.
2. Baner pilności, jeśli dotyczy (`nie jedź`: brak koszyka, zamiast niego „Znajdź warsztat / pomoc drogowa”).
3. **WYKRES: „Możliwe przyczyny”**: słupki z % + linia „dlaczego” przy każdej, np.:
   - akumulator 12 V 60%: *„oryginał z 2015 · −8°C · krótkie trasy”*,
   - klemy / pobór prądu 25%,
   - układ hybrydowy 15%.
4. **Pytanie doprecyzowujące:** *„Czy na desce świeci czerwony trójkąt (Check hybrid system)?”*
   - **Nie:** słupki przeliczają się płynnie (akumulator ~85%).
   - **Tak:** pilność zmienia się na „nie jedź / nie naprawiaj sam”.

   Haptyka selection. To kluczowy moment „aha” ⟵R1 ⟵R2.
5. **„Sprawdź najpierw (0 zł)”**: naładuj prostownikiem albo odpal z kabli przez punkt rozruchowy pod maską; napięcie rano < 12,2 V oznacza, że akumulator jest do wymiany.

**Snap 2: „Jeśli trzeba wymienić”**

6. **OBRAZ: część**: 2–3 warianty (ekonomiczna / polecana / premium) akumulatora **AGM**, zdjęcie, marka, cena, numer OE.
   - Znacznik **„Pasuje do Twojego auta ✓”** w stylu „pewnym”. Tap rozwija: *„sprawdzone po numerze VIN w katalogu producenta”*.
   - Dopisek: „tylko AGM: akumulator stoi w bagażniku i wymaga odpowietrzenia”.
7. **Karta decyzji „Zrób sam / Warsztat”** (bez „zaoszczędzisz”):
   - **Zrób sam:** cena części + ~30 min + klucz 10 mm + trudność 2/5.
   - **Warsztat:** część + robocizna jako jawny wzór *„0,5 h normy × 150–250 zł/h ≈ 75–125 zł, orientacyjnie, bez diagnozy”* ⟵R1 ⟵R2.
   - **Pułapki:** „nie odłączaj w trybie READY”, „nie dotykaj pomarańczowych przewodów: wysokie napięcie”, „po odłączeniu: reset szyb automatycznych” ⟵R1.
   - Uwaga: część warsztatów nie daje gwarancji na montaż części klienta ⟵R1.
8. **LOSOWY TEKST: „Wskazówka Adama”**: inna przy każdym otwarciu, z puli per naprawa. **Losowość celowo tylko tutaj**, bo losowa diagnoza zabiłaby zaufanie.
9. **Akcje:** **„Pokaż mechanikowi”** (systemowe `Share`: objaw, odpowiedzi, VIN, numer OE) + „Dodaj do koszyka”.
10. **Stopka:** „Adam to asystent AI. Rekomendacje nie zastępują oceny mechanika.”

Tryb „serwis planowy” (z „Warto sprawdzić”) ma ten sam szkielet. Wykres pokazuje zużycie (wiek / interwał) zamiast przyczyn.

### 7. Bezpieczeństwo: decydują dane, nie AI
1. **Zawsze:** znacznik diagnozy AI + stopka.
2. **Pilność z definicji objawu** (kuratorowana): `ok / wkrótce / nie jedź`.
3. **Na poziomie naprawy:** `workshopRecommended` (wszystko z wysokim napięciem), `pitfalls[]`, `safetyNote`.

W produkcji pola utrzymują ludzie (katalog + mechanicy), a LLM dobiera, dopytuje i tłumaczy.

### 8. Adam
Wplatamy istniejącego asystenta Autofixera, bez maskotki: głos + podpis.

### 9. Wejście tekstowe
- Lokalne dopasowanie słów kluczowych. Brak dopasowania: *„Nie jestem pewien. Wybierz najbliższy objaw”*.
- Skeleton „Adam analizuje…”.
- README wprost: odpowiedzi symulowane, a **dane (ceny, numery) przykładowe**.

### 10. Dowód inżynierski: wyróżnik w repo ⟵R2
1. **Ewaluacje** (`evals/` + `npm test`, jest-expo):
   - ~15 „złotych przypadków”: tekst objawu → oczekiwana główna przyczyna i pilność, także literówki i potoczne opisy (np. „nie chce ruszyć rano”),
   - **niezmienniki bezpieczeństwa:** czerwona kontrolka nigdy nie ma koszyka; `workshopRecommended` nigdy nie pokazuje DIY jako głównej opcji; prawdopodobieństwa po `applyFollowUp` sumują się do 100.
   - Oferta wprost wymienia ewaluacje.
2. **Typy jako kontrakt wyjścia LLM:** `src/types` opisane jako schemat structured output + `src/lib/adam-tools.ts` z sygnaturami narzędzi (`getVehicle`, `findPartsByVin`, `getRepairCard`, `getOrderHistory`) bez implementacji. Przekaz: „JSON → LLM to zmiana źródła danych, nie UI”.
3. **Telemetria jako plan:** typowany `src/lib/analytics.ts` (no-op) + lejek w README: diagnoza → sprawdzenie 0 zł → zakup / „pokaż mechanikowi” / nic.
4. **Gotowość na 30 min na żywo:** nowy objaw = sam JSON. W `__DEV__` przełącznik scenariuszy (mróz / przebieg / czerwona kontrolka), niewidoczny w demo. W README 2–3 małe rozszerzenia „na żywo”.

### 11. Haptyka i ruch (zasady; szczegóły w kroku stylów)
- **Haptyka:**
  - otwarcie: light,
  - chip / odpowiedź / snap / wybór przyczyny: selection,
  - koszyk: success,
  - „nie jedź”: warning.
- **Ruch:**
  - sprężyny mocno tłumione, 200–300 ms,
  - krótki stagger,
  - słupki płynnie przeliczane,
  - layout animation przy zmianie kolejności,
  - zero pętli i odbić.

### 12. Moment demo: nagranie ~50 s ⟵R2
- **0–5 s:** ekran główny, chip „Nie zapala się READY”, pod spodem spokojne „Warto sprawdzić”.
- **5–15 s:** tap, drawer, skeleton, słupki z liniami „dlaczego”.
- **15–25 s:** pytanie o czerwony trójkąt → „Nie” → słupki się przestawiają. **To ujęcie trzymamy najdłużej.**
- **25–35 s:** „Sprawdź najpierw (0 zł)” → snap 2: AGM z pewnym dopasowaniem obok szkicowej diagnozy, pułapka wysokiego napięcia, wzór robocizny.
- **35–40 s:** „Pokaż mechanikowi”, share sheet.
- **40–43 s:** zamknięcie gestem, pojawia się „Ostatnia diagnoza”.
- **43–52 s:** „Świeci kontrolka” → czerwona → „Nie jedź”, bez koszyka. Koniec.

Haptyki nie widać na wideo, więc w README lista miejsc z haptyką.

### 13. Czego NIE dodajemy ⟵R2
Health score, sylwetki auta z hotspotami, czatu wieloturowego, maskotki, „ile zaoszczędzisz”, gamifikacji, mapy warsztatów, mocków powiadomień, Lottie i konfetti, przełącznika motywu, wielu aut.

### 14. Poza zakresem (README → „Co dalej”)
Prawdziwe LLM z tool use (kontrakt już w typach), czat wieloturowy, zdjęcie lub dźwięk objawu, OBD2, wiele aut, koszyk, push, onboarding po VIN / tablicy, PostHog, ewaluacje na prawdziwych etykietach z „Okazało się, że…”.

### 15. Komunikacja
- **README broni się sam**: teza, GIF 8 s z przeliczeniem słupków, uruchomienie, decyzje, haptyka, dane symulowane, co dalej. `ClaudeWork/` to zaplecze ⟵R2.
- **Uczciwie o czasie** ⟵R1 ⟵R2: obaj recenzenci zwrócili uwagę, że mail mówi „max 2 h”. Zakresu nie tniemy (decyzja autora), ale README podaje realny czas i jedno zdanie *dlaczego*.
