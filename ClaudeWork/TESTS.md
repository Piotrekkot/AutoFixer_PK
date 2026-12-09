# Testy rozwiązania (sesja 10)

> Cel: sprawdzić, że rekruter uruchomi aplikację wg README i że logika, dane oraz ścieżki z ekranu działają, także na brzegach.
> Data: 2026-12-09. Emulator Pixel_10 (Android), Expo Go 58. Wcześniejsze testy ręczne na telefonie (OnePlus 8 Pro) opisane w `PLAN.md` (sesja 08).

## 1. Automatyczne

| Sprawdzenie | Wynik |
|---|---|
| `npx tsc --noEmit` | OK |
| `npx expo lint` | OK |
| `npx expo-doctor` | 20/20 |
| `npm test` | **140/140** (3 pliki, ~2 s) |

| Plik | Co sprawdza |
|---|---|
| `evals/diagnosis.test.ts` (37) | złote przypadki tekst → objaw → przyczyna → pilność, niezmienniki bezpieczeństwa (D-019, D-027) |
| `evals/logic.test.ts` (nowy) | reducer stanu, korekta przebiegu (format, minimum z przeglądu, limit), wyszukiwarka części (nazwa, nr OE ze spacją, objaw, brak wyniku), sortowanie wariantów, „Kup ponownie”, formatowanie pl-PL (`pluralPl` 0/1/2/5/12/22/112/124, kwoty, minus, daty, wzór robocizny), tekst „Pokaż mechanikowi”, nagłówek i wykres „Zużycie” w serwisie, wskazówka bez powtórki |
| `evals/data-integrity.test.ts` (nowy) | spójność JSON: unikalne id, odwołania objaw → naprawa → kategoria → część, zamówienia → części, odpowiedzi rozkładają % na te same przyczyny, suma 100, znormalizowane słowa kluczowe, komunikat „stop” tam, gdzie pilność może dojść do `stop`, VIN, daty, plik zdjęcia |

Pokrycie `src/lib`: **51% → 90% linii** (bez `haptics.ts` i `storage.ts`, które są cienkimi wrapperami na natywne API, sprawdzonymi ręcznie).

Kontrola testu: po usunięciu `agm.jpg` test spójności pada (test nie jest „zawsze zielony”).

Dwa testy za pierwszym razem padły z powodu **moich złych założeń, nie błędów aplikacji**: przegląd z 2.03.2026 rzeczywiście wypada w horyzoncie 3 mies. od 9.12, a diagnoza HV celowo ma 0 min „zrób sam” (etap wymiany jej nie pokazuje).

## 2. Ścieżka rekrutera (świeży klon z GitHuba)

`git clone` → `npm ci` (50 s) → `tsc` OK → lint OK → `npm test` 37/37 (stan z commita) → `expo-doctor` 20/20 → `npx expo start` → Expo Go na emulatorze: bundle 3 s, aplikacja działa. Ostrzeżenie npm 11 `allow-scripts` dla `@parcel/watcher` nie blokuje instalacji.

## 3. Ręczne E2E na emulatorze (mobile-mcp + adb)

| # | Scenariusz | Oczekiwane | Wynik |
|---|---|---|---|
| 1 | Tryb zapamiętany po ponownym uruchomieniu | ostatni tryb | ✅ |
| 2 | Pusta wyszukiwarka → „Szukaj” | brak przejścia, fokus w polu | ✅ |
| 3 | „opony zimowe” | stan pusty + „Opisz objaw” | ✅ |
| 4 | Nr OE „28800 00245” (spacja zamiast myślnika) | akumulator AGM, 3 warianty | ✅ |
| 5 | „Do koszyka” → „wstecz” | „✓ W koszyku”, licznik w nagłówku „Koszyk: 1 produkt” | ✅ |
| 6 | Przebieg 150 000 (< przegląd) | błąd z przebiegiem z przeglądu, brak zapisu | ✅ |
| 7 | Przebieg 176 000 | lista przeliczona (olej „po terminie o ~1 000 km”), suma w nagłówku | ✅ |
| 8 | „Wstecz” przy otwartej klawiaturze | zamyka tylko klawiaturę, wartość zostaje | ✅ |
| 9 | READY → „Tak, świeci” | „Nie jedź”, HV 80%, „Znajdź warsztat”, brak koszyka | ✅ |
| 10 | Zmiana odpowiedzi na „Nie” | baner znika, akumulator 85% | ✅ |
| 11 | „Jeśli trzeba wymienić” | zdjęcie, warianty, zrób sam / warsztat, wskazówka | ✅ |
| 12 | Gest: przeciągnięcie nagłówka | snap 2 → snap 1 → zamknięcie | ✅ |
| 13 | Ponowne otwarcie | inna wskazówka Adama | ✅ |
| 14 | Koszyk z drawera, „wstecz” ×2 | snap 2 → snap 1 → zamknięcie | ✅ |
| 15 | „Ostatnia diagnoza” → „Wróć do diagnozy” | pamięta odpowiedź | ✅ |
| 16 | Szybkie otwieranie/zamykanie (tło, „wstecz”) | brak błędów JS, brak crasha | ✅ (tap w trakcie animacji zamykania jest pochłaniany, to zamierzone) |
| 17 | Wyjście w tło i powrót | stan zachowany | ✅ |
| 18 | Drzewo dostępności pod otwartym drawerem | tło ukryte dla TalkBacka | ✅ (`no-hide-descendants`; uiautomator i tak je listuje) |

## 4. Znaleziska (do decyzji autora)

| # | Waga | Co | Propozycja |
|---|---|---|---|
| Z1 | **średnia (produkt)** | „Świeci kontrolka” bez odpowiedzi albo „Pomarańczowa”: drawer **nie ma żadnej akcji w stopce**. Naprawa `hv-workshop` nie ma części, więc nie ma „Jeśli trzeba wymienić”, a pilność to nie `stop`, więc nie ma „Znajdź warsztat”. Tekst każe „odczytać błąd w warsztacie”. | Stopka dla napraw bez części: „Znajdź warsztat” (główna) + „Pokaż mechanikowi” |
| Z2 | niska (UX) | Błędny przebieg + Enter na klawiaturze: pole traci fokus i klawiatura się chowa, żeby poprawić, trzeba stuknąć ponownie | `submitBehavior="submit"` w polu przebiegu (fokus zostaje przy błędzie) |
| Z3 | niska (UX) | Po „Zapisz” przebiegu fokus (ramka, kursor) przeskakuje na pole „Opisz objaw” | `Keyboard.dismiss()` przed zamknięciem edycji |
| Z4 | kosmetyka | Po powrocie z wyników pole na ekranie głównym pokazuje pierwsze zapytanie, nie ostatnie z ekranu wyników | zostawić albo synchronizować z parametrem trasy |
| Z5 | średnia (widoczne w demo) | **Sesja 11:** przy przebiegu 175 000 km „Tylne tarcze” pokazywały „po terminie o ~-0 km” (do terminu zostało dokładnie 0 km, a zaokrąglenie dawało „-0”; przy ±50 km wychodziło „~0 km”) | ✅ poprawione w `src/lib/service.ts`: zaokrąglona różnica 0 → „termin wymiany teraz”, 3 testy regresyjne, sprawdzone na emulatorze (143/143) |

### Code review (`/code-review medium src`)

| # | Waga | Co | Decyzja |
|---|---|---|---|
| R1 | ważne | `finishDiagnosis` kasował odpowiedź „Okazało się, że…” przy „Wróć do diagnozy” | ✅ poprawione + test regresyjny |
| R2 | ważne | `focusTitle()` przy każdym przebiegu efektu: TalkBack mógł skakać z odpowiedzi na tytuł | ✅ fokus tylko przy zmianie snapu; **do sprawdzenia na telefonie** (TalkBack) |
| R3 | ważne | wyścig: wybór trybu przed odczytem AsyncStorage | README „Co dalej” |
| R4 | drobne | stary fokus czytnika po przełączeniu trybu | README „Co dalej” |
| R5 | drobne | powrót ze snapu 2 powtarza „Adam analizuje…” | README „Co dalej” |
| R6 | drobne | „Nie jedź” ogłaszane dwa razy | README „Co dalej” |
| R7 | drobne | pusty submit na ekranie wyników: „„”” | README „Co dalej” |
| R8 | drobne | „filtr oleju” → filtr kabinowy z banerem VIN | ✅ `genericKeywords` + dopasowanie po całych słowach (D-047) + testy |
| R9 | drobne | zakładki trybu 44 dp < 48 dp | ✅ `hitSlop` → 52 dp, wygląd bez zmian |

### Poprawki po testach (zweryfikowane na emulatorze)

| # | Decyzja autora | Wynik |
|---|---|---|
| Z1 | poprawić | ✅ stopka „Pokaż mechanikowi” + „Znajdź warsztat” (D-046); „Czerwona” nadal daje „Nie jedź”; mapy i udostępnianie otwierają się |
| Z2 | nie poprawiać | README „Co dalej” |
| Z3 | poprawić | ✅ `Keyboard.dismiss()` przed zamknięciem edycji: „Opisz objaw” nie dostaje fokusu |
| Z4 | poprawić | ✅ zapytanie w stanie aplikacji (`partsQuery`): po powrocie pole pokazuje ostatnie wyszukiwanie |

Po poprawkach: `tsc` OK, lint OK, **140/140** testów.

## 5. Czego nie testujemy i dlaczego

- **Testy komponentów (RNTL) i E2E w Maestro:** mocki Reanimated / Gesture Handler w Jest są kosztowne w konfiguracji przy limicie czasu. Gesty, haptykę i TalkBack sprawdziliśmy na prawdziwym urządzeniu. W produkcji: Maestro na ścieżkach 9–14 w CI → README „Co dalej”.
- **iOS:** nie testowany (brak Maca), opisane w README.

## 6. Pułapki narzędzi (dla następnych sesji)

- `adb shell input swipe` (kilka zdarzeń) nie aktywuje gestu drawera. Działa `input motionevent DOWN/MOVE…/UP`.
- `uiautomator dump` zwraca pusty wynik podczas animacji, nie mierzyć nim stanu w trakcie ruchu.
- Klawisze z `adb` (DEL, ENTER) działają jak klawiatura fizyczna: po utracie fokusu pola ENTER „klika” element z fokusem klawiatury.
- Pozycje chipów zmieniają się po każdej diagnozie, więc klikać przez ref z `mobile_list_elements_on_screen`, nie przez stałe współrzędne.
